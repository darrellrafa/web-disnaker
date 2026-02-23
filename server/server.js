const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample job data matching reference design
const jobs = [
    {
        id: 1,
        title: 'Software Engineer',
        company: 'PT. Tech Solutions',
        location: 'Jakarta',
        type: 'Full Time',
        salary: 'Rp 10.000.000 - Rp 15.000.000',
        experience: '2-3 tahun',
        education: 'S1 Teknik Informatika',
        postedDate: '2 hari yang lalu',
        description: 'Kami mencari Software Engineer berpengalaman untuk bergabung dengan tim development kami.',
        requirements: ['Menguasai JavaScript, React', 'Pengalaman dengan Node.js', 'Komunikasi yang baik']
    },
    {
        id: 2,
        title: 'UI/UX Designer',
        company: 'PT. Creative Studio',
        location: 'Bandung',
        type: 'Full Time',
        salary: 'Rp 8.000.000 - Rp 12.000.000',
        experience: '1-2 tahun',
        education: 'S1 Desain Grafis',
        postedDate: '3 hari yang lalu',
        description: 'Bergabunglah dengan tim kreatif kami untuk menciptakan pengalaman pengguna yang luar biasa.',
        requirements: ['Menguasai Figma, Adobe XD', 'Portfolio yang kuat', 'Kreatif dan detail-oriented']
    },
    {
        id: 3,
        title: 'Digital Marketing',
        company: 'PT. Marketing Pro',
        location: 'Surabaya',
        type: 'Full Time',
        salary: 'Rp 7.000.000 - Rp 10.000.000',
        experience: '1-2 tahun',
        education: 'S1 Marketing/Komunikasi',
        postedDate: '1 hari yang lalu',
        description: 'Mencari Digital Marketing Specialist untuk mengelola kampanye digital kami.',
        requirements: ['SEO/SEM expertise', 'Social Media Marketing', 'Google Analytics']
    },
    {
        id: 4,
        title: 'Data Analyst',
        company: 'PT. Data Insights',
        location: 'Jakarta',
        type: 'Full Time',
        salary: 'Rp 9.000.000 - Rp 13.000.000',
        experience: '2-3 tahun',
        education: 'S1 Statistika/Matematika',
        postedDate: '4 hari yang lalu',
        description: 'Menganalisis data untuk memberikan insights yang valuable untuk bisnis.',
        requirements: ['Python, R, SQL', 'Data visualization', 'Statistical analysis']
    },
    {
        id: 5,
        title: 'Backend Developer',
        company: 'PT. Tech Innovate',
        location: 'Yogyakarta',
        type: 'Full Time',
        salary: 'Rp 11.000.000 - Rp 16.000.000',
        experience: '3-4 tahun',
        education: 'S1 Teknik Informatika',
        postedDate: '5 hari yang lalu',
        description: 'Membangun dan maintain sistem backend yang scalable dan reliable.',
        requirements: ['Node.js, Python', 'Database (MongoDB, PostgreSQL)', 'Microservices architecture']
    },
    {
        id: 6,
        title: 'Product Manager',
        company: 'PT. Product Labs',
        location: 'Jakarta',
        type: 'Full Time',
        salary: 'Rp 15.000.000 - Rp 20.000.000',
        experience: '4-5 tahun',
        education: 'S1 Manajemen/Teknik',
        postedDate: '1 minggu yang lalu',
        description: 'Memimpin pengembangan produk dari konsep hingga peluncuran.',
        requirements: ['Product management experience', 'Agile methodology', 'Strong leadership']
    }
];

// API Routes
app.get('/api/jobs', (req, res) => {
    const { search, location, type } = req.query;
    let filteredJobs = [...jobs];

    if (search) {
        filteredJobs = filteredJobs.filter(job =>
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (location) {
        filteredJobs = filteredJobs.filter(job =>
            job.location.toLowerCase().includes(location.toLowerCase())
        );
    }

    if (type) {
        filteredJobs = filteredJobs.filter(job =>
            job.type.toLowerCase() === type.toLowerCase()
        );
    }

    res.json(filteredJobs);
});

app.get('/api/jobs/:id', (req, res) => {
    const job = jobs.find(j => j.id === parseInt(req.params.id));
    if (job) {
        res.json(job);
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
});

app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
        return res.status(400).json({ message: 'Invalid email address' });
    }

    console.log('Newsletter subscription:', email);

    res.json({
        message: 'Successfully subscribed to newsletter!',
        email: email
    });
});

app.get('/api/stats', (req, res) => {
    res.json({
        totalJobs: '500+',
        companies: '50,000+',
        successRate: '100%',
        users: '95%'
    });
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📍 API available at http://localhost:${PORT}/api`);
});
