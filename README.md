# Assignment 1 — Tasks API

## Student Information

- Name: Kenes Nurziya
- Group: SE-2536
- Last digit of Student ID: 0
- Variant: 0 — Tasks

## Project Description

This project is a REST API for managing tasks, built with pure Node.js without external frameworks or runtime dependencies.

The API supports creating, reading, updating, deleting and filtering tasks. Data is stored in a JSON file.

## Technologies

- Node.js
- HTTP module
- fs/promises
- JSON
- Git
- Postman

## Installation and Running

Install:

`npm install`

Start the server:

`npm start`

Start in development mode:

`npm run dev`

The server runs at http://localhost:3000 by default.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Replace a task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Curl Examples

Replace TASK_ID with an existing task ID.

**API information**

`curl http://localhost:3000/`

**Get all tasks**

`curl http://localhost:3000/api/tasks`

**Get one task**

`curl http://localhost:3000/api/tasks/TASK_ID`

**Create a task**

`curl -X POST http://localhost:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":"Learn Node.js","status":"todo"}'`

**Replace a task**

`curl -X PUT http://localhost:3000/api/tasks/TASK_ID -H 'Content-Type: application/json' -d '{"title":"Updated task","status":"in-progress"}'`

**Update a task**

`curl -X PATCH http://localhost:3000/api/tasks/TASK_ID -H 'Content-Type: application/json' -d '{"status":"done"}'`

**Delete a task**

`curl -X DELETE http://localhost:3000/api/tasks/TASK_ID`

**Filter tasks**

`curl 'http://localhost:3000/api/tasks?status=done'`

## Task Fields

- title: required string, 1–100 characters
- description: optional string
- status: required, todo, in-progress or done
- dueDate: optional date, YYYY-MM-DD
- id: automatically generated UUID
- createdAt: automatically generated creation date
- updatedAt: automatically generated modification date

## Data Storage

Tasks are stored in data/tasks.json using asynchronous file operations.

## Testing

The Postman collection is located in the postman folder.

## AI Usage Statement

ChatGPT was used to explain the assignment requirements, provide step-by-step implementation guidance and code examples, and assist with project testing and documentation.