function Stats({ stats }) {
    const statItems = [
        { label: 'Lowongan Kerja', value: '500+', icon: '💼' },
        { label: 'Perusahaan Partner', value: '50,000+', icon: '🏢' },
        { label: 'Tingkat Keberhasilan', value: '100%', icon: '✅' },
        { label: 'Pengguna Puas', value: '95%', icon: '⭐' }
    ]

    return (
        <section className="stats">
            <div className="container">
                <div className="stats-grid">
                    {statItems.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-number">{stat.value}</div>
                            <div className="stat-label">{stat.icon} {stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Stats
