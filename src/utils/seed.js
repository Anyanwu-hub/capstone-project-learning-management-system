require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/user.model");
const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const Enrollment = require("../models/enrollment.model");
const Assignment = require("../models/assignment.model");
const Submission = require("../models/submission.model");
const Grade = require("../models/grade.model");

const MONGO_URI = process.env.MONGO_URI || "";

const seed = async () => {
  if (!MONGO_URI) {
    // eslint-disable-next-line no-console
    console.error("Missing MONGO_URI in environment.");
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    Lesson.deleteMany({}),
    Enrollment.deleteMany({}),
    Assignment.deleteMany({}),
    Submission.deleteMany({}),
    Grade.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash("password123", 10);

  const [admin, staff, student] = await User.create([
    { name: "Admin User", email: "admin@tsacademy.com", password: passwordHash, role: "admin" },
    { name: "Staff User", email: "staff@tsacademy.com", password: passwordHash, role: "staff" },
    { name: "Student User", email: "student@tsacademy.com", password: passwordHash, role: "user" },
  ]);

  const course = await Course.create({
    title: "Intro to Node.js",
    description: "Backend fundamentals and REST APIs",
    createdBy: staff._id,
    published: true,
  });

  const lessons = await Lesson.create([
    { courseId: course._id, title: "Express Basics", content: "Routing and middleware", order: 1 },
    { courseId: course._id, title: "MongoDB + Mongoose", content: "Schemas and models", order: 2 },
  ]);

  const assignment = await Assignment.create({
    courseId: course._id,
    lessonId: lessons[0]._id,
    title: "Build CRUD APIs",
    description: "Create CRUD endpoints for courses and lessons",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxScore: 100,
    createdBy: staff._id,
  });

  await Enrollment.create({
    userId: student._id,
    courseId: course._id,
    status: "active",
  });

  const submission = await Submission.create({
    assignmentId: assignment._id,
    studentId: student._id,
    content: "My CRUD API submission",
  });

  await Grade.create({
    submissionId: submission._id,
    gradedBy: staff._id,
    score: 92,
    feedback: "Solid work. Add more validation.",
  });

  // eslint-disable-next-line no-console
  console.log("Seed complete.");
  await mongoose.disconnect();
};

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Seed failed:", err);
  process.exit(1);
});
