# Post Create Mini App

A full-stack mini social app for creating image posts and viewing them in a feed. The React frontend uploads an image and caption to an Express API, MongoDB stores the post metadata, and ImageKit hosts the uploaded image.

## Features

- Create a post with an image and caption
- Upload images to ImageKit
- Store post metadata in MongoDB
- View all posts in a feed
- CORS-enabled Express API

## Tech Stack

### Frontend

- React 19
- React Router
- Vite
- Axios

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- Multer
- ImageKit
- dotenv

## Project Structure

```text
post-create-mini-App/
├── backend/
│   ├── server.js
│   └── src/
│       ├── app.js
│       ├── db/
│       │   └── db.js
│       ├── models/
│       │   └── post.model.js
│       └── services/
│           └── storage.service.js
└── frontend/
    └── src/
        ├── App.jsx
        ├── pages/
        │   ├── CreatePost.jsx
        │   └── Feed.jsx
        └── assets/
```

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database
- An ImageKit account and private key

## Environment Variables

Create `backend/.env` and add:

```env
MONGODB_URI=mongodb://localhost:27017/post-create-mini-app
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Never commit the real `.env` file. It is already excluded by the project `.gitignore`.

## Installation

Clone the repository and install dependencies for both applications:

```bash
cd backend
npm install
```

```bash
cd ../frontend
npm install
```

## Running the App

Start the backend from the `backend` directory:

```bash
npm start
```

The API runs at `http://localhost:3000`.

In a second terminal, start the frontend from the `frontend` directory:

```bash
npm run dev
```

Open the Vite URL shown in the terminal, then visit:

- `/create-post` to create a post
- `/feed` to view posts

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/create-post` | Upload an image and create a post |
| `GET` | `/posts` | Fetch all posts |

### Create Post

Send a `multipart/form-data` request with:

- `image`: image file
- `caption`: post caption

Example using cURL:

```bash
curl -X POST http://localhost:3000/create-post \
  -F "image=@./image.jpg" \
  -F "caption=My first post"
```

## Build for Production

Create a production build of the frontend:

```bash
cd frontend
npm run build
```

The generated files are placed in `frontend/dist`.
