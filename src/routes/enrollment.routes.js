const express = require("express");
const { body, param, query } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listEnrollments,
  getEnrollment,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
} = require("../controllers/enrollment.controller");

const router = express.Router();

router.use(auth);

router.get("/", [query("courseId").optional().isMongoId()], validate, listEnrollments);
router.get("/:id", [param("id").isMongoId()], validate, getEnrollment);

router.post(
  "/",
  [
    body("courseId").isMongoId(),
    body("userId").optional().isMongoId(),
    body("status").optional().isIn(["active", "completed", "cancelled"]),
  ],
  validate,
  createEnrollment
);

router.put(
  "/:id",
  role("admin", "staff"),
  [param("id").isMongoId(), body("status").optional().isIn(["active", "completed", "cancelled"])],
  validate,
  updateEnrollment
);

router.delete("/:id", [param("id").isMongoId()], validate, deleteEnrollment);

module.exports = router;
