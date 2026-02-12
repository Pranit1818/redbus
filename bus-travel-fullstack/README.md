# 🚌 Bus Travel Full Stack Application

A complete Full Stack Bus Travel Web Application with User Authentication, Booking System, Travel Stories, Notifications, Route Planning, Dark Mode, and Multi-Language Support.

---

## 📦 What's Inside This Package

```
bus-travel-fullstack/
│
├── bus-travel-backend/          # Backend API (Node.js + Express + MongoDB)
│   ├── src/
│   ├── .env                     # ⚠️ UPDATE THIS FILE!
│   ├── server.js
│   └── package.json
│
├── bus-travel-frontend/         # Frontend UI (React + Vite + Tailwind)
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md                    # This file (Setup instructions)
```

---

## ✨ Features

✅ **User Authentication** - Register, Login, JWT, Protected Routes
✅ **Travel Stories** - Post stories, Add comments, View all stories
✅ **Booking System** - Book bus tickets, View bookings, Cancel bookings
✅ **Notification System** - Auto-created notifications, Mark read/unread
✅ **Route Planner** - Google Maps integration, Visual route display
✅ **Dark Mode** - Light/Dark theme toggle with localStorage
✅ **Multi-Language** - English and Hindi support with i18next

---

## 🚀 Quick Start (Complete Setup in 10 Minutes)

### Prerequisites

Install these first:
1. **Node.js** (v14+) - [Download here](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud - **Recommended**)
   - [MongoDB Community](https://www.mongodb.com/try/download/community) (Local)

---

### Step 1: Setup MongoDB

**Using MongoDB Atlas (Recommended):**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier)
3. Click "Connect" → "Connect your application"
4. Copy connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

**Using Local MongoDB:**
- Connection string: `mongodb://localhost:27017/bus-travel-app`

---

### Step 2: Setup Backend

1. **Open Terminal 1** and navigate to backend:
```bash
cd bus-travel-backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**

Open `bus-travel-backend/.env` file and update:

```env
PORT=5000
NODE_ENV=development

# IMPORTANT: Replace with your MongoDB connection string
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/bus-travel-app

# OR for local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/bus-travel-app

JWT_SECRET=my_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

4. **Start the backend server:**
```bash
npm run dev
```

✅ **Success!** You should see:
```
🚀 Server is running on port 5000
✅ MongoDB Connected: cluster0.mongodb.net
```

**⚠️ Keep this terminal open!**

---

### Step 3: Setup Frontend

1. **Open a NEW Terminal (Terminal 2)** and navigate to frontend:
```bash
cd bus-travel-frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the frontend:**
```bash
npm run dev
```

✅ **Success!** You should see:
```
VITE v4.5.0  ready in 500 ms

➜  Local:   http://localhost:3000/
```

---

### Step 4: Open in Browser

**Open your browser and go to:**
👉 **http://localhost:3000**

🎉 **You should see the Bus Travel home page!**

---

## 🧪 Test the Application

### 1. Register a New Account
- Click "Register" button (top right)
- Fill in your details
- Click "Register" → You're logged in!

### 2. Book a Bus Ticket
- On home page, fill booking form:
  - From: `Mumbai`
  - To: `Pune`
  - Date: Tomorrow
  - Passengers: `2`
- Click "Book Now"
- ✅ Success! Check "Notifications" page

### 3. Share a Travel Story
- Go to "Travel Stories"
- Click "Share Story"
- Add title, description, image URL
- Post and view your story
- Add comments!

### 4. Try Other Features
- ✅ **Dark Mode**: Click moon/sun icon
- ✅ **Language**: Click EN/हिं button
- ✅ **Route Planner**: Plan routes with Google Maps
- ✅ **Notifications**: View and manage notifications
- ✅ **Bookings**: View and cancel bookings

---

## 📊 What's Running

```
┌─────────────────────────────────────────────┐
│         YOUR COMPUTER                        │
│                                              │
│  Terminal 1             Terminal 2          │
│  ┌──────────┐          ┌──────────┐        │
│  │ Backend  │  ←────→  │ Frontend │        │
│  │ :5000    │          │ :3000    │        │
│  └────┬─────┘          └────┬─────┘        │
│       │                     │               │
│       ↓                     ↓               │
│  ┌─────────┐          ┌─────────┐          │
│  │ MongoDB │          │ Browser │          │
│  └─────────┘          └─────────┘          │
└─────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **i18next** - Multi-language
- **Axios** - HTTP client
- **React Toastify** - Notifications

