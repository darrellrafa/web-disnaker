import { useState } from 'react'

function Hero() {
    const [searchQuery, setSearchQuery] = useState('')

    const handleSearch = (e) => {
        e.preventDefault()
        console.log('Searching for:', searchQuery)
    }

    return (
        <section id="home" className="hero">
            <div className="hero-container container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Tingkatkan Skill, Siap Kerja di Era Digital
                    </h1>
                    <p className="hero-subtitle">
                        Platform pelatihan digital gratis dari Kementerian Ketenagakerjaan untuk meningkatkan kompetensi tenaga kerja Indonesia
                    </p>

                    <form className="hero-search" onSubmit={handleSearch}>
                        <div className="hero-search-wrapper">
                            <svg className="hero-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Cari pelatihan..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search training"
                                className="hero-search-input"
                            />
                            <button type="submit" className="hero-search-btn">
                                Cari
                            </button>
                        </div>
                    </form>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-number">500+</div>
                            <div className="hero-stat-label">Program Pelatihan</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-number">50,000+</div>
                            <div className="hero-stat-label">Peserta Aktif</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-number">100%</div>
                            <div className="hero-stat-label">Gratis</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-number">95%</div>
                            <div className="hero-stat-label">Tingkat Kepuasan</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
