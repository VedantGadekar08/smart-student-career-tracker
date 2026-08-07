import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiCode,
  FiAward,
  FiFolder,
  FiBriefcase,
  FiPlus,
  FiBookOpen,
  FiBarChart2,
} from 'react-icons/fi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { useAuth } from '../context/AuthContext';
import { skillsAPI, certificatesAPI, projectsAPI, applicationsAPI, studyLogsAPI } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ skills: 0, certificates: 0, projects: 0, applications: 0 });
  const [recentSkills, setRecentSkills] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const [recentApps, setRecentApps] = useState([]);
  const [studyData, setStudyData] = useState([]);
  const [appStatusData, setAppStatusData] = useState({});

  const fetchDashboardData = async () => {
    try {
      const [skillsRes, certsRes, projectsRes, appsRes, logsRes] = await Promise.allSettled([
        skillsAPI.getSkills(),
        certificatesAPI.getCertificates(),
        projectsAPI.getProjects(),
        applicationsAPI.getApplications(),
        studyLogsAPI.getStudyLogs(),
      ]);

      const skills = skillsRes.status === 'fulfilled' ? skillsRes.value.data.data || [] : [];
      const certs = certsRes.status === 'fulfilled' ? certsRes.value.data.data || [] : [];
      const projects = projectsRes.status === 'fulfilled' ? projectsRes.value.data.data || [] : [];
      const apps = appsRes.status === 'fulfilled' ? appsRes.value.data.data || [] : [];
      const logs = logsRes.status === 'fulfilled' ? logsRes.value.data.data || [] : [];

      setStats({
        skills: skills.length,
        certificates: certs.length,
        projects: projects.length,
        applications: apps.length,
      });

      setRecentSkills(skills.slice(-3).reverse());
      setRecentProjects(projects.slice(-3).reverse());
      setRecentApps(apps.slice(-3).reverse());

      // Process study data for chart (last 7 days)
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = logs.filter((l) => l.date && l.date.split('T')[0] === dateStr);
        const totalHours = dayLogs.reduce((sum, l) => sum + (l.hours || 0), 0);
        last7Days.push({
          label: d.toLocaleDateString('en-US', { weekday: 'short' }),
          hours: totalHours,
        });
      }
      setStudyData(last7Days);

      // Process application status
      const statusCounts = {};
      apps.forEach((app) => {
        const s = app.status || 'Applied';
        statusCounts[s] = (statusCounts[s] || 0) + 1;
      });
      setAppStatusData(statusCounts);
    } catch {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDashboardData();
  }, []);

  const studyChartData = {
    labels: studyData.map((d) => d.label),
    datasets: [
      {
        label: 'Study Hours',
        data: studyData.map((d) => d.hours),
        backgroundColor: 'rgba(99, 57, 249, 0.6)',
        borderColor: 'hsl(250, 84%, 54%)',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const studyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'hsl(230,10%,65%)' },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'hsl(230,10%,65%)' },
        beginAtZero: true,
      },
    },
  };

  const statusColors = {
    Applied: 'hsl(250, 84%, 54%)',
    Interview: 'hsl(36, 95%, 55%)',
    Offered: 'hsl(152, 69%, 45%)',
    Rejected: 'hsl(0, 78%, 55%)',
  };

  const appChartData = {
    labels: Object.keys(appStatusData),
    datasets: [
      {
        data: Object.values(appStatusData),
        backgroundColor: Object.keys(appStatusData).map((s) => statusColors[s] || 'hsl(230,10%,45%)'),
        borderWidth: 0,
        spacing: 4,
      },
    ],
  };

  const appChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: 'hsl(230,10%,65%)', padding: 16, usePointStyle: true, pointStyleWidth: 10 },
      },
    },
    cutout: '65%',
  };

  if (loading) {
    return (
      <Layout>
        <div className="page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <div className="spinner" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page">
        {/* Welcome */}
        <div className="dashboard-welcome">
          <h1>Welcome back, <span className="gradient-text">{user?.name || 'User'}</span> 👋</h1>
          <p>Here&apos;s an overview of your career progress.</p>
        </div>

        {/* Stats */}
        <div className="dashboard-stats">
          <StatCard title="Total Skills" value={stats.skills} icon={FiCode} color="hsl(250,84%,54%)" />
          <StatCard title="Certifications" value={stats.certificates} icon={FiAward} color="hsl(172,66%,50%)" />
          <StatCard title="Projects" value={stats.projects} icon={FiFolder} color="hsl(280,68%,60%)" />
          <StatCard title="Applications" value={stats.applications} icon={FiBriefcase} color="hsl(36,95%,55%)" />
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/skills')}>
            <FiPlus size={14} /> Add Skill
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/projects')}>
            <FiPlus size={14} /> Add Project
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/study-planner')}>
            <FiBookOpen size={14} /> Log Study
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/analytics')}>
            <FiBarChart2 size={14} /> View Analytics
          </button>
        </div>

        {/* Charts */}
        <div className="dashboard-charts">
          <div className="glass-card chart-card">
            <h3 className="chart-card-title">Study Hours This Week</h3>
            <div style={{ height: '240px' }}>
              <Bar data={studyChartData} options={studyChartOptions} />
            </div>
          </div>
          <div className="glass-card chart-card">
            <h3 className="chart-card-title">Application Status</h3>
            <div style={{ height: '240px' }}>
              {Object.keys(appStatusData).length > 0 ? (
                <Doughnut data={appChartData} options={appChartOptions} />
              ) : (
                <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)' }}>
                  No applications yet
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card recent-activity">
          <h3 className="chart-card-title">Recent Activity</h3>
          {[...recentSkills.map((s) => ({ type: 'skill', icon: FiCode, title: s.skillName, sub: s.category || s.level, color: 'hsl(250,84%,54%)' })),
            ...recentProjects.map((p) => ({ type: 'project', icon: FiFolder, title: p.projectName, sub: p.status, color: 'hsl(280,68%,60%)' })),
            ...recentApps.map((a) => ({ type: 'app', icon: FiBriefcase, title: a.companyName, sub: a.role, color: 'hsl(36,95%,55%)' })),
          ].slice(0, 6).map((item, idx) => (
            <div className="activity-item" key={idx}>
              <div className="activity-icon" style={{ background: item.color + '18', color: item.color }}>
                <item.icon />
              </div>
              <div className="activity-text">
                <h4>{item.title}</h4>
                <p>{item.sub}</p>
              </div>
            </div>
          ))}
          {recentSkills.length === 0 && recentProjects.length === 0 && recentApps.length === 0 && (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No recent activity. Start by adding some data!
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
