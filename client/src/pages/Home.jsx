import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import JobListings from '../components/JobListings'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

function Home() {
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch jobs from backend
        const fetchData = async () => {
            try {
                const jobsRes = await fetch('http://localhost:5000/api/jobs')
                const jobsData = await jobsRes.json()
                setJobs(jobsData)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    return (
        <div className="app">
            <Navbar />
            <Hero />
            <Categories />
            <JobListings jobs={jobs} loading={loading} />
            <Newsletter />
            <Footer />
        </div>
    )
}

export default Home
