# Scholarship Management System

A React-based web application for managing scholarships and student applications.

## Features

### Admin Features
- Add new scholarships with name, amount, and deadline
- View all student applications
- Track application statuses

### Student Features
- Browse available scholarships
- Apply for scholarships
- Track application status

## Installation & Deployment

1. Install Node.js (if not already installed)
2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open http://localhost:3000 in your browser

## Build for Production

To create a production build:
```
npm run build
```

## Project Structure
```
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Usage

1. Select "Admin Login" or "Student Login" on the homepage
2. Admin can add scholarships and view all applications
3. Students can browse and apply for scholarships
4. Use the logout button to switch between roles