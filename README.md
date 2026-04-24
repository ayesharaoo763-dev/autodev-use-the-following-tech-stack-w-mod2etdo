# Todo App

This is a full-stack todo app built with React, Node.js, and MongoDB.

## Features

* User authentication (signup/login)
* Add, edit, delete tasks
* Mark tasks as completed
* Task priority (low, medium, high)
* Due dates and reminders
* Responsive UI (mobile + desktop)

## Setup

1. Clone the repository: `git clone https://github.com/your-username/todo-app.git`
2. Install dependencies: `npm install` (in both frontend and backend folders)
3. Start the server: `node server.js` (in the backend folder)
4. Start the frontend: `npm run dev` (in the frontend folder)
5. Open the app in your browser: `http://localhost:3000`

## API Endpoints

* `POST /api/register`: Register a new user
* `POST /api/login`: Login an existing user
* `GET /api/tasks`: Get all tasks
* `POST /api/tasks`: Create a new task
* `DELETE /api/tasks/:id`: Delete a task
* `PATCH /api/tasks/:id`: Update a task

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License.