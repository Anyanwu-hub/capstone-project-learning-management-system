const express = require("express");
const { body, param, query } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listSubmissions,
  getSubmission,
  createSubmission,
  updateSubmission,
  deleteSubmission,
} = require("../controllers/submission.controller");

const router = express.Router();

router.use(auth);

router.get(
  "/",
  [
    query("assignmentId").optional().isMongoId(),
    query("studentId").optional().isMongoId(),
  ],
  validate,
  listSubmissions
);
router.get("/:id", [param("id").isMongoId()], validate, getSubmission);

router.post(
  "/",
  [
    body("assignmentId").isMongoId(),
    body("studentId").optional().isMongoId(),
    body("content").trim().notEmpty(),
  ],
  validate,
  createSubmission
);

router.put("/:id", [param("id").isMongoId()], validate, updateSubmission);
router.delete("/:id", [param("id").isMongoId()], validate, deleteSubmission);

module.exports = router;