---

## 📁 Project Structure

### Backend (`bus-travel-backend/`)
```
src/
├── config/           # Database connection
├── models/           # MongoDB schemas (User, Story, Comment, Booking, Notification)
├── middleware/       # JWT authentication
├── routes/           # API routes
├── controllers/      # Business logic
└── utils/            # Helper functions (email service)
```

### Frontend (`bus-travel-frontend/`)
```
src/
├── components/       # React components (Navbar, ProtectedRoute)
├── pages/            # Page components (Home, Login, Stories, etc.)
├── context/          # State management (Auth, Theme)
├── utils/            # API utilities
└── i18n/             # Language translations
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Stories
- `GET /api/stories` - Get all stories
- `POST /api/stories` - Create story
- `DELETE /api/stories/:id` - Delete story

### Comments
- `GET /api/comments/story/:storyId` - Get comments
- `POST /api/comments` - Create comment
- `DELETE /api/comments/:id` - Delete comment

### Bookings
- `GET /api/bookings` - Get bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

**Total: 17 API Endpoints**

---

## 🐛 Troubleshooting

### Backend Issues

**"Port 5000 already in use"**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**"MongoDB connection failed"**
- Check `.env` file has correct MONGODB_URI
- Replace `<password>` with actual password
- Check if IP is whitelisted in MongoDB Atlas

**"Cannot find module"**
```bash
cd bus-travel-backend
rm -rf node_modules
npm install
```

### Frontend Issues

**"Port 3000 already in use"**
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

**Blank page in browser**
- Open browser console (F12)
- Check for errors
- Ensure backend is running
- Clear browser cache

**"npm install" fails**
```bash
cd bus-travel-frontend
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 📝 Quick Commands

### Backend
```bash
cd bus-travel-backend
npm install              # Install dependencies
npm run dev              # Start development server
npm start                # Start production server
```

### Frontend
```bash
cd bus-travel-frontend
npm install              # Install dependencies
npm run dev              # Start development server
npm run build            # Build for production
```

---

## 🎯 Default Credentials for Testing

After setup, create your own account using the Register page.

**Test Data Examples:**
- Source: Mumbai, Delhi, Bangalore
- Destination: Pune, Agra, Chennai
- Passengers: 1-10
- Price: ₹500 per passenger

---

## 🔒 Security Notes

⚠️ **Important for Production:**

1. Change `JWT_SECRET` in `.env` to a strong random string
2. Use environment-specific `.env` files
3. Enable HTTPS
4. Use MongoDB Atlas with strong passwords
5. Add rate limiting
6. Enable CORS only for trusted domains

---

## 📚 Additional Documentation

- **Backend README**: `bus-travel-backend/README.md`
- **Frontend README**: `bus-travel-frontend/README.md`
- **API Documentation**: Check backend README

---

## 🚀 Deployment

### Backend Deployment:
- Heroku
- Railway
- Render
- DigitalOcean

### Frontend Deployment:
- Vercel (Recommended)
- Netlify
- GitHub Pages

### Database:
- MongoDB Atlas (Recommended)

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] MongoDB setup (Atlas or Local)
- [ ] Backend `.env` configured
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend running on port 5000
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend running on port 3000
- [ ] Can register new user
- [ ] Can create booking
- [ ] Can post story
- [ ] Dark mode works
- [ ] Language toggle works

---

## 🎉 You're All Set!

Your Full Stack Bus Travel Application is ready to use!

**What's Working:**
✅ Complete backend API with 17 endpoints
✅ Beautiful React frontend with 7 pages
✅ User authentication with JWT
✅ MongoDB database
✅ All 7 features implemented
✅ Dark mode & Multi-language support

**Need Help?**
- Check the README files in each folder
- Review the troubleshooting section
- Test with the examples provided

**Happy Coding! 🚀**

---

## 📞 Support Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**License:** MIT
