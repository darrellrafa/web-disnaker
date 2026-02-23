# DISNAKER - Job Portal Landing Page

A modern, premium landing page for a job portal platform built with React (frontend) and Node.js (backend).

## 🚀 Features

- **Premium Design**: Modern dark blue theme with smooth animations and gradients
- **Responsive**: Fully responsive design that works on all devices
- **React Frontend**: Built with React and Vite for fast development
- **Node.js Backend**: Express API server with job listings and newsletter endpoints
- **Interactive Components**: 
  - Dynamic navbar with scroll effect
  - Hero section with search functionality
  - Animated statistics cards
  - Service showcase
  - Job listings with filtering
  - Newsletter subscription
  - Comprehensive footer

## 📁 Project Structure

```
web-disnaker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Stats.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── JobListings.jsx
│   │   │   ├── Newsletter.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx        # Main App component
│   │   ├── App.css        # Component styles
│   │   ├── index.css      # Global styles & design system
│   │   └── main.jsx       # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/                # Node.js backend
    ├── server.js          # Express API server
    └── package.json

```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 🌐 API Endpoints

### GET `/api/jobs`
Get all job listings with optional filters
- Query params: `search`, `location`, `type`

### GET `/api/jobs/:id`
Get a specific job by ID

### POST `/api/newsletter`
Subscribe to newsletter
- Body: `{ "email": "user@example.com" }`

### GET `/api/stats`
Get platform statistics

### GET `/api/health`
Health check endpoint

## 🎨 Design System

The project uses a comprehensive design system with:
- **Color Palette**: Premium dark blue theme with accent colors
- **Typography**: Inter & Outfit fonts from Google Fonts
- **Spacing**: Consistent spacing scale
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first approach

## 🚀 Building for Production

### Frontend
```bash
cd client
npm run build
```

The production build will be in `client/dist/`

### Backend
The backend is production-ready. Just set the `PORT` environment variable if needed.

## 📝 Customization

### Changing Colors
Edit the CSS variables in `client/src/index.css`:
```css
:root {
  --color-primary: #0a1e3e;
  --color-accent: #3b82f6;
  /* ... more variables */
}
```

### Adding More Jobs
Edit the `jobs` array in `server/server.js`

### Modifying Components
All React components are in `client/src/components/`

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

ISC

---

Made with ❤️ using React & Node.js
