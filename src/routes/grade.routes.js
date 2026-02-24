const express = require("express");
const { body, param, query } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listGrades,
  getGrade,
  createGrade,
  updateGrade,
  deleteGrade,
} = require("../controllers/grade.controller");

const router = express.Router();

router.use(auth);

router.get("/", [query("submissionId").optional().isMongoId()], validate, listGrades);
router.get("/:id", [param("id").isMongoId()], validate, getGrade);

router.post(
  "/",
  role("admin", "staff"),
  [body("submissionId").isMongoId(), body("score").isNumeric(), body("feedback").optional().isString()],
  validate,
  createGrade
);

router.put(
  "/:id",
  role("admin", "staff"),
  [param("id").isMongoId()],
  validate,
  updateGrade
);

router.delete("/:id", role("admin", "staff"), [param("id").isMongoId()], validate, deleteGrade);

module.exports = router;
