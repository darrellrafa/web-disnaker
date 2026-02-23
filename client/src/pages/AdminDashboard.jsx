import { useState } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [activeMenu, setActiveMenu] = useState('overview');

    // Sample data for stats
    const stats = [
        {
            icon: '/total-pendaftar.svg',
            label: 'Total Pendaftar',
            value: '1,250',
            change: '+12%',
            changeType: 'positive',
            subtitle: 'Dari semua program'
        },
        {
            icon: '📝',
            label: 'Butuh Review',
            value: '45',
            change: 'Urgent',
            changeType: 'urgent',
            subtitle: 'Menunggu verifikasi'
        },
        {
            icon: '📊',
            label: 'Kuota Terisi',
            value: '85%',
            change: '',
            changeType: 'neutral',
            subtitle: '',
            progress: 85
        },
        {
            icon: '✅',
            label: 'Program Aktif',
            value: '5',
            change: 'On Track',
            changeType: 'success',
            subtitle: 'Periode ini'
        }
    ];

    // Sample data for program status
    const programStatus = [
        { name: 'Web Development', current: 450, total: 500 },
        { name: 'UI/UX Design', current: 320, total: 400 },
        { name: 'Data Science', current: 280, total: 300 },
        { name: 'Digital Marketing', current: 385, total: 400 },
        { name: 'Mobile Development', current: 250, total: 300 }
    ];

    // Sample data for recent registrants
    const recentRegistrants = [
        {
            id: 'AP',
            name: 'Andi Pratama',
            program: 'Web Development',
            date: '22 Des 2024',
            score: 95,
            status: 'pending',
            action: 'Review'
        },
        {
            id: 'SN',
            name: 'Siti Nurhaliza',
            program: 'UI/UX Design',
            date: '22 Des 2024',
            score: 92,
            status: 'pending',
            action: 'Review'
        },
        {
            id: 'BS',
            name: 'Budi Santoso',
            program: 'Data Science',
            date: '21 Des 2024',
            score: 88,
            status: 'approved',
            action: 'Review'
        },
        {
            id: 'DL',
            name: 'Dewi Lestari',
            program: 'Digital Marketing',
            date: '21 Des 2024',
            score: 78,
            status: 'pending',
            action: 'Review'
        },
        {
            id: 'RH',
            name: 'Rudi Hermawan',
            program: 'Web Development',
            date: '20 Des 2024',
            score: 90,
            status: 'approved',
            action: 'Review'
        }
    ];

    // Chart data points (simplified)
    const chartData = [
        { week: 'Minggu 1', value: 150 },
        { week: 'Minggu 2', value: 180 },
        { week: 'Minggu 3', value: 165 },
        { week: 'Minggu 4', value: 220 },
        { week: 'Minggu 5', value: 240 },
        { week: 'Minggu 6', value: 280 }
    ];

    const maxValue = Math.max(...chartData.map(d => d.value));

    return (
        <div className="admin-dashboard">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <img src="/logo.svg" alt="Logo" />
                    </div>
                    <div className="sidebar-brand">
                        <div className="brand-name">Disnaker</div>
                        <div className="brand-subtitle">Admin Panel</div>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-section-title">MENU ADMIN</div>
                    <ul className="nav-menu">
                        <li className={activeMenu === 'overview' ? 'active' : ''}>
                            <a href="#" onClick={() => setActiveMenu('overview')}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>Overview</span>
                            </a>
                        </li>
                        <li className={activeMenu === 'peserta' ? 'active' : ''}>
                            <a href="#" onClick={() => setActiveMenu('peserta')}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>Statistik Peserta</span>
                            </a>
                        </li>
                        <li className={activeMenu === 'program' ? 'active' : ''}>
                            <a href="#" onClick={() => setActiveMenu('program')}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 3H8C9.06087 3 10.0783 3.42143 10.8284 4.17157C11.5786 4.92172 12 5.93913 12 7V21C12 20.2044 11.6839 19.4413 11.1213 18.8787C10.5587 18.3161 9.79565 18 9 18H2V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M22 3H16C14.9391 3 13.9217 3.42143 13.1716 4.17157C12.4214 4.92172 12 5.93913 12 7V21C12 20.2044 12.3161 19.4413 12.8787 18.8787C13.4413 18.3161 14.2044 18 15 18H22V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>Kelola Program</span>
                            </a>
                        </li>
                    </ul>

                    <div className="sidebar-footer">
                        <a href="#" className="logout-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Keluar</span>
                        </a>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                {/* Header */}
                <header className="admin-header">
                    <div className="header-left">
                        <h1 className="page-title">Dashboard Overview</h1>
                        <p className="page-subtitle">Selasa, 20 Desember 2024 • 14:30 WIB</p>
                    </div>
                    <div className="header-right">
                        <button className="btn-filter">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Filter
                        </button>
                        <button className="btn-export">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Export Data
                        </button>
                    </div>
                </header>

                {/* Stats Cards */}
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-header">
                                <div className="stat-icon">{stat.icon}</div>
                                {stat.change && (
                                    <span className={`stat-badge ${stat.changeType}`}>
                                        {stat.changeType === 'positive' && '↗'}
                                        {stat.changeType === 'urgent' && '⚠'}
                                        {stat.changeType === 'success' && '✓'}
                                        {stat.change}
                                    </span>
                                )}
                            </div>
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                            {stat.subtitle && <div className="stat-subtitle">{stat.subtitle}</div>}
                            {stat.progress !== undefined && (
                                <div className="stat-progress">
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${stat.progress}%` }}></div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Charts and Program Status Row */}
                <div className="dashboard-row">
                    {/* Chart Section */}
                    <div className="chart-section">
                        <div className="section-header">
                            <div>
                                <h2 className="section-title">Tren Pendaftaran Mingguan</h2>
                                <p className="section-subtitle">Data 6 minggu terakhir</p>
                            </div>
                            <div className="chart-legend">
                                <span className="legend-item">
                                    <span className="legend-dot pendaftar"></span>
                                    Pendaftar
                                </span>
                                <span className="legend-item">
                                    <span className="legend-dot diterima"></span>
                                    Diterima
                                </span>
                            </div>
                        </div>
                        <div className="chart-container">
                            <div className="chart-area">
                                <svg className="line-chart" viewBox="0 0 600 200" preserveAspectRatio="none">
                                    {/* Grid lines */}
                                    <line x1="0" y1="0" x2="600" y2="0" stroke="#e5e7eb" strokeWidth="1" />
                                    <line x1="0" y1="50" x2="600" y2="50" stroke="#e5e7eb" strokeWidth="1" />
                                    <line x1="0" y1="100" x2="600" y2="100" stroke="#e5e7eb" strokeWidth="1" />
                                    <line x1="0" y1="150" x2="600" y2="150" stroke="#e5e7eb" strokeWidth="1" />
                                    <line x1="0" y1="200" x2="600" y2="200" stroke="#e5e7eb" strokeWidth="1" />

                                    {/* Area fill */}
                                    <path
                                        d={`M 0 ${200 - (chartData[0].value / maxValue) * 180} ${chartData.map((d, i) =>
                                            `L ${(i * 120)} ${200 - (d.value / maxValue) * 180}`
                                        ).join(' ')} L 600 200 L 0 200 Z`}
                                        fill="url(#gradient)"
                                        opacity="0.3"
                                    />

                                    {/* Line */}
                                    <path
                                        d={`M 0 ${200 - (chartData[0].value / maxValue) * 180} ${chartData.map((d, i) =>
                                            `L ${(i * 120)} ${200 - (d.value / maxValue) * 180}`
                                        ).join(' ')}`}
                                        stroke="#0a2540"
                                        strokeWidth="3"
                                        fill="none"
                                    />

                                    {/* Points */}
                                    {chartData.map((d, i) => (
                                        <circle
                                            key={i}
                                            cx={i * 120}
                                            cy={200 - (d.value / maxValue) * 180}
                                            r="5"
                                            fill="#0a2540"
                                        />
                                    ))}

                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#0a2540" stopOpacity="0.5" />
                                            <stop offset="100%" stopColor="#0a2540" stopOpacity="0.05" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div className="chart-labels">
                                {chartData.map((d, i) => (
                                    <div key={i} className="chart-label">{d.week}</div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Program Status Section */}
                    <div className="program-status-section">
                        <div className="section-header">
                            <h2 className="section-title">Status Program</h2>
                        </div>
                        <div className="program-list">
                            {programStatus.map((program, index) => (
                                <div key={index} className="program-item">
                                    <div className="program-info">
                                        <div className="program-name">{program.name}</div>
                                        <div className="program-count">{program.current}/{program.total}</div>
                                    </div>
                                    <div className="program-progress">
                                        <div className="progress-bar">
                                            <div
                                                className="progress-fill"
                                                style={{ width: `${(program.current / program.total) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Registrants Table */}
                <div className="table-section">
                    <div className="section-header">
                        <h2 className="section-title">Pendaftar Terbaru</h2>
                        <a href="#" className="view-all-link">Lihat Semua</a>
                    </div>
                    <p className="section-subtitle">Daftar peserta yang perlu direview</p>

                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Nama</th>
                                    <th>Program</th>
                                    <th>Tanggal</th>
                                    <th>Score</th>
                                    <th>Status</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentRegistrants.map((registrant, index) => (
                                    <tr key={index}>
                                        <td>
                                            <div className="user-cell">
                                                <div className="user-avatar">{registrant.id}</div>
                                                <span className="user-name">{registrant.name}</span>
                                            </div>
                                        </td>
                                        <td>{registrant.program}</td>
                                        <td>{registrant.date}</td>
                                        <td>
                                            <div className="score-cell">
                                                <span className="score-value">{registrant.score}</span>
                                                <div className="score-bar">
                                                    <div
                                                        className="score-fill"
                                                        style={{ width: `${registrant.score}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`status-badge ${registrant.status}`}>
                                                {registrant.status === 'pending' ? '⏱ Pending' : '✓ Approved'}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn-action">{registrant.action}</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
