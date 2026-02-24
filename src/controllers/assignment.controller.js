const Assignment = require("../models/assignment.model");
const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const listAssignments = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.courseId) filter.courseId = req.query.courseId;
  if (req.query.lessonId) filter.lessonId = req.query.lessonId;
  const assignments = await Assignment.find(filter).sort({ createdAt: -1 });
  res.json(assignments);
});

const getAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) throw new ApiError(404, "Assignment not found");
  res.json(assignment);
});

const createAssignment = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.body.courseId);
  if (!course) throw new ApiError(404, "Course not found");

  if (req.body.lessonId) {
    const lesson = await Lesson.findById(req.body.lessonId);
    if (!lesson || lesson.courseId.toString() !== req.body.courseId) {
      throw new ApiError(400, "Lesson does not belong to course");
    }
  }

  const assignment = await Assignment.create({
    courseId: req.body.courseId,
    lessonId: req.body.lessonId,
    title: req.body.title,
    description: req.body.description,
    dueDate: req.body.dueDate,
    maxScore: req.body.maxScore,
    createdBy: req.user._id,
  });
  res.status(201).json(assignment);
});

const updateAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!assignment) throw new ApiError(404, "Assignment not found");
  res.json(assignment);
});

const deleteAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findByIdAndDelete(req.params.id);
  if (!assignment) throw new ApiError(404, "Assignment not found");
  res.status(204).send();
});

module.exports = {
  listAssignments,
  getAssignment,
  createAssignment,
  updateAssignment,
  deleteAssignment,
};
