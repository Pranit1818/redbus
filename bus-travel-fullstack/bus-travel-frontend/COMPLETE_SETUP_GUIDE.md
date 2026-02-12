# 🚌 Bus Travel Application - Complete Setup Guide

## 📦 What You Have

A complete Full Stack Bus Travel Web Application with:

### Backend (Node.js + Express + MongoDB)
- ✅ User Authentication (JWT)
- ✅ Travel Stories (User Generated Content)
- ✅ Comments System
- ✅ Booking System
- ✅ Notification System
- ✅ Mock Email Service

### Frontend (React + Vite + Tailwind CSS)
- ✅ User Authentication UI
- ✅ Travel Stories with Comments
- ✅ Booking Management
- ✅ Notifications Page
- ✅ Route Planner with Google Maps
- ✅ Dark Mode Toggle
- ✅ Multi-Language Support (English/Hindi)

---

## 🚀 Complete Setup Instructions

### Step 1: Prerequisites

Install these on your computer:
1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - [MongoDB Community Edition](https://www.mongodb.com/try/download/community) (Local)
   - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud - Recommended)

---

### Step 2: Backend Setup

1. **Extract and navigate to backend folder:**
```bash
cd bus-travel-backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**

Open `.env` file and update:
```env
PORT=5000
NODE_ENV=development

# For Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/bus-travel-app

# OR For MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bus-travel-app

JWT_SECRET=your_super_secret_key_here_change_this
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

4. **Start MongoDB (if using local):**
```bash
mongod
```

5. **Start the backend server:**
```bash
# Development mode (auto-reload)
npm run dev

# OR Production mode
npm start
```

✅ Backend should now be running on `http://localhost:5000`

Test by visiting: http://localhost:5000
You should see: `{"message": "Bus Travel API is running"}`

---

### Step 3: Frontend Setup

1. **Open a NEW terminal** (keep backend running)

2. **Navigate to frontend folder:**
```bash
cd bus-travel-frontend
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start the frontend server:**
```bash
npm run dev
```

✅ Frontend should now be running on `http://localhost:3000`

---

## 🎉 You're Ready!

### Open your browser and go to:
👉 **http://localhost:3000**

### Test the Application:

1. **Register a New Account**
   - Click "Register" button
   - Fill in your details
   - You'll be auto-logged in

2. **Book a Trip**
   - On home page, fill the booking form
   - Example: Mumbai → Pune
   - Select date and passengers
   - Click "Book Now"
   - Check "Notifications" page for confirmation

3. **Share a Travel Story**
   - Go to "Travel Stories"
   - Click "Share Story"
   - Add title, description, and image URL
   - Post your story
   - Click on any story to view details and add comments

4. **View Your Bookings**
   - Click "My Bookings" in navbar
   - See all your bookings
   - Cancel if needed

5. **Plan a Route**
   - Go to "Route Planner"
   - Enter source and destination
   - View route on Google Maps

6. **Try Dark Mode**
   - Click the moon/sun icon in navbar
   - See the entire app switch themes

7. **Switch Language**
   - Click "EN" or "हिं" in navbar
   - See all text translate

---

## 📊 API Endpoints Reference

### Authentication
```
POST   http://localhost:5000/api/auth/register
POST   http://localhost:5000/api/auth/login
GET    http://localhost:5000/api/auth/me [Protected]
```

### Stories
```
GET    http://localhost:5000/api/stories
POST   http://localhost:5000/api/stories [Protected]
DELETE http://localhost:5000/api/stories/:id [Protected]
```

### Comments
```
GET    http://localhost:5000/api/comments/story/:storyId
POST   http://localhost:5000/api/comments [Protected]
DELETE http://localhost:5000/api/comments/:id [Protected]
```

### Bookings
```
GET    http://localhost:5000/api/bookings [Protected]
POST   http://localhost:5000/api/bookings [Protected]
PUT    http://localhost:5000/api/bookings/:id/cancel [Protected]
```

### Notifications
```
GET    http://localhost:5000/api/notifications [Protected]
PUT    http://localhost:5000/api/notifications/:id/read [Protected]
PUT    http://localhost:5000/api/notifications/read-all [Protected]
DELETE http://localhost:5000/api/notifications/:id [Protected]
```

---

## 🧪 Testing with Postman/Thunder Client

### 1. Register User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Create Booking (Protected)
```http
POST http://localhost:5000/api/bookings
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "source": "Mumbai",
  "destination": "Pune",
  "travelDate": "2024-12-25",
  "passengers": 2
}
```

---

## 🐛 Common Issues & Solutions

### Issue: "ECONNREFUSED" or "Cannot connect to backend"
**Solution:**
- Make sure backend is running on port 5000
- Check if MongoDB is running
- Verify MONGODB_URI in .env

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill

# OR change PORT in .env
PORT=5001
```

### Issue: "MongoDB connection failed"
**Solution:**
- If using local MongoDB, start it: `mongod`
- If using Atlas, check connection string in .env
- Make sure your IP is whitelisted in Atlas

### Issue: "Port 3000 already in use"
**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill

# OR change port in vite.config.js
server: { port: 3001 }
```

