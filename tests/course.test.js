const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../src/app");
const User = require("../src/models/user.model");

describe("Courses", () => {
  test("staff can create a course", async () => {
    const staff = await User.create({
      name: "Staff",
      email: "staff@test.com",
      password: "password123",
      role: "staff",
    });

    const token = jwt.sign({ sub: staff._id.toString(), role: "staff" }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const res = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Intro to Testing",
        description: "Test course creation",
        published: true,
      });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Intro to Testing");
  });
});
