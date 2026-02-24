const express = require("express");
const { body, param, query } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listLessons,
  getLesson,
  createLesson,
  updateLesson,
  deleteLesson,
} = require("../controllers/lesson.controller");

const router = express.Router();

router.use(auth);

router.get("/", [query("courseId").optional().isMongoId()], validate, listLessons);
router.get("/:id", [param("id").isMongoId()], validate, getLesson);

router.post(
  "/",
  role("admin", "staff"),
  [
    body("courseId").isMongoId(),
    body("title").trim().notEmpty(),
    body("content").optional().isString(),
    body("order").optional().isNumeric(),
  ],
  validate,
  createLesson
);

router.put(
  "/:id",
  role("admin", "staff"),
  [param("id").isMongoId()],
  validate,
  updateLesson
);

router.delete("/:id", role("admin", "staff"), [param("id").isMongoId()], validate, deleteLesson);

module.exports = router;
