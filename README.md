# Todo Application Project

A responsive Todo application built with React 19, React Router, TanStack Query, and Tailwind CSS.
It demonstrates API integration, nested routes, error handling, CRUD operations, authentication, pagination, search/filtering, and accessibility-focused UI patterns.

## Features

### Core Features

- Todo list fetched from API
- Client-side pagination (10 items per page)
- Search by title
- Completion status filters (all, completed, incomplete)
- Nested route todo details view (`/todos/:id`)
- Loading and error states for API requests
- Error Boundary with dedicated test route (`/error-test`)
- Custom 404 page for unknown routes
- Light theme with blue primary color
- Responsive layout for mobile and desktop

### Bonus Features Implemented

- Create todo
- Edit todo
- Delete todo with confirmation prompt
- Signup and login flows with validation
- Protected routes for authenticated users
- User profile page

## Technology Choices and Reasoning

- **React 19 (functional components + hooks):** modern component architecture and state handling.
- **React Router:** clean route nesting for list/details and robust 404 handling.
- **TanStack Query:** query caching, request status management, and mutation workflows.
- **Axios:** concise API client configuration and centralized error handling.
- **React Hook Form:** performant and accessible form state management.
- **Tailwind CSS:** consistent styling system and mobile-first responsive design.
- **Lucide React:** lightweight and clear iconography.

## API

- Base URL: `https://api.oluwasetemi.dev`
- Endpoints used:
	- `GET /todos`
	- `GET /todos/{id}`
	- `POST /todos`
	- `PUT /todos/{id}`
	- `DELETE /todos/{id}`
	- `POST /auth/register`
	- `POST /auth/login`
	- `GET /auth/me`
	- `POST /auth/logout`

## Setup Instructions

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Open the shown local URL (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## Accessibility Notes

- Semantic landmarks (`header`, `nav`, `main`, `section`)
- Keyboard-accessible controls and focusable elements
- Skip link to main content
- ARIA labels and live regions where relevant
- High-contrast light UI palette for readability

## SEO Notes

- Per-page title updates
- Dynamic meta description updates

## Screenshots / GIFs

Add screenshots or GIFs in this section before submission:

- Todo list page
- Todo details page
- Create/Edit/Delete flows
- Error boundary route
- 404 page

## Deployment

Deploy to Netlify, Vercel, or PipeOps.

Recommended flow:

1. Push to GitHub repository.
2. Import repository in deployment platform.
3. Build command: `npm run build`
4. Output directory: `dist`

After deployment, verify that all routes and API interactions work in production.

## Known Issues

- API payload shapes can vary; UI includes normalization logic for common field names.
- WebSocket notifications and offline mode are not included in this baseline version.

## Future Improvements

- Add WebSocket task notifications
- Add offline caching strategy and sync
- Add component and integration tests
