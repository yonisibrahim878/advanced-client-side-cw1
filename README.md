# Task Manager

## Project Overview

This is a Task Manager application developed using React and TypeScript for my Advanced Client-Side Development coursework. The application allows users to organise and manage their daily tasks.

## Features

- User login and logout
- Simulated authentication
- Protected routes
- Add, edit and delete tasks
- Mark tasks as completed
- Search and filter tasks
- Category and priority selection
- Task completion counters
- Form validation
- Local storage 
- Responsive layout
- Keyboard accessibility

## Technologies Used

- React
- TypeScript
- Vite
- Zustand
- React Router
- CSS
- Vitest

## Installation

Install the project dependencies:

npm install

## Running the Application

Start the development server:

npm run dev

## Login Details

- Username: student
- Password: password123


## Testing

Run the automated tests:

npm test

It covers the task store and authentication store.

## Building the Application

npm run build

## Live Application

https://yonisibrahim878.github.io/advanced-client-side-cw1/

## GitHub Repository

https://github.com/yonisibrahim878/advanced-client-side-cw1/

## JSON Data Structure

The application retrieves task data from public/data/tasks.json
using the fetch() function.

Each task contains the following properties:

- id: Unique task identifier.
- title: Name of the task.
- category: Category of the task.
- priority: Priority level.
- completed: Completion status.

Task changes are stored using Zustand and local storage.

## Reflection
This coursework consisted of building a personal Task Manager application and getting a better understanding of React and TypeScript. The idea was to design an app that was easy and useful to handle the day to day duties of the users.

When we first started the project I had a hard time seeing how all the pieces fit together. As the project proceeded, I became more comfortable with components, props and state management. Learning reusable components taught me how an application can be broken down into smaller portions instead of everything in one file.

I also got to know Zustand and how global state can be utilised to handle tasks and authentication. Local storage was helpful since it kept the task information accessible while reloading the program.

One of the problems I had was deploying the project using GitHub Pages. I had to figure out the difference between running the program locally and accessing the deployed version. I also learned more about Git commands and how commits are used to track changes when developing.

Testing was also a big aspect of the project. I used Vitest to test the task store and the auth store. This helped me to understand the objective of automated testing and how it may assist find faults inside an application.

If I was to continue developing this program I would enhance the visual design, add task due dates, and add a more secure login mechanism utilising a real backend.

This coursework allowed me to advance my understanding of client side programming and get more expertise in designing, testing and deploying a React application. I still have certain areas I need to work on but finishing this project has given me greater familiarity with the development process.

## Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Login Page

![Login Page](screenshots/login.png)

### Tasks Page

![Task Management](screenshots/tasks.png)