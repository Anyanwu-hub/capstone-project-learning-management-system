const Lesson = require("../models/lesson.model");
const Course = require("../models/course.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listLessons = asyncHandler(async (req, res) => {
  const filter = req.query.courseId ? { courseId: req.query.courseId } : {};
  const lessons = await Lesson.find(filter).sort({ order: 1, createdAt: -1 });
  res.json(lessons);
});

const getLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) throw new ApiError(404, "Lesson not found");
  res.json(lesson);
});

const createLesson = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.body.courseId);
  if (!course) throw new ApiError(404, "Course not found");
  const lesson = await Lesson.create({
    courseId: req.body.courseId,
    title: req.body.title,
    content: req.body.content,
    order: req.body.order || 0,
  });
  res.status(201).json(lesson);
});

const updateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!lesson) throw new ApiError(404, "Lesson not found");
  res.json(lesson);
});

const deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) throw new ApiError(404, "Lesson not found");
  res.status(204).send();
});

module.exports = { listLessons, getLesson, createLesson, updateLesson, deleteLesson };
