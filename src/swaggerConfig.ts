import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const swaggerOptions: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Book API",
      version: "1.0.0",
      description: "Bookstore API. Requests require an x-api-key; protected endpoints also require a user JWT.",
    },
    servers: [
      {
        url: "https://redx-1.tailbfc908.ts.net/api",
        description: "Main server (API prefix)",
      },
      {
        url: "https://redx-1.tailbfc908.ts.net/v1",
        description: "Version 1 API",
      },
      {
        url: "https://redx-1.tailbfc908.ts.net",
        description: "Legacy unprefixed routes",
      },
      {
        url: "http://localhost:3000/api",
        description: "Local server (API prefix)",
      },
      {
        url: "http://localhost:3000/v1",
        description: "Local version 1 API",
      },
      {
        url: "http://localhost:3000",
        description: "Local legacy unprefixed routes",
      },
    ],
    tags: [
      {
        name: "Main",
        description: "Main route of the API",
      },
      {
        name: "Books",
        description: "API endpoints for managing books",
      },
      {
        name: "Auth",
        description: "Registration and login (API key required; user JWT not required)",
      },
      {
        name: "Users",
        description: "API endpoints for managing Users",
      },
      {
        name: "Authors",
        description: "API endpoints for managing authors",
      }
    ],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: "apiKey",
          in: "header",
          name: "x-api-key",
          description: "API key required for all API endpoints.",
        },
        UserTokenHeader: {
          type: "apiKey",
          in: "header",
          name: "x-auth-token",
          description: "JWT for protected endpoints. Use this or the auth cookie.",
        },
        UserTokenCookie: {
          type: "apiKey",
          in: "cookie",
          name: "token",
          description: "JWT auth cookie for protected endpoints. Use this or the x-auth-token header.",
        },
      },
      schemas: {
        Book: {
          type: "object",
          required: ["_id", "title", "author", "description", "price", "cover", "createdAt", "updatedAt", "__v"],
          properties: {
            _id: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c25ec40d1d6d4297e07bde" },
            title: { type: "string", example: "The Great Gatsby" },
            author: { $ref: "#/components/schemas/BookAuthor" },
            description: { type: "string", example: "Excepteur excepteur aliquip eu velit ad et." },
            price: { type: "number", example: 150 },
            cover: {
              type: "string",
              enum: ["soft cover", "hard cover"],
              example: "soft cover",
            },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
            __v: { type: "integer", example: 0 },
          },
        },
        BookAuthor: {
          type: "object",
          required: ["_id", "firstName", "lastName"],
          properties: {
            _id: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c25dbb996cc1fdc2c08bd3" },
            firstName: { type: "string", example: "F. Scott" },
            lastName: { type: "string", example: "Fitzgerald" },
          },
        },
        NewBook: {
          type: "object",
          required: ["title", "author", "description", "price", "cover"],
          properties: {
            title: { type: "string", minLength: 3, maxLength: 100, example: "The Great Gatsby" },
            author: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c25dbb996cc1fdc2c08bd3" },
            description: { type: "string", minLength: 10, maxLength: 500, example: "A novel set in the Jazz Age." },
            price: { type: "number", exclusiveMinimum: 0, example: 150 },
            cover: {
              type: "string",
              enum: ["soft cover", "hard cover"],
              example: "soft cover",
            },
          },
        },
        Author: {
          type: "object",
          required: ["_id", "firstName", "lastName", "nationality", "image", "createdAt", "updatedAt", "__v"],
          properties: {
            _id: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c25dbb996cc1fdc2c08bd3" },
            firstName: { type: "string", example: "Sief" },
            lastName: { type: "string", example: "Ali" },
            nationality: { type: "string", example: "Egyptian" },
            image: { type: "string", example: "default.png" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
            __v: { type: "integer", example: 0 },
          },
        },
        NewAuthor: {
          type: "object",
          required: ["firstName", "lastName", "nationality", "image"],
          properties: {
            firstName: { type: "string", minLength: 2, maxLength: 50, example: "Sief" },
            lastName: { type: "string", minLength: 2, maxLength: 50, example: "Ali" },
            nationality: { type: "string", minLength: 3, maxLength: 50, example: "Egyptian" },
            image: { type: "string", pattern: "^(https?:\\/\\/.*\\.(png|jpg|jpeg|gif|svg)|default\\.png)$", example: "default.png" },
          },
        },
        User: {
          type: "object",
          required: ["_id", "username", "email", "isAdmin", "createdAt", "updatedAt", "__v"],
          properties: {
            _id: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c8c3fad13227f77d6924f8" },
            username: { type: "string", example: "sief_x" },
            email: { type: "string", format: "email", pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", example: "somename@example.com" },
            isAdmin: { type: "boolean", example: false },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
            __v: { type: "integer", example: 0 },
          },
        },
        NewUser: {
          type: "object",
          required: ["username", "email", "password"],
          properties: {
            username: { type: "string", minLength: 3, maxLength: 30, pattern: "^[a-zA-Z0-9_-]+$", example: "sief_x" },
            email: { type: "string", format: "email", pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", example: "somename@example.com" },
            password: { type: "string", format: "password", minLength: 8, pattern: "^(?=.*[A-Za-z])(?=.*\\d).{8,}$", example: "password123" },
          },
        },
        AdminCreateUser: {
          allOf: [
            { $ref: "#/components/schemas/NewUser" },
            {
              type: "object",
              properties: {
                isAdmin: { type: "boolean", default: false, example: false },
              },
            },
          ],
        },
        UpdateAdminStatus: {
          type: "object",
          required: ["isAdmin"],
          additionalProperties: false,
          properties: {
            isAdmin: { type: "boolean", example: true },
          },
        },
        UserUpdate: {
          type: "object",
          required: ["username", "email"],
          properties: {
            username: { type: "string", minLength: 3, maxLength: 30, pattern: "^[a-zA-Z0-9_-]+$", example: "sief_x" },
            email: { type: "string", format: "email", example: "somename@example.com" },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "johndoe@example.com" },
            password: { type: "string", format: "password", example: "StrongPassword123!" },
          },
        },
        AuthResponse: {
          type: "object",
          required: ["success", "message", "token", "user"],
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Login successful" },
            token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsIn..." },
            user: {
              type: "object",
              properties: {
                _id: { type: "string", pattern: "^[0-9a-fA-F]{24}$", example: "67c25ec40d1d6d4297e07bde" },
                username: { type: "string", example: "johndoe" },
                email: { type: "string", example: "johndoe@example.com" },
                isAdmin: { type: "boolean", example: false },
                createdAt: { type: "string", format: "date-time" },
                updatedAt: { type: "string", format: "date-time" },
                __v: { type: "integer", example: 0 },
              },
            },
          },
        },
        UserResponse: {
          type: "object",
          required: ["success", "data"],
          properties: {
            success: { type: "boolean", example: true },
            data: { $ref: "#/components/schemas/User" },
          },
        },
        UsersResponse: {
          type: "object",
          required: ["success", "data"],
          properties: {
            success: { type: "boolean", example: true },
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/User" },
            },
          },
        },
        UserUpdateResponse: {
          type: "object",
          required: ["success", "message", "data"],
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Profile updated successfully" },
            data: { $ref: "#/components/schemas/User" },
          },
        },
        MessageResponse: {
          type: "object",
          required: ["message"],
          properties: {
            message: { type: "string", example: "Deleted successfully" },
          },
        },
        UserDeleteResponse: {
          type: "object",
          required: ["success", "message"],
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "User deleted successfully" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Request failed" },
          },
        },
      },
    },
    security: [{ ApiKeyAuth: [] }],
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

export function setupSwagger(app: Express) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
  app.use("/api/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
  app.use("/v1/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
  console.log("Swagger Docs available at /api-docs, /api/api-docs, and /v1/api-docs");
}
