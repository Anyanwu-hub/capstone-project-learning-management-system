const Enrollment = require("../models/enrollment.model");
const Course = require("../models/course.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listEnrollments = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.courseId) filter.courseId = req.query.courseId;
  if (req.user.role === "user") filter.userId = req.user._id;
  const enrollments = await Enrollment.find(filter).sort({ createdAt: -1 });
  res.json(enrollments);
});

const getEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) throw new ApiError(404, "Enrollment not found");
  if (req.user.role === "user" && enrollment.userId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Forbidden");
  }
  res.json(enrollment);
});

const createEnrollment = asyncHandler(async (req, res) => {
  const userId =
    req.user.role === "user" ? req.user._id : req.body.userId || req.user._id;
  const courseId = req.body.courseId;

  const course = await Course.findById(courseId);
  if (!course) throw new ApiError(404, "Course not found");

  const existing = await Enrollment.findOne({ userId, courseId });
  if (existing) throw new ApiError(409, "User already enrolled in this course");

  const enrollment = await Enrollment.create({
    userId,
    courseId,
    status: req.body.status || "active",
  });
  res.status(201).json(enrollment);
});

const updateEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!enrollment) throw new ApiError(404, "Enrollment not found");
  res.json(enrollment);
});

const deleteEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) throw new ApiError(404, "Enrollment not found");
  if (req.user.role === "user" && enrollment.userId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Forbidden");
  }
  await Enrollment.deleteOne({ _id: enrollment._id });
  res.status(204).send();
});

module.exports = {
  listEnrollments,
  getEnrollment,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
};
