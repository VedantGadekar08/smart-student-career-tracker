import { useState, useEffect } from 'react';
import {
  FiCode,
  FiAward,
  FiFolder,
  FiBriefcase,
} from 'react-icons/fi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Doughnut, Bar, Line, Pie } from 'react-chartjs-2';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { skillsAPI, certificatesAPI, projectsAPI, applicationsAPI, studyLogsAPI } from '../services/api';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Title, Tooltip, Legend, Filler
);

const AnalyticsPage = () => {
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState([]);
  const [certs, setCerts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [apps, setApps] = useState([]);
  const [logs, setLogs] = useState([]);

  const fetchAll = async () => {
    try {
      const [sRes, cRes, pRes, aRes, lRes] = await Promise.allSettled([
        skillsAPI.getSkills(),
        certificatesAPI.getCertificates(),
        projectsAPI.getProjects(),
        applicationsAPI.getApplications(),
        studyLogsAPI.getStudyLogs(),
      ]);
      setSkills(sRes.status === 'fulfilled' ? sRes.value.data.data || [] : []);
      setCerts(cRes.status === 'fulfilled' ? cRes.value.data.data || [] : []);
      setProjects(pRes.status === 'fulfilled' ? pRes.value.data.data || [] : []);
      setApps(aRes.status === 'fulfilled' ? aRes.value.data.data || [] : []);
      setLogs(lRes.status === 'fulfilled' ? lRes.value.data.data || [] : []);
    } catch {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAll();
  }, []);

  // ── Skills Distribution by Level (Doughnut) ──
  const skillLevels = { Beginner: 0, Intermediate: 0, Advanced: 0, Expert: 0 };
  skills.forEach((s) => { if (skillLevels[s.level] !== undefined) skillLevels[s.level]++; });

  const skillChartData = {
    labels: Object.keys(skillLevels),
    datasets: [{
      data: Object.values(skillLevels),
      backgroundColor: [
        'hsl(36, 95%, 55%)',
        'hsl(250, 84%, 54%)',
        'hsl(172, 66%, 50%)',
        'hsl(152, 69%, 45%)',
      ],
      borderWidth: 0,
      spacing: 4,
    }],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: 'hsl(230,10%,65%)', padding: 16, usePointStyle: true, pointStyleWidth: 10 },
      },
    },
    cutout: '60%',
  };

  // ── Study Hours Trend - Last 30 Days (Line) ──
  const last30Days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLogs = logs.filter((l) => l.date && l.date.split('T')[0] === dateStr);
    last30Days.push({
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      hours: dayLogs.reduce((s, l) => s + (l.hours || 0), 0),
    });
  }

  const studyChartData = {
    labels: last30Days.map((d) => d.label),
    datasets: [{
      label: 'Study Hours',
      data: last30Days.map((d) => d.hours),
      borderColor: 'hsl(250, 84%, 54%)',
      backgroundColor: 'rgba(99, 57, 249, 0.1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'hsl(250, 84%, 54%)',
      pointBorderColor: 'transparent',
      pointRadius: 3,
      pointHoverRadius: 6,
    }],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.03)' },
        ticks: { color: 'hsl(230,10%,65%)', maxTicksLimit: 8, maxRotation: 0 },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'hsl(230,10%,65%)' },
        beginAtZero: true,
      },
    },
  };

  // ── Application Status Breakdown (Bar) ──
  const appStatusCounts = { Applied: 0, Interview: 0, Offered: 0, Rejected: 0 };
  apps.forEach((a) => { if (appStatusCounts[a.status] !== undefined) appStatusCounts[a.status]++; });

  const appChartData = {
    labels: Object.keys(appStatusCounts),
    datasets: [{
      label: 'Applications',
      data: Object.values(appStatusCounts),
      backgroundColor: [
        'rgba(99, 57, 249, 0.7)',
        'rgba(224, 148, 24, 0.7)',
        'rgba(32, 178, 115, 0.7)',
        'rgba(210, 64, 64, 0.7)',
      ],
      borderColor: [
        'hsl(250, 84%, 54%)',
        'hsl(36, 95%, 55%)',
        'hsl(152, 69%, 45%)',
        'hsl(0, 78%, 55%)',
      ],
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  const barOptions = {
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
        ticks: { color: 'hsl(230,10%,65%)', stepSize: 1 },
        beginAtZero: true,
      },
    },
  };

  // ── Project Status Distribution (Pie) ──
  const projectStatus = { Planning: 0, 'In Progress': 0, Completed: 0 };
  projects.forEach((p) => { if (projectStatus[p.status] !== undefined) projectStatus[p.status]++; });

  const projectChartData = {
    labels: Object.keys(projectStatus),
    datasets: [{
      data: Object.values(projectStatus),
      backgroundColor: [
        'hsl(36, 95%, 55%)',
        'hsl(250, 84%, 54%)',
        'hsl(152, 69%, 45%)',
      ],
      borderWidth: 0,
      spacing: 4,
    }],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: 'hsl(230,10%,65%)', padding: 16, usePointStyle: true, pointStyleWidth: 10 },
      },
    },
  };

  if (loading) {
    return (
      <Layout>
        <div className="page flex-center" style={{ minHeight: '60vh' }}>
          <div className="spinner" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Analytics</h1>
            <p className="page-subtitle">Insights into your career progress</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="dashboard-stats" style={{ marginBottom: '28px' }}>
          <StatCard title="Total Skills" value={skills.length} icon={FiCode} color="hsl(250,84%,54%)" />
          <StatCard title="Certifications" value={certs.length} icon={FiAward} color="hsl(172,66%,50%)" />
          <StatCard title="Projects" value={projects.length} icon={FiFolder} color="hsl(280,68%,60%)" />
          <StatCard title="Applications" value={apps.length} icon={FiBriefcase} color="hsl(36,95%,55%)" />
        </div>

        {/* Charts */}
        <div className="analytics-charts">
          <div className="glass-card analytics-chart-card">
            <h3 className="analytics-chart-title">Skills Distribution by Level</h3>
            <div style={{ height: '260px' }}>
              {skills.length > 0 ? (
                <Doughnut data={skillChartData} options={doughnutOptions} />
              ) : (
                <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)' }}>No skills data</div>
              )}
            </div>
          </div>

          <div className="glass-card analytics-chart-card">
            <h3 className="analytics-chart-title">Study Hours Trend - Last 30 Days</h3>
            <div style={{ height: '260px' }}>
              <Line data={studyChartData} options={lineOptions} />
            </div>
          </div>

          <div className="glass-card analytics-chart-card">
            <h3 className="analytics-chart-title">Application Status Breakdown</h3>
            <div style={{ height: '260px' }}>
              {apps.length > 0 ? (
                <Bar data={appChartData} options={barOptions} />
              ) : (
                <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)' }}>No application data</div>
              )}
            </div>
          </div>

          <div className="glass-card analytics-chart-card">
            <h3 className="analytics-chart-title">Project Status Distribution</h3>
            <div style={{ height: '260px' }}>
              {projects.length > 0 ? (
                <Pie data={projectChartData} options={pieOptions} />
              ) : (
                <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)' }}>No project data</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AnalyticsPage;
