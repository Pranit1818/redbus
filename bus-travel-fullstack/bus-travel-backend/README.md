# Bus Travel Backend API

A RESTful API built with Node.js, Express, and MongoDB for a bus travel application.

## 📁 Project Structure

```
bus-travel-backend/
│
├── src/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas
│   ├── middleware/      # Auth middleware
│   ├── routes/          # API routes
│   ├── controllers/     # Business logic
│   └── utils/           # Utility functions
│
├── .env                 # Environment variables
├── server.js            # Entry point
└── package.json         # Dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Installation

1. **Navigate to backend folder:**
```bash
cd bus-travel-backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Setup environment variables:**
- Copy `.env.example` to `.env`
- Update the values (especially MongoDB URI and JWT Secret)

4. **Start MongoDB:**
```bash
# If using local MongoDB
mongod
```

5. **Run the server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Stories
- `GET /api/stories` - Get all stories
- `GET /api/stories/:id` - Get single story
- `POST /api/stories` - Create story (Protected)
- `PUT /api/stories/:id` - Update story (Protected)
- `DELETE /api/stories/:id` - Delete story (Protected)

### Comments
- `GET /api/comments/story/:storyId` - Get comments for a story
- `POST /api/comments` - Create comment (Protected)
- `DELETE /api/comments/:id` - Delete comment (Protected)

### Bookings
- `GET /api/bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get single booking (Protected)
- `POST /api/bookings` - Create booking (Protected)
- `PUT /api/bookings/:id/cancel` - Cancel booking (Protected)

### Notifications
- `GET /api/notifications` - Get user notifications (Protected)
- `PUT /api/notifications/:id/read` - Mark as read (Protected)
- `PUT /api/notifications/read-all` - Mark all as read (Protected)
- `DELETE /api/notifications/:id` - Delete notification (Protected)

## 🔐 Authentication

This API uses JWT (JSON Web Tokens) for authentication.

**To access protected routes:**
1. Register or login to get a token
2. Include token in Authorization header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

## 📝 Example Requests

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Story
```bash
POST http://localhost:5000/api/stories
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "My Amazing Journey",
  "description": "This was an incredible trip...",
  "imageUrl": "https://example.com/image.jpg"
}
```

### Create Booking
```bash
POST http://localhost:5000/api/bookings
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "source": "Mumbai",
  "destination": "Pune",
  "travelDate": "2024-12-25",
  "passengers": 2
}
```

## 🗃️ Database Models

### User
- name, email, password
- Passwords are hashed using bcrypt

### Story
- title, description, imageUrl, author, authorName

### Comment
- text, story (reference), author, authorName

### Booking
- user, userName, source, destination, travelDate, passengers, totalPrice, status

### Notification
- user, title, message, type, isRead

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **dotenv** - Environment variables

## 📧 Email Service

The backend includes a mock email service that logs emails to the console. In production, integrate with:
- SendGrid
- Mailgun
- AWS SES
- Nodemailer

## 🔧 Development

```bash
# Install nodemon for auto-reload
npm install -g nodemon

# Run in development mode
npm run dev
```

## 📌 Notes

- All protected routes require JWT token
- Booking creates automatic notification
- Email sending is mocked (console.log)
- Default booking price: ₹500 per passenger
- Password minimum length: 6 characters

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env file

**JWT Error:**
- Verify JWT_SECRET is set
- Check token format in Authorization header

**Port Already in Use:**
- Change PORT in .env file
- Kill process using port 5000

## 📄 License

MIT
