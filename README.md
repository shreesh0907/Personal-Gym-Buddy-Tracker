🏋️ Workout Buddy
A full-stack MERN application that allows users to securely track and manage their workout sessions. Users can create an account, log in, and maintain a personalized workout history including exercise details, load, and repetitions.

🚀 Features
🔐 User Authentication & Authorization using JWT
👤 User Registration & Login
📝 Create Workout Entries
📋 View Workout History
❌ Delete Workouts
💾 Persistent Data Storage with MongoDB
🔒 Protected Routes & Secure APIs
📱 Responsive User Interface

🛠️ Tech Stack
## Frontend
React.js
React Router
Tailwind CSS

## Backend
Node.js
Express.js
JWT Authentication

## Database
MongoDB
Mongoose

⚙️ Installation
Clone the Repository
git clone https://github.com/yourusername/workout-buddy.git
cd workout-buddy
Backend Setup
cd backend
npm install

Create a .env file:

PORT=4000
MONGO_URI=your_mongodb_connection_string
SECRET=your_jwt_secret

Start Backend Server:
npm run dev
Frontend Setup
cd frontend
npm install
npm run dev

Frontend will run on:
http://localhost:5173

🔑 Authentication

This application uses JSON Web Tokens (JWT) for authentication.
Protected operations such as creating and deleting workouts require a valid user token.

## Future Improvements
✏️ Edit Existing Workouts
📊 Workout Analytics Dashboard
📅 Workout Calendar View
🏆 Fitness Goal Tracking
🌙 Dark Mode Support

👨‍💻 Author
Shreesh Pandey