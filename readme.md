# TypeScript API with Swagger Documentation

A modern REST API built with TypeScript, Express, and Swagger/OpenAPI documentation.

## Features

- ✅ **TypeScript** - Type-safe development
- ✅ **Express 5** - Fast, minimalist web framework
- ✅ **Swagger/OpenAPI** - Interactive API documentation
- ✅ **Security** - Helmet.js for security headers
- ✅ **CORS** - Cross-Origin Resource Sharing enabled
- ✅ **Testing** - Vitest for unit and integration tests
- ✅ **Hot Reload** - Development mode with auto-restart

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Running Tests
```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui
```

## API Endpoints

### Users
- **GET** `/api/users` - Fetch and process user data from external API

### Posts
- **GET** `/api/posts` - Fetch posts from external API (limited to 10)

## API Documentation

Once the server is running, access the interactive Swagger documentation at:

**http://localhost:3000/api-docs**

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Interactive testing interface
- Example payloads

## Project Structure

```
my-api/
├── src/
│   ├── server.ts          # Main application entry point
│   └── utils.test.ts      # Utility tests
├── tests/
│   └── integration.test.ts # Integration tests
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express 5
- **Documentation**: Swagger (swagger-jsdoc, swagger-ui-express)
- **Security**: Helmet.js
- **Testing**: Vitest, Supertest
- **Build Tool**: Vite
- **Dev Tools**: tsx (TypeScript execution)

## Environment Variables

```bash
PORT=3000  # Server port (default: 3000)
```

## Development

The API fetches data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a free fake API for testing and prototyping.

## License

ISC

## Author

Naveen Venkataiah