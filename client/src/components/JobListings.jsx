function JobListings({ jobs, loading }) {
    const displayJobs = jobs.slice(0, 6) // Show first 6 jobs

    if (loading) {
        return (
            <section id="jobs" className="job-listings">
                <div className="container">
                    <div className="loading">
                        <div className="loading-spinner"></div>
                        <p>Memuat lowongan kerja...</p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="jobs" className="job-listings">
            <div className="container">
                <div className="job-listings-header">
                    <h2 className="job-listings-title">Lowongan Kerja Terbaru</h2>
                    <p className="job-listings-subtitle">
                        Temukan pekerjaan yang sesuai dengan keahlian dan minat Anda
                    </p>
                </div>

                <div className="job-grid">
                    {displayJobs.map((job, index) => (
                        <div
                            key={job.id}
                            className="job-card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="job-header">
                                <h3 className="job-title">{job.title}</h3>
                            </div>

                            <div className="job-company-info">
                                <p className="job-company">{job.company}</p>
                                <p className="job-location">📍 {job.location}</p>
                            </div>

                            <div className="job-meta">
                                <div className="job-meta-item">
                                    <span className="job-meta-label">Pengalaman</span>
                                    <span className="job-meta-value">{job.experience}</span>
                                </div>
                                <div className="job-meta-item">
                                    <span className="job-meta-label">Pendidikan</span>
                                    <span className="job-meta-value">{job.education}</span>
                                </div>
                            </div>

                            <div className="job-salary-section">
                                <span className="job-salary-label">Gaji</span>
                                <span className="job-salary">{job.salary}</span>
                            </div>

                            <button className="job-apply-btn">Lamar</button>
                        </div>
                    ))}
                </div>

                <div className="job-view-all">
                    <button className="view-all-btn">Lihat Semua Lowongan</button>
                </div>
            </div>
        </section>
    )
}

export default JobListings
