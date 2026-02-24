const Course = require("../models/course.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
});

const getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new ApiError(404, "Course not found");
  res.json(course);
});

const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create({
    title: req.body.title,
    description: req.body.description,
    published: req.body.published ?? false,
    createdBy: req.user._id,
  });
  res.status(201).json(course);
});

const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!course) throw new ApiError(404, "Course not found");
  res.json(course);
});

const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) throw new ApiError(404, "Course not found");
  res.status(204).send();
});

module.exports = { listCourses, getCourse, createCourse, updateCourse, deleteCourse };
