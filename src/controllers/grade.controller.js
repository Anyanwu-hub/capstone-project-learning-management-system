const Grade = require("../models/grade.model");
const Submission = require("../models/submission.model");
const Assignment = require("../models/assignment.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listGrades = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.submissionId) filter.submissionId = req.query.submissionId;
  if (req.user.role === "user") {
    const submissions = await Submission.find({ studentId: req.user._id }).select("_id");
    filter.submissionId = { $in: submissions.map((s) => s._id) };
  }
  const grades = await Grade.find(filter).sort({ createdAt: -1 });
  res.json(grades);
});

const getGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.findById(req.params.id);
  if (!grade) throw new ApiError(404, "Grade not found");
  if (req.user.role === "user") {
    const submission = await Submission.findById(grade.submissionId);
    if (!submission || submission.studentId.toString() !== req.user._id.toString()) {
      throw new ApiError(403, "Forbidden");
    }
  }
  res.json(grade);
});

const createGrade = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.body.submissionId);
  if (!submission) throw new ApiError(404, "Submission not found");

  const assignment = await Assignment.findById(submission.assignmentId);
  if (!assignment) throw new ApiError(404, "Assignment not found");

  if (req.body.score > assignment.maxScore) {
    throw new ApiError(400, "Score exceeds assignment maxScore");
  }

  const existing = await Grade.findOne({ submissionId: req.body.submissionId });
  if (existing) throw new ApiError(409, "Submission already graded");

  const grade = await Grade.create({
    submissionId: req.body.submissionId,
    gradedBy: req.user._id,
    score: req.body.score,
    feedback: req.body.feedback,
  });
  res.status(201).json(grade);
});

const updateGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.findById(req.params.id);
  if (!grade) throw new ApiError(404, "Grade not found");

  if (req.body.score !== undefined) {
    const submission = await Submission.findById(grade.submissionId);
    const assignment = await Assignment.findById(submission.assignmentId);
    if (req.body.score > assignment.maxScore) {
      throw new ApiError(400, "Score exceeds assignment maxScore");
    }
  }

  const updated = await Grade.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json(updated);
});

const deleteGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.findByIdAndDelete(req.params.id);
  if (!grade) throw new ApiError(404, "Grade not found");
  res.status(204).send();
});

module.exports = { listGrades, getGrade, createGrade, updateGrade, deleteGrade };
