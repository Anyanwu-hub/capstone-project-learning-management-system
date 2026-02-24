const express = require("express");
const { body, param } = require("express-validator");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");

const router = express.Router();

router.use(auth, role("admin"));

router.get("/", listUsers);
router.get("/:id", [param("id").isMongoId()], validate, getUser);

router.post(
  "/",
  [
    body("name").trim().notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("role").optional().isIn(["admin", "staff", "user"]),
  ],
  validate,
  createUser
);

router.put(
  "/:id",
  [
    param("id").isMongoId(),
    body("email").optional().isEmail(),
    body("password").optional().isLength({ min: 6 }),
    body("role").optional().isIn(["admin", "staff", "user"]),
  ],
  validate,
  updateUser
);

router.delete("/:id", [param("id").isMongoId()], validate, deleteUser);

module.exports = router;
