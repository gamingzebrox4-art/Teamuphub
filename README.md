# TeamUpHub - Premium MERN Stack Platform

A modern, premium MERN stack web application for team collaboration and freelancing with Redux Toolkit, Tailwind CSS, and Framer Motion animations.

## 🚀 Features

### Core Features
- **Team Collaboration**: Create and join teams with custom roles and permissions
- **Freelance Marketplace**: Post projects and bid on opportunities
- **Real-time Communication**: Team chat and project messaging
- **User Profiles**: Comprehensive profiles with portfolios and skills
- **Advanced Search & Filtering**: Find teams and projects easily

### Technical Features
- **Authentication**: Email/Phone OTP verification, Google OAuth, JWT with HttpOnly cookies
- **State Management**: Redux Toolkit with normalized state using createEntityAdapter
- **Optimistic Updates**: Immediate UI updates with rollback on failure
- **Premium UI**: Glassmorphism design, dark/light mode, Framer Motion animations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Comprehensive prop types and error handling

## 🛠 Tech Stack

### Frontend
- **React.js 18** - Modern React with hooks
- **Redux Toolkit** - State management with RTK slices
- **React Router 6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client with interceptors
- **React Hook Form** - Form handling and validation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email sending
- **Google Auth Library** - OAuth integration
- **Multer & Cloudinary** - File upload handling

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd teamuphub
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
npm run backend:install

# Install frontend dependencies
npm run frontend:install

# Or install all at once
npm run install:all
```

### 3. Environment Setup

#### Backend Environment
Copy the example environment file and configure:
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your configuration:
```env
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/teamuphub

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL
CLIENT_URL=http://localhost:3000
```

### 4. Database Setup
Make sure MongoDB is running, then seed the database with sample data:
```bash
npm run backend:seed
```

### 5. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run backend:dev  # Backend on port 5000
npm run frontend:dev # Frontend on port 3000
```

## 🏗 Project Structure

```
teamuphub/
├── backend/                 # Express.js backend
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Custom middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # Express routes
│   ├── scripts/            # Database seeding scripts
│   ├── utils/              # Utility functions
│   └── server.js           # Entry point
├── frontend/               # React frontend
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store and slices
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   └── App.jsx         # Main App component
│   ├── index.html          # HTML template
│   └── vite.config.js      # Vite configuration
└── package.json            # Root package.json
```

## 🔧 Redux Store Architecture

### Slices Overview
- **authSlice**: User authentication and session management
- **profileSlice**: User profile management
- **teamsSlice**: Team creation, membership, and management
- **projectsSlice**: Freelance project management
- **bidsSlice**: Project bidding system
- **uiSlice**: UI state, modals, toasts, and theme

### Key Features
- **createEntityAdapter**: Normalized state for teams and projects
- **createAsyncThunk**: Async actions with loading/error states
- **Optimistic Updates**: Immediate UI feedback with rollback
- **Redux Persist**: Persisting safe, non-sensitive state
- **Selectors**: Memoized selectors for derived data

### Example Usage
```javascript
// Using the auth hook
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { user, loginUser, loading } = useAuth();
  
  const handleLogin = async (credentials) => {
    try {
      await loginUser(credentials);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
}
```

## 🎨 UI Design System

### Theme System
- **Light/Dark Mode**: Automatic system preference detection
- **Color Palette**: Primary, secondary, accent, and neutral colors
- **Typography**: Inter and Poppins fonts from Google Fonts
- **Spacing**: Consistent spacing scale
- **Border Radius**: 2xl rounded corners for premium feel

### Component Classes
```css
/* Buttons */
.btn-primary     /* Primary action buttons */
.btn-secondary   /* Secondary action buttons */
.btn-outline     /* Outlined buttons */
.btn-ghost       /* Ghost buttons */

/* Cards */
.card            /* Basic card */
.card-hover      /* Card with hover effects */
.glass-card      /* Glassmorphism card */

/* Inputs */
.input           /* Form inputs */
.input-error     /* Error state inputs */
```

## 🔐 Authentication System

### Features
- **Email/Phone OTP**: Secure verification system
- **Google OAuth**: One-click social login
- **JWT Tokens**: HttpOnly cookies for security
- **Password Reset**: Email-based password recovery
- **Session Management**: Automatic token refresh

### Security Measures
- **bcrypt**: Password hashing with salt rounds
- **Rate Limiting**: Prevent brute force attacks
- **CORS**: Proper cross-origin resource sharing
- **Helmet**: Security headers
- **Input Validation**: Server-side validation

## 📊 Database Models

### User Model
- Personal information and authentication
- Skills, experience, and preferences
- Team memberships and ownership
- Social links and portfolio

### Team Model
- Team details and settings
- Member management with roles
- Available positions and applications
- Team statistics and social links

### Project Model
- Project details and requirements
- Budget and timeline information
- Skill requirements and deliverables
- Bidding and communication features

### Bid Model
- Bid details and proposals
- Milestone and payment terms
- Negotiation history
- Status tracking and analytics

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use secure JWT secrets
- Configure production database
- Set up proper CORS origins
- Configure email service
- Set up Cloudinary for file uploads

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Teams Endpoints
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create team
- `GET /api/teams/:id` - Get team by ID
- `PUT /api/teams/:id` - Update team
- `POST /api/teams/:id/apply` - Apply to team

### Projects Endpoints
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project

### Bids Endpoints
- `POST /api/bids` - Create bid
- `GET /api/bids/my-bids` - Get user's bids
- `PUT /api/bids/:id` - Update bid
- `DELETE /api/bids/:id` - Withdraw bid

## 🧪 Testing

### Sample Login Credentials
After seeding the database, you can use these credentials:
- **Email**: john@example.com | **Password**: Password123
- **Email**: jane@example.com | **Password**: Password123
- **Email**: mike@example.com | **Password**: Password123

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by premium design systems
- Community-driven development approach

---

**TeamUpHub** - Where professionals connect, collaborate, and create extraordinary projects together.