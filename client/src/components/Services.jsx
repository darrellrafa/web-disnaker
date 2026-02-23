function Services() {
    const services = [
        {
            icon: '💼',
            title: 'Cari Lowongan',
            description: 'Temukan berbagai lowongan pekerjaan yang sesuai dengan keahlian dan minat Anda'
        },
        {
            icon: '🎓',
            title: 'Pelatihan Skill',
            description: 'Tingkatkan kemampuan dengan berbagai program pelatihan berkualitas'
        },
        {
            icon: '📜',
            title: 'Sertifikasi',
            description: 'Dapatkan sertifikat resmi untuk meningkatkan kredibilitas profesional Anda'
        },
        {
            icon: '📝',
            title: 'Buat CV',
            description: 'Buat CV profesional dengan template yang menarik dan mudah digunakan'
        },
        {
            icon: '🤝',
            title: 'Konsultasi Karir',
            description: 'Konsultasi dengan ahli untuk merencanakan dan mengembangkan karir Anda'
        },
        {
            icon: '📊',
            title: 'Analisis Skill',
            description: 'Evaluasi kemampuan Anda dan dapatkan rekomendasi pengembangan skill'
        }
    ]

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="services-header">
                    <h2 className="services-title">Layanan Kami</h2>
                    <p className="services-subtitle">
                        Kami menyediakan berbagai layanan untuk membantu Anda mencapai karir impian
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
