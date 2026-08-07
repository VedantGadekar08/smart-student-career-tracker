const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Certificate = require('../models/Certificate');
const Project = require('../models/Project');
const StudyLog = require('../models/StudyLog');
const Application = require('../models/Application');

// @desc    Get analytics summary for current user
// @route   GET /api/analytics/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    // Get total counts for all models
    const [totalSkills, totalCertificates, totalProjects, totalStudyLogs, totalApplications] =
      await Promise.all([
        Skill.countDocuments({ userId }),
        Certificate.countDocuments({ userId }),
        Project.countDocuments({ userId }),
        StudyLog.countDocuments({ userId }),
        Application.countDocuments({ userId }),
      ]);

    // Skills by level distribution
    const skillsByLevel = await Skill.aggregate([
      { $match: { userId } },
      { $group: { _id: '$level', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // Applications by status distribution
    const applicationsByStatus = await Application.aggregate([
      { $match: { userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // Projects by status distribution
    const projectsByStatus = await Project.aggregate([
      { $match: { userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // Study hours in last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const studyHoursLast7Days = await StudyLog.aggregate([
      { $match: { userId, date: { $gte: sevenDaysAgo } } },
      { $group: { _id: null, totalHours: { $sum: '$hours' } } },
    ]);

    // Study hours in last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const studyHoursLast30Days = await StudyLog.aggregate([
      { $match: { userId, date: { $gte: thirtyDaysAgo } } },
      { $group: { _id: null, totalHours: { $sum: '$hours' } } },
    ]);

    // Format distributions into objects
    const skillsDistribution = {};
    skillsByLevel.forEach((item) => {
      skillsDistribution[item._id] = item.count;
    });

    const applicationsDistribution = {};
    applicationsByStatus.forEach((item) => {
      applicationsDistribution[item._id] = item.count;
    });

    const projectsDistribution = {};
    projectsByStatus.forEach((item) => {
      projectsDistribution[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data: {
        totals: {
          skills: totalSkills,
          certificates: totalCertificates,
          projects: totalProjects,
          studyLogs: totalStudyLogs,
          applications: totalApplications,
        },
        skillsByLevel: skillsDistribution,
        applicationsByStatus: applicationsDistribution,
        projectsByStatus: projectsDistribution,
        studyHours: {
          last7Days: studyHoursLast7Days.length > 0 ? studyHoursLast7Days[0].totalHours : 0,
          last30Days: studyHoursLast30Days.length > 0 ? studyHoursLast30Days[0].totalHours : 0,
        },
      },
    });
  } catch (error) {
    console.error('Get summary error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching analytics summary',
    });
  }
};

module.exports = {
  getSummary,
};
