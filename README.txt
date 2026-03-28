Hello! Here is my full-stack internship assignment.

TECH STACK:
- Backend: CodeIgniter 4 (PHP)
- Frontend: React.js
- Database: MySQL

HOW TO RUN THIS PROJECT:

1. DATABASE SETUP
- Create a new database in MySQL called 'intern_assignment'.
- Import the included 'intern_assignment.sql' file to create the 'auth_user' and 'teachers' tables.

2. BACKEND SETUP (Runs on port 8080)
- Open the 'backend' folder in your terminal.
- Run: composer install
- Update the .env file with your local MySQL database password if needed.
- Run: php spark serve

3. FRONTEND SETUP (Runs on port 3000)
- Open the 'frontend' folder in a new terminal.
- Run: npm install
- Run: npm start

FEATURES COMPLETED:
- Database with 1-to-1 relationship between auth_user and teachers.
- Single POST API to register a user into both tables.
- Login API that generates a JWT Token for authentication.
- React frontend with React Router for page navigation.