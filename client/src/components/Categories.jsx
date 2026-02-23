function Categories() {
    const categories = [
        {
            id: 1,
            name: 'Web Development',
            count: '120+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </svg>
            )
        },
        {
            id: 2,
            name: 'UI/UX Design',
            count: '85+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6" />
                    <path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24" />
                    <path d="M1 12h6m6 0h6" />
                    <path d="m4.93 19.07 4.24-4.24m5.66-5.66 4.24-4.24" />
                </svg>
            )
        },
        {
            id: 3,
            name: 'Digital Marketing',
            count: '95+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
            )
        },
        {
            id: 4,
            name: 'Data Science',
            count: '75+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                </svg>
            )
        },
        {
            id: 5,
            name: 'Mobile Development',
            count: '65+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            )
        },
        {
            id: 6,
            name: 'Video Editing',
            count: '55+ Pelatihan',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
            )
        }
    ]

    return (
        <section className="categories">
            <div className="container">
                <div className="categories-header">
                    <h2 className="categories-title">Kategori Pelatihan</h2>
                    <p className="categories-subtitle">
                        Pilih kategori yang sesuai dengan minat dan tujuan karir Anda
                    </p>
                </div>

                <div className="categories-grid">
                    {categories.map((category) => (
                        <a href={`#category-${category.id}`} key={category.id} className="category-card">
                            <div className="category-icon">
                                {category.icon}
                            </div>
                            <div className="category-info">
                                <h3 className="category-name">{category.name}</h3>
                                <p className="category-count">{category.count}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Categories
