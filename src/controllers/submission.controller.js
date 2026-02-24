const Submission = require("../models/submission.model");
const Assignment = require("../models/assignment.model");
const Enrollment = require("../models/enrollment.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listSubmissions = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.assignmentId) filter.assignmentId = req.query.assignmentId;
  if (req.query.studentId) filter.studentId = req.query.studentId;
  if (req.user.role === "user") filter.studentId = req.user._id;
  const submissions = await Submission.find(filter).sort({ createdAt: -1 });
  res.json(submissions);
});

const getSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) throw new ApiError(404, "Submission not found");
  if (req.user.role === "user" && submission.studentId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Forbidden");
  }
  res.json(submission);
});

const createSubmission = asyncHandler(async (req, res) => {
  const studentId =
    req.user.role === "user" ? req.user._id : req.body.studentId || req.user._id;
  const assignment = await Assignment.findById(req.body.assignmentId);
  if (!assignment) throw new ApiError(404, "Assignment not found");

  if (assignment.dueDate && new Date() > new Date(assignment.dueDate)) {
    throw new ApiError(400, "Assignment deadline has passed");
  }

  const enrollment = await Enrollment.findOne({
    userId: studentId,
    courseId: assignment.courseId,
    status: "active",
  });
  if (!enrollment) throw new ApiError(400, "Student not enrolled in course");

  const existing = await Submission.findOne({
    assignmentId: req.body.assignmentId,
    studentId,
  });
  if (existing) throw new ApiError(409, "Submission already exists");

  const submission = await Submission.create({
    assignmentId: req.body.assignmentId,
    studentId,
    content: req.body.content,
  });
  res.status(201).json(submission);
});

const updateSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) throw new ApiError(404, "Submission not found");
  if (req.user.role === "user" && submission.studentId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Forbidden");
  }
  const updated = await Submission.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json(updated);
});

const deleteSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) throw new ApiError(404, "Submission not found");
  if (req.user.role === "user" && submission.studentId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Forbidden");
  }
  await Submission.deleteOne({ _id: submission._id });
  res.status(204).send();
});

module.exports = {
  listSubmissions,
  getSubmission,
  createSubmission,
  updateSubmission,
  deleteSubmission,
};
