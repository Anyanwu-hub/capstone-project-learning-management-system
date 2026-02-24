const express = require("express");
const { body, param, query } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listAssignments,
  getAssignment,
  createAssignment,
  updateAssignment,
  deleteAssignment,
} = require("../controllers/assignment.controller");

const router = express.Router();

router.use(auth);

router.get(
  "/",
  [
    query("courseId").optional().isMongoId(),
    query("lessonId").optional().isMongoId(),
  ],
  validate,
  listAssignments
);
router.get("/:id", [param("id").isMongoId()], validate, getAssignment);

router.post(
  "/",
  role("admin", "staff"),
  [
    body("courseId").isMongoId(),
    body("lessonId").optional().isMongoId(),
    body("title").trim().notEmpty(),
    body("description").optional().isString(),
    body("dueDate").optional().isISO8601(),
    body("maxScore").optional().isNumeric(),
  ],
  validate,
  createAssignment
);

router.put(
  "/:id",
  role("admin", "staff"),
  [param("id").isMongoId()],
  validate,
  updateAssignment
);

router.delete("/:id", role("admin", "staff"), [param("id").isMongoId()], validate, deleteAssignment);

module.exports = router;
