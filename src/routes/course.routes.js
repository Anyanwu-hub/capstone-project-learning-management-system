const express = require("express");
const { body, param } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/course.controller");

const router = express.Router();

router.use(auth);

router.get("/", listCourses);
router.get("/:id", [param("id").isMongoId()], validate, getCourse);

router.post(
  "/",
  role("admin", "staff"),
  [body("title").trim().notEmpty(), body("description").optional().isString()],
  validate,
  createCourse
);

router.put(
  "/:id",
  role("admin", "staff"),
  [param("id").isMongoId()],
  validate,
  updateCourse
);

router.delete("/:id", role("admin", "staff"), [param("id").isMongoId()], validate, deleteCourse);

module.exports = router;
