import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      home: "Home",
      stories: "Travel Stories",
      bookings: "My Bookings",
      notifications: "Notifications",
      routePlanner: "Route Planner",
      login: "Login",
      logout: "Logout",
      register: "Register",
      
      // Home Page
      welcome: "Welcome to Bus Travel",
      bookYourJourney: "Book Your Journey Today",
      exploreStories: "Explore Travel Stories",
      planRoute: "Plan Your Route",
      
      // Auth
      email: "Email",
      password: "Password",
      name: "Name",
      loginButton: "Login",
      registerButton: "Register",
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: "Already have an account?",
      signUp: "Sign Up",
      signIn: "Sign In",
      
      // Booking
      source: "From",
      destination: "To",
      travelDate: "Travel Date",
      passengers: "Passengers",
      bookNow: "Book Now",
      myBookings: "My Bookings",
      bookingConfirmed: "Booking Confirmed",
      totalPrice: "Total Price",
      cancel: "Cancel",
      
      // Stories
      travelStories: "Travel Stories",
      shareStory: "Share Your Story",
      title: "Title",
      description: "Description",
      imageUrl: "Image URL",
      postStory: "Post Story",
      comments: "Comments",
      addComment: "Add Comment",
      writeComment: "Write a comment...",
      
      // Notifications
      noNotifications: "No notifications",
      markAllRead: "Mark All Read",
      
      // Route Planner
      planYourRoute: "Plan Your Route",
      viewRoute: "View Route",
      
      // Common
      submit: "Submit",
      close: "Close",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      loading: "Loading...",
      error: "Error",
      success: "Success"
    }
  },
  hi: {
    translation: {
      // Navigation
      home: "होम",
      stories: "यात्रा कहानियाँ",
      bookings: "मेरी बुकिंग",
      notifications: "सूचनाएं",
      routePlanner: "रूट प्लानर",
      login: "लॉगिन",
      logout: "लॉगआउट",
      register: "रजिस्टर",
      
      // Home Page
      welcome: "बस ट्रैवल में आपका स्वागत है",
      bookYourJourney: "आज ही अपनी यात्रा बुक करें",
      exploreStories: "यात्रा कहानियाँ देखें",
      planRoute: "अपना रूट प्लान करें",
      
      // Auth
      email: "ईमेल",
      password: "पासवर्ड",
      name: "नाम",
      loginButton: "लॉगिन करें",
      registerButton: "रजिस्टर करें",
      dontHaveAccount: "खाता नहीं है?",
      alreadyHaveAccount: "पहले से खाता है?",
      signUp: "साइन अप करें",
      signIn: "साइन इन करें",
      
      // Booking
      source: "कहाँ से",
      destination: "कहाँ तक",
      travelDate: "यात्रा तिथि",
      passengers: "यात्री",
      bookNow: "अभी बुक करें",
      myBookings: "मेरी बुकिंग",
      bookingConfirmed: "बुकिंग कन्फर्म",
      totalPrice: "कुल मूल्य",
      cancel: "रद्द करें",
      
      // Stories
      travelStories: "यात्रा कहानियाँ",
      shareStory: "अपनी कहानी साझा करें",
      title: "शीर्षक",
      description: "विवरण",
      imageUrl: "छवि URL",
      postStory: "कहानी पोस्ट करें",
      comments: "टिप्पणियाँ",
      addComment: "टिप्पणी जोड़ें",
      writeComment: "एक टिप्पणी लिखें...",
      
      // Notifications
      noNotifications: "कोई सूचना नहीं",
      markAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
      
      // Route Planner
      planYourRoute: "अपना रूट प्लान करें",
      viewRoute: "रूट देखें",
      
      // Common
      submit: "जमा करें",
      close: "बंद करें",
      edit: "संपादित करें",
      delete: "हटाएं",
      save: "सहेजें",
      loading: "लोड हो रहा है...",
      error: "त्रुटि",
      success: "सफलता"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
