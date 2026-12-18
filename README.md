# Bookstore Backend API

A RESTful backend for managing a bookstore, built with **TypeScript, Node.js, Express, and MongoDB**. The API provides book and author management, user authentication, and role-protected user operations.

## Features

- **Books:** Create, read, update, and delete books.
- **Authors:** Create, read, update, and delete author records.
- **Authentication:** Register and log in with JWT-based authentication.
- **Authorization:** Protect routes and restrict selected user-management operations to administrators.
- **Validation:** Validate request data with Joi.
- **Database:** Store data in MongoDB using Mongoose models and relationships.
- **API reference:** Interactive Swagger UI is available at `/v1/api-docs`.

## Tech stack

| Area | Technologies |
| --- | --- |
| Runtime | Node.js |
| Language | TypeScript |
| HTTP server | Express 4 |
| Database / ODM | MongoDB, Mongoose |
| Authentication | JSON Web Token, bcrypt |
| Validation | Joi |
| API documentation | Swagger / OpenAPI |

## Getting started

### Prerequisites

- Node.js and npm
- A MongoDB instance (local or hosted)

### Installation

```bash
git clone https://github.com/Sief-Ali/bookstore-backend.git
cd bookstore-backend
npm install
```

Configure the environment variables required by the application in a local `.env` file, then start the development server:

```bash
npm run dev
```

Build the TypeScript project and run the compiled application:

```bash
npm run build
npm start
```

The API's root route is `GET /`. The interactive API reference is served at `/v1/api-docs` on the running server.

## API overview

| Resource | Main operations | Access |
| --- | --- | --- |
| Authentication | Register, log in | Public, with the global API-key requirement |
| Books | List, get, create, update, delete | JWT required for protected operations |
| Authors | List, get, create, update, delete | JWT required for protected operations |
| Users | Get user, list users, update, delete | JWT required; selected operations are admin-only |

List endpoints support pagination with `page` and `limit` query parameters.

### Authentication flow

1. Send the required API key in the `x-api-key` request header.
2. Register or log in to receive a JWT.
3. For authenticated requests, send the token using the `token` cookie or the `x-auth-token` header.
4. Administrator-only endpoints additionally check the authenticated user's role.

## Project documentation

The separate documentation repository contains the maintained OpenAPI reference and usage guide:

[Bookstore API Documentation](https://github.com/Sief-Ali/books-api-docs)

## Security notes

- Public registration should never be allowed to assign administrative privileges. The server must force `isAdmin` to `false` for public sign-ups and reserve administrator creation for a trusted process.
- Review access to individual user records and enforce ownership checks wherever user data should remain private.
- Configure CORS with an explicit trusted-origin allowlist before deploying the API publicly.
- Keep API keys, JWT secrets, and database credentials in environment variables; never commit real secrets.

## License

This project is currently marked with the ISC license in `package.json`.