### Issue: "npm install fails"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### Issue: "Dark mode not working"
**Solution:**
- Clear browser cache and localStorage
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

## 📱 Project Structure

```
bus-travel-app/
│
├── bus-travel-backend/          # Backend folder
│   ├── src/
│   │   ├── config/              # Database config
│   │   ├── models/              # MongoDB schemas
│   │   ├── middleware/          # Auth middleware
│   │   ├── routes/              # API routes
│   │   ├── controllers/         # Business logic
│   │   └── utils/               # Helper functions
│   ├── .env                     # Environment variables
│   ├── server.js                # Entry point
│   └── package.json             # Dependencies
│
└── bus-travel-frontend/         # Frontend folder
    ├── src/
    │   ├── components/          # React components
    │   ├── pages/               # Page components
    │   ├── context/             # State management
    │   ├── utils/               # API utilities
    │   └── i18n/                # Translations
    ├── index.html               # HTML template
    ├── vite.config.js           # Vite config
    └── package.json             # Dependencies
```

---

## 🎯 Features Overview

### 1. Authentication
- Users can register and login
- JWT tokens for secure authentication
- Protected routes for authenticated users
- Persistent login sessions

### 2. Booking System
- Book bus tickets with route details
- View all bookings
- Cancel bookings
- Automatic notifications on booking
- Price calculation (₹500 per passenger)

### 3. Travel Stories
- Users can share travel stories
- Upload story with title, description, and image
- Comment on any story
- View all stories
- Delete own stories and comments

### 4. Notifications
- Receive booking confirmations
- Mark as read/unread
- Delete notifications
- Real-time notification count

### 5. Route Planner
- Plan routes with Google Maps
- View route visualization
- Popular routes suggestions
- Open directly in Google Maps

### 6. Dark Mode
- Toggle between light and dark themes
- Preference saved in browser
- Smooth transitions
- Beautiful color schemes

### 7. Multi-Language
- English and Hindi support
- Easy language switching
- All UI text translated
- Saved preference

---

## 🔒 Security Notes

1. **Change JWT Secret in Production:**
   - Generate a strong random secret
   - Update JWT_SECRET in .env

2. **Use HTTPS in Production:**
   - Never send passwords over HTTP
   - Use SSL certificates

3. **MongoDB Security:**
   - Use strong passwords
   - Enable authentication
   - Use MongoDB Atlas for production

4. **Environment Variables:**
   - Never commit .env to git
   - Use different secrets for development/production

---

## 📈 Next Steps & Enhancements

Want to improve the app? Here are some ideas:

1. **File Upload:**
   - Add image upload for stories
   - Use services like Cloudinary or AWS S3

2. **Real Email Service:**
   - Integrate SendGrid or Mailgun
   - Send actual booking confirmations

3. **Payment Integration:**
   - Add Razorpay or Stripe
   - Process real payments

4. **Admin Panel:**
   - Manage users and bookings
   - View statistics and analytics

5. **Bus Search:**
   - Add bus availability checking
   - Show seat selection

6. **User Profiles:**
   - Profile picture
   - Edit profile information
   - Travel history

7. **Social Features:**
   - Like and share stories
   - Follow other travelers
   - Friend system

8. **Mobile App:**
   - React Native version
   - Push notifications

---

## 🎓 Learning Resources

### MongoDB
- [MongoDB Tutorial](https://www.mongodb.com/docs/manual/tutorial/)
- [Mongoose Docs](https://mongoosejs.com/docs/)

### React
- [React Docs](https://react.dev/)
- [React Router](https://reactrouter.com/)

### Node.js
- [Node.js Docs](https://nodejs.org/docs/)
- [Express Guide](https://expressjs.com/en/guide/routing.html)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Dark Mode Guide](https://tailwindcss.com/docs/dark-mode)

---

## 💡 Tips for Beginners

1. **Start Simple:**
   - Test one feature at a time
   - Use Postman to test APIs before connecting frontend

2. **Read Error Messages:**
   - Error messages tell you exactly what's wrong
   - Check browser console for frontend errors
   - Check terminal for backend errors

3. **Use Git:**
   - Commit your changes regularly
   - Create branches for new features

4. **Ask for Help:**
   - Google error messages
   - Check Stack Overflow
   - Read documentation

5. **Practice:**
   - Try modifying existing features
   - Add your own features
   - Break things and fix them!

---

## 📞 Support

If you encounter any issues:

1. Check this guide first
2. Read the error message carefully
3. Check if all services are running
4. Verify environment variables
5. Clear cache and restart servers

---

## ✨ Congratulations!

You now have a fully functional Bus Travel Web Application with:
- ✅ User authentication
- ✅ Booking system
- ✅ Travel stories and comments
- ✅ Notifications
- ✅ Route planning
- ✅ Dark mode
- ✅ Multi-language support

**Happy Coding! 🚀**
