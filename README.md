# ToDo Backend

## Overview

It is a backend system for the ToDo application which manages tasks (add, delete, update) for each user. It is built using REST APIs and this follows clean code and linting standards.

## Tech Stack

**Language:** TypeScript

**Framework:** Fastify

**APIs:** REST

**Database:** PostgreSQL with TypeORM

**Cloud & Deployment:**  
AWS EC2 to host and deploy the backend application.  
AWS SNS for sending notifications.  

**Notifications & Real-Time:**  
Firebase Cloud Messaging (FCM) for sending real-time push notifications to web or mobile clients.

**Code Quality:**  
ESLint to maintain consistent coding standards.  
Prettier to automatically format the code.  
Husky to run lint, format checks and also to build the code before commits.

**Version Control:** Git(with Github)

## Coding standards

### ESLint rules

1. Strings must have double quotes.
2. Always use semicolon at the end of a statement.
3. Using 4 space indentation.
4. Warn on unused variables.
<!-- 5. Warn on any type. -->
6. Always import types properly.
7. Using === for comparison and always use curly braces {} for every blocks.
8. Integrate Prettier to avoid formatting conflicts.

### Prettier rules

1. Using double quotes for all strings.
2. Always add a semicolon at the end of each statement.
3. Using 4-space indentation.
4. Add trailing commas for multi-line objects, arrays, and function parameters.
5. Wrap lines at a maximum of 100 characters.
6. Always include parentheses in arrow functions.
7. Using automatic end-of-line handling to avoid conflicts across OS.
8. Add spaces inside object literals for readability, e.g., { key: value }.
9. Format arrays, function calls, JSON, and Markdown files consistently.

### Naming Conventions

1. Using camelCase for variables, functions, interface properties and for file names.
2. Using PascalCase for interface names, object names and types.
3. Using UPPER_CASE for object properties and environment variables.

## API End points

**Response Format:**
```json
{
    "status" : "success/failure",
    "message" : "......",
    "data" : {

    }
}
```

### End Points

1. POST /signup

2. POST /login

3. GET /user - to get user details

4. PATCH /user - to update user details

5. DELETE /user - to delete user details

6. POST /task   - for adding a task

7. POST /task/:id/subtask   - for adding a sub task

8. GET /tasks   - getting all tasks

9. GET /tasks?status=pending    - getting tasks by status using query params

10. GET /task/:id    - getting task by id

11. GET /task/:id/subtasks   - getting sub tasks for an id

12. GET /task/:id/subtasks?status=progress   - getting subtasks by status 

13. PATCH /task/:id  - updating specific fields of a specific task

14. DELETE /task/:id   - deleting specific task

15. POST /task/:id/attachment   - add attachment
    
16. GET /task/:id/attachment    - get attachments

17. DELETE /attachments - to delete all attachments by passing selected attachments id and key via body.

18. GET /notifications      - get all notifications of the logged in user

19. DELETE /notification/:id        - delete a notification