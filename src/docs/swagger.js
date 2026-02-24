const swaggerJsdoc = require("swagger-jsdoc");

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TS Academy LMS API",
      version: "1.0.0",
      description: "REST API for a Learning Management System",
    },
    servers: [{ url: "/api" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "boolean", example: true },
            message: { type: "string", example: "Validation failed" },
            details: { type: "array", items: { type: "object" } },
          },
        },
        User: {
          type: "object",
          properties: {
            _id: { type: "string", example: "64f9f1f9f1f9f1f9f1f9f1f9" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", example: "jane@example.com" },
            role: { type: "string", enum: ["admin", "staff", "user"] },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Course: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            createdBy: { type: "string" },
            published: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Lesson: {
          type: "object",
          properties: {
            _id: { type: "string" },
            courseId: { type: "string" },
            title: { type: "string" },
            content: { type: "string" },
            order: { type: "number" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Enrollment: {
          type: "object",
          properties: {
            _id: { type: "string" },
            userId: { type: "string" },
            courseId: { type: "string" },
            status: { type: "string", enum: ["active", "completed", "cancelled"] },
            enrolledAt: { type: "string", format: "date-time" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Assignment: {
          type: "object",
          properties: {
            _id: { type: "string" },
            courseId: { type: "string" },
            lessonId: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            dueDate: { type: "string", format: "date-time" },
            maxScore: { type: "number" },
            createdBy: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Submission: {
          type: "object",
          properties: {
            _id: { type: "string" },
            assignmentId: { type: "string" },
            studentId: { type: "string" },
            content: { type: "string" },
            submittedAt: { type: "string", format: "date-time" },
            score: { type: "number" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Grade: {
          type: "object",
          properties: {
            _id: { type: "string" },
            submissionId: { type: "string" },
            gradedBy: { type: "string" },
            score: { type: "number" },
            feedback: { type: "string" },
            gradedAt: { type: "string", format: "date-time" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            token: { type: "string" },
            user: { $ref: "#/components/schemas/User" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
    paths: {
      "/auth/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a new user",
          security: [],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  name: "Jane Doe",
                  email: "jane@example.com",
                  password: "password123",
                },
              },
            },
          },
          responses: {
            201: {
              description: "Registered",
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } },
              },
            },
            400: { description: "Validation error", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
            409: { description: "Email already registered", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Login and get JWT",
          security: [],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: { email: "jane@example.com", password: "password123" },
              },
            },
          },
          responses: {
            200: {
              description: "Logged in",
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } },
              },
            },
            401: { description: "Invalid credentials", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/users": {
        get: {
          tags: ["Users"],
          summary: "List users (admin)",
          responses: {
            200: {
              description: "Users list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/User" } } },
              },
            },
            401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
            403: { description: "Forbidden", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        post: {
          tags: ["Users"],
          summary: "Create user (admin)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  name: "Staff User",
                  email: "staff@example.com",
                  password: "password123",
                  role: "staff",
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            400: { description: "Validation error", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
            409: { description: "Email already registered", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/users/{id}": {
        get: {
          tags: ["Users"],
          summary: "Get user (admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "User", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Users"],
          summary: "Update user (admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: {
            content: {
              "application/json": {
                example: { name: "Updated Name", role: "staff" },
              },
            },
          },
          responses: {
            200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        delete: {
          tags: ["Users"],
          summary: "Delete user (admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            204: { description: "Deleted" },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/courses": {
        get: {
          tags: ["Courses"],
          summary: "List courses",
          responses: {
            200: {
              description: "Courses list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Course" } } },
              },
            },
          },
        },
        post: {
          tags: ["Courses"],
          summary: "Create course (staff/admin)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  title: "Intro to Node.js",
                  description: "Backend fundamentals",
                  published: true,
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
          },
        },
      },
      "/courses/{id}": {
        get: {
          tags: ["Courses"],
          summary: "Get course",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Course", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Courses"],
          summary: "Update course (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { title: "Updated Title" } } } },
          responses: {
            200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
          },
        },
        delete: {
          tags: ["Courses"],
          summary: "Delete course (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
      "/lessons": {
        get: {
          tags: ["Lessons"],
          summary: "List lessons",
          parameters: [{ name: "courseId", in: "query", schema: { type: "string" } }],
          responses: {
            200: {
              description: "Lessons list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Lesson" } } },
              },
            },
          },
        },
        post: {
          tags: ["Lessons"],
          summary: "Create lesson (staff/admin)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  courseId: "64f9f1f9f1f9f1f9f1f9f1f9",
                  title: "Express Basics",
                  content: "Routing and middleware",
                  order: 1,
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Lesson" } } } },
          },
        },
      },
      "/lessons/{id}": {
        get: {
          tags: ["Lessons"],
          summary: "Get lesson",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Lesson", content: { "application/json": { schema: { $ref: "#/components/schemas/Lesson" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Lessons"],
          summary: "Update lesson (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { title: "Updated Lesson" } } } },
          responses: { 200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Lesson" } } } } },
        },
        delete: {
          tags: ["Lessons"],
          summary: "Delete lesson (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
      "/enrollments": {
        get: {
          tags: ["Enrollments"],
          summary: "List enrollments",
          parameters: [{ name: "courseId", in: "query", schema: { type: "string" } }],
          responses: {
            200: {
              description: "Enrollments list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Enrollment" } } },
              },
            },
          },
        },
        post: {
          tags: ["Enrollments"],
          summary: "Create enrollment",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: { courseId: "64f9f1f9f1f9f1f9f1f9f1f9" },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Enrollment" } } } },
          },
        },
      },
      "/enrollments/{id}": {
        get: {
          tags: ["Enrollments"],
          summary: "Get enrollment",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Enrollment", content: { "application/json": { schema: { $ref: "#/components/schemas/Enrollment" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Enrollments"],
          summary: "Update enrollment (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { status: "completed" } } } },
          responses: { 200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Enrollment" } } } } },
        },
        delete: {
          tags: ["Enrollments"],
          summary: "Delete enrollment",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
      "/assignments": {
        get: {
          tags: ["Assignments"],
          summary: "List assignments",
          parameters: [
            { name: "courseId", in: "query", schema: { type: "string" } },
            { name: "lessonId", in: "query", schema: { type: "string" } },
          ],
          responses: {
            200: {
              description: "Assignments list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Assignment" } } },
              },
            },
          },
        },
        post: {
          tags: ["Assignments"],
          summary: "Create assignment (staff/admin)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  courseId: "64f9f1f9f1f9f1f9f1f9f1f9",
                  title: "REST APIs",
                  description: "Build CRUD endpoints",
                  dueDate: "2026-03-01",
                  maxScore: 100,
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Assignment" } } } },
          },
        },
      },
      "/assignments/{id}": {
        get: {
          tags: ["Assignments"],
          summary: "Get assignment",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Assignment", content: { "application/json": { schema: { $ref: "#/components/schemas/Assignment" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Assignments"],
          summary: "Update assignment (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { title: "Updated Assignment" } } } },
          responses: { 200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Assignment" } } } } },
        },
        delete: {
          tags: ["Assignments"],
          summary: "Delete assignment (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
      "/submissions": {
        get: {
          tags: ["Submissions"],
          summary: "List submissions",
          parameters: [
            { name: "assignmentId", in: "query", schema: { type: "string" } },
            { name: "studentId", in: "query", schema: { type: "string" } },
          ],
          responses: {
            200: {
              description: "Submissions list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Submission" } } },
              },
            },
          },
        },
        post: {
          tags: ["Submissions"],
          summary: "Create submission",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  assignmentId: "64f9f1f9f1f9f1f9f1f9f1f9",
                  content: "My submission text",
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Submission" } } } },
          },
        },
      },
      "/submissions/{id}": {
        get: {
          tags: ["Submissions"],
          summary: "Get submission",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Submission", content: { "application/json": { schema: { $ref: "#/components/schemas/Submission" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Submissions"],
          summary: "Update submission",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { content: "Updated submission" } } } },
          responses: { 200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Submission" } } } } },
        },
        delete: {
          tags: ["Submissions"],
          summary: "Delete submission",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
      "/grades": {
        get: {
          tags: ["Grades"],
          summary: "List grades",
          parameters: [{ name: "submissionId", in: "query", schema: { type: "string" } }],
          responses: {
            200: {
              description: "Grades list",
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Grade" } } },
              },
            },
          },
        },
        post: {
          tags: ["Grades"],
          summary: "Create grade (staff/admin)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                example: {
                  submissionId: "64f9f1f9f1f9f1f9f1f9f1f9",
                  score: 95,
                  feedback: "Great job!",
                },
              },
            },
          },
          responses: {
            201: { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Grade" } } } },
          },
        },
      },
      "/grades/{id}": {
        get: {
          tags: ["Grades"],
          summary: "Get grade",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Grade", content: { "application/json": { schema: { $ref: "#/components/schemas/Grade" } } } },
            404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
        put: {
          tags: ["Grades"],
          summary: "Update grade (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { content: { "application/json": { example: { score: 90, feedback: "Updated feedback" } } } },
          responses: { 200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Grade" } } } } },
        },
        delete: {
          tags: ["Grades"],
          summary: "Delete grade (staff/admin)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 204: { description: "Deleted" } },
        },
      },
    },
  },
  apis: [],
});

module.exports = { swaggerSpec };
