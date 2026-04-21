# Project Summary

## Overview
`36-localstorage` is a standalone Angular application for user-based task management.
Users can be selected from a list, view their assigned tasks, add new tasks, and mark tasks as complete.
Task data is persisted in the browser via `localStorage`.

## Tech Stack
- Angular 18 (standalone components, no NgModules)
- TypeScript 5.4
- Angular Forms (`FormsModule`) for template-driven task creation
- Angular built-in control flow (`@if`, `@for`) in templates

## What the App Does
- Displays a header and a list of demo users from `src/app/dummy-users.ts`.
- Lets the user select a person and view that person's tasks.
- Opens an "Add Task" modal form to create tasks for the selected user.
- Removes tasks via a "Complete" button.
- Saves all task changes to `localStorage` under the key `tasks`.

## High-Level Architecture
- Entry point: `src/main.ts` bootstraps `AppComponent`.
- Root composition: `src/app/app.component.ts`
  - Renders `HeaderComponent`, many `UserComponent` items, and `TasksComponent` for the selected user.
- Task domain:
  - `src/app/tasks/tasks.service.ts` holds task state and persistence logic.
  - `src/app/tasks/tasks.component.ts` renders user tasks and toggles `NewTaskComponent`.
  - `src/app/tasks/new-task/new-task.component.ts` captures new task input and submits to `TasksService`.
  - `src/app/tasks/task/task.component.ts` renders one task and triggers completion.

## Data Model
Defined in `src/app/tasks/task/task.model.ts`:
- `Task`: `{ id, userId, title, summary, dueDate }`
- `NewTaskData`: `{ title, summary, date }`

## Persistence Behavior
`TasksService`:
- Initializes with in-memory demo tasks.
- On service creation, loads `tasks` from `localStorage` if present.
- Persists after add/remove operations with `localStorage.setItem('tasks', ...)`.

## Scripts
From `package.json`:
- `npm start` -> `ng serve`
- `npm run build` -> production build
- `npm test` -> unit tests with Karma/Jasmine

## Project Structure Notes
- Source root: `src/`
- Assets: `src/assets/` (logos and user avatars)
- Global styles: `src/styles.css`
- Build output path: `dist/essentials` (configured in `angular.json`)

