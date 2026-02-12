# Bus Travel Frontend

A modern React application for bus travel booking with multi-language support, dark mode, and real-time features.

## 🎨 Features

### ✅ 1. User Authentication
- User registration and login
- JWT token-based authentication
- Protected routes for authenticated users
- Persistent login sessions

### ✅ 2. Travel Stories (User Generated Content)
- Browse all travel stories
- Create new stories with images
- Comment on stories
- Delete own stories and comments
- Modal-based story viewing

### ✅ 3. Booking System
- Book bus tickets with route details
- View all bookings
- Cancel bookings
- Real-time booking status updates
- Price calculation (₹500 per passenger)

### ✅ 4. Notification System
- Receive booking confirmations
- Mark notifications as read/unread
- Delete notifications
- Unread notification count
- Type-based notification icons

### ✅ 5. Route Planner
- Plan routes with Google Maps integration
- Visual route display
- Popular routes suggestions
- Direct Google Maps link

### ✅ 6. Multi-Language Support (i18next)
- English (EN)
- Hindi (हिंदी)
- Easy language switching
- All UI text translated

### ✅ 7. Dark Mode
- Light/Dark theme toggle
- Saved preference in localStorage
- Smooth transitions
- Beautiful color schemes

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Backend server running on `http://localhost:5000`

### Installation

1. **Navigate to frontend folder:**
```bash
cd bus-travel-frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

The app will run on `http://localhost:3000`

4. **Build for production:**
```bash
npm run build
```

## 📁 Project Structure

```
bus-travel-frontend/
├── public/
│   └── (static assets)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with auth, theme, language
│   │   └── ProtectedRoute.jsx      # Route protection HOC
│   ├── pages/
│   │   ├── Home.jsx                # Landing page with booking form
│   │   ├── Login.jsx               # Login page
│   │   ├── Register.jsx            # Registration page
│   │   ├── Stories.jsx             # Travel stories with comments
│   │   ├── Bookings.jsx            # User bookings management
│   │   ├── Notifications.jsx       # Notifications page
│   │   └── RoutePlanner.jsx        # Route planning with maps
│   ├── context/
│   │   ├── AuthContext.jsx         # Authentication state management
│   │   └── ThemeContext.jsx        # Dark mode state management
│   ├── utils/
│   │   └── api.js                  # Axios instance with interceptors
│   ├── i18n/
│   │   └── config.js               # i18next configuration
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Tailwind + custom styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Configuration

### API Connection
The frontend connects to the backend at `http://localhost:5000/api`

To change this, edit `src/utils/api.js`:
```javascript
baseURL: 'http://localhost:5000/api'
```

### Google Maps (Optional)
For the Route Planner, you can add your Google Maps API key in `src/pages/RoutePlanner.jsx`:
```javascript
const url = `https://www.google.com/maps/embed/v1/directions?key=YOUR_API_KEY...`;
```

Currently uses a fallback approach that works without an API key.

## 🎨 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool (fast and modern)
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **i18next** - Internationalization
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications

## 📱 Pages Overview

### Home (`/`)
- Hero section with booking form
- Quick access to features
- Create bookings (requires authentication)

### Login (`/login`)
- Email and password login
- Redirects to home on success
- Link to registration

### Register (`/register`)
- Create new account
- Auto-login after registration
- Form validation

### Stories (`/stories`)
- Browse all travel stories
- Create new stories (authenticated users)
- Click to view full story
- Comment on stories
- Delete own stories/comments

### Bookings (`/bookings`) - Protected
- View all user bookings
- Booking details (route, date, passengers, price)
- Cancel confirmed bookings
- Status indicators

### Notifications (`/notifications`) - Protected
- View all notifications
- Mark as read/unread
- Delete notifications
- Mark all as read

### Route Planner (`/route-planner`)
- Enter source and destination
- View route on Google Maps
- Popular routes shortcuts
- Open in Google Maps app

## 🌐 Language Support

Switch between English and Hindi using the language toggle in the navbar.

**Supported Languages:**
- English (EN)
- Hindi (हिंदी)

All UI text is translated, including:
- Navigation menus
- Form labels
- Buttons
- Page titles
- Notifications

## 🌙 Dark Mode

Toggle dark mode using the moon/sun icon in the navbar.

**Features:**
- Smooth transitions
- Saved preference in localStorage
- Applies to all components
- Beautiful color schemes for both modes

## 🔐 Authentication Flow

1. **Registration:**
   - User fills form → Backend creates account → JWT token returned → Auto-login

2. **Login:**
   - User enters credentials → Backend verifies → JWT token returned → Saved in localStorage

3. **Protected Routes:**
   - JWT token sent with every API request
   - Invalid/expired token → Redirect to login

4. **Logout:**
   - Token removed from localStorage → Redirect to home

## 📊 State Management

### Auth Context
- Manages user authentication state
- Login/Register/Logout functions
- Persists user data in localStorage

### Theme Context
- Manages dark/light mode
- Persists theme preference in localStorage
- Applies theme to document

## 🎯 Key Features Explained

### Booking Flow
1. User fills booking form on home page
2. If not authenticated → Redirect to login
3. Backend creates booking
4. Notification created automatically
5. Mock email logged in backend console
6. Success message shown
7. Redirect to bookings page

### Story Comments
1. Click any story to view details
2. Comment section loads automatically
3. Authenticated users can comment
4. Comments show author name and timestamp
5. Users can delete their own comments

### Notification System
1. Created automatically on booking
2. Shows unread count
3. Mark individual or all as read
4. Delete functionality
5. Type-based icons and styling

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill

# Or change port in vite.config.js
server: { port: 3001 }
```

### Backend connection failed
- Ensure backend is running on port 5000
- Check `src/utils/api.js` for correct baseURL

### Dark mode not persisting
- Clear browser localStorage
- Check browser console for errors

### Maps not loading
- Check internet connection
- Try different source/destination
- Use "Open in Google Maps" button

## 📦 Build & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Build output: `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## 🔄 Backend Integration

### API Endpoints Used

**Authentication:**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

**Stories:**
- `GET /api/stories` - Get all stories
- `POST /api/stories` - Create story
- `DELETE /api/stories/:id` - Delete story

**Comments:**
- `GET /api/comments/story/:storyId` - Get comments
- `POST /api/comments` - Create comment
- `DELETE /api/comments/:id` - Delete comment

**Bookings:**
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/cancel` - Cancel booking

**Notifications:**
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change primary colors:
```javascript
colors: {
  primary: {
    500: '#3b82f6', // Your color
    600: '#2563eb',
    // ...
  }
}
```

### Translations
Add new languages in `src/i18n/config.js`:
```javascript
resources: {
  en: { ... },
  hi: { ... },
  es: { ... } // Spanish
}
```

## 📝 Notes

- JWT tokens expire based on backend configuration (default: 7 days)
- Booking price: ₹500 per passenger
- Maximum 10 passengers per booking
- Story images use Unsplash as fallback
- Dark mode preference saved per browser

## 🚀 Ready to Use!

1. Make sure backend is running
2. Start frontend with `npm run dev`
3. Register a new account
4. Start booking trips!

## 📄 License

MIT
