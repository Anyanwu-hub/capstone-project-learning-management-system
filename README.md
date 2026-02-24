# TS Academy LMS Backend

REST API for a Learning Management System (LMS) built with Node.js, Express, and MongoDB.

## Features
- JWT authentication
- Role-based access control (Admin, Staff, User)
- CRUD for Users, Courses, Lessons, Enrollments, Assignments, Submissions, Grades
- Input validation and centralized error handling
- Rate limiting for API and auth routes
- Swagger API docs

## Project Structure
```
src/
├── controllers
├── routes
├── services
├── models
├── middlewares
├── utils
└── app.js
```

## Setup
1. Install dependencies
```
npm install
```

2. Configure environment variables
```
cp .env.sample .env
```
Update `MONGO_URI` and `JWT_SECRET` in `.env`.

3. Start the server
```
npm run dev
```

## Tests
```
npm test
```

## Seed Data
Populate demo data (admin, staff, student, course, lesson, assignment, submission, grade):
```
npm run seed
```

Demo credentials:
- `admin@tsacademy.com` / `password123`
- `staff@tsacademy.com` / `password123`
- `student@tsacademy.com` / `password123`

## API Docs
Swagger UI is available at:
`/api/docs`

## Notes
- Admin can manage users.
- Staff/Admin can manage courses, lessons, assignments, and grades.
- Users can enroll, submit assignments, and view their own grades.
