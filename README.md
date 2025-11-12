![Coverage](https://img.shields.io/badge/coverage-96.77%25-brightgreen)

# Todo API

GeekGarden test number 2

## Installation

```bash
# Install dependencies
pnpm install
```

## Running the Application

### Development Mode
```bash
# Start server with auto-reload (using Bun)
pnpm dev

# Or manually with ts-node
ts-node index.ts
```

The server will start on `http://localhost:3000` (or the port specified in `PORT` environment variable).

### Custom Port
```bash
PORT=8080 ts-node index.ts
```

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. Get All Todos
```http
GET /todos
```

**Query Parameters:**
- `status` (optional): Filter by status (`pending` or `done`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Buy groceries",
      "status": "pending"
    }
  ],
  "message": "Successfully retrieved todos"
}
```

**Example:**
```bash
# Get all todos
curl http://localhost:3000/todos

# Get only pending todos
curl http://localhost:3000/todos?status=pending

# Get only completed todos
curl http://localhost:3000/todos?status=done
```

---

#### 2. Get Todo by ID
```http
GET /todos/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "status": "pending"
  },
  "message": "Successfully retrieved todo"
}
```

**Example:**
```bash
curl http://localhost:3000/todos/1
```

---

#### 3. Create Todo
```http
POST /todos
```

**Request Body:**
```json
{
  "title": "Buy groceries",
  "status": "pending"
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Buy groceries",
      "status": "pending"
    }
  ],
  "message": "Successfully create todo"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","status":"pending"}'
```

---

#### 4. Update Todo
```http
PATCH /todos/:id
```

**Request Body (partial update):**
```json
{
  "title": "Buy groceries and cook",
  "status": "done"
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Buy groceries and cook",
      "status": "done"
    }
  ],
  "message": "Successfully update todo with id 1"
}
```

**Example:**
```bash
curl -X PATCH http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

---

#### 5. Delete Todo
```http
DELETE /todos/:id
```

**Response:**
```json
{
  "success": true,
  "data": [],
  "message": "Successfully delete todo with id 1"
}
```

**Example:**
```bash
curl -X DELETE http://localhost:3000/todos/1
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "data": [],
  "message": "Invalid status value. Must be either \"pending\" or \"done\""
}
```

### 404 Not Found
```json
{
  "success": false,
  "data": [],
  "message": "Todo not found"
}
```

### 500 Internal Server Error
```json
{
  "status": "error",
  "message": "Something went wrong!",
  "data": []
}
```

---

## Testing

### Run Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage report
pnpm test:coverage
```

### Test Coverage

Current coverage: **96.77%**

```
----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------|---------|----------|---------|---------|-------------------
All files |      95 |    87.23 |     100 |   96.77 |                   
 index.ts |      95 |    87.23 |     100 |   96.77 | 113-114               
----------|---------|----------|---------|---------|-------------------
```

### Test Suites

- **27 tests** covering all endpoints
- **100% function coverage**
- **96.77% line coverage**

#### Test Coverage Breakdown:

1. **GET /todos** (5 tests)
   - Empty list
   - List all todos
   - Filter by pending status
   - Filter by done status
   - Invalid status validation

2. **GET /todos/:id** (2 tests)
   - Get specific todo
   - 404 when not found

3. **POST /todos** (6 tests)
   - Create with pending status
   - Create with done status
   - Auto-increment IDs
   - Missing title validation
   - Missing status validation
   - Invalid status validation

4. **PATCH /todos/:id** (6 tests)
   - Update title
   - Update status
   - Update both fields
   - 404 when not found
   - Invalid status validation
   - Empty body handling

5. **DELETE /todos/:id** (3 tests)
   - Delete todo
   - 404 when not found
   - Delete from multiple todos

6. **404 Route** (2 tests)
   - Unknown GET routes
   - Unknown POST routes

7. **Global Error Handler** (2 tests)
   - Custom status codes
   - Default 500 errors

---

## Todo Type

```typescript
type Todo = {
  id: number;
  title: string;
  status: "pending" | "done";
};
```

---

## Project Structure

```
test-2/
├── index.ts           # Main application file
├── index.test.ts      # Test suite
├── jest.config.js     # Jest configuration
├── tsconfig.json      # TypeScript configuration
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

---

## Technologies Used

- **Express.js 5.1.0** - Web framework
- **TypeScript** - Type safety
- **Jest 30.2.0** - Testing framework
- **Supertest 7.1.4** - HTTP assertions
- **ts-jest** - TypeScript support for Jest
- **ts-node** - TypeScript execution

---

This runs the server with auto-reload using Bun.

### Type Checking
The project uses TypeScript with strict mode enabled. All types are checked at compile time.

---

## License

MIT
