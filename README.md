# DearDiary

DearDiary is a diary web app that I made using the MERN stack. I wanted a simple place to write about my day, save my thoughts and keep track of my mood.

You can find your old entries using search, filters and sorting.

## What you can do

- Add a new entry with a title, description and mood
- See all your saved entries
- Edit an entry
- Delete an entry
- Search entries by title
- Filter entries by mood
- Filter entries by Today, This Week or This Month
- Sort entries from newest to oldest or oldest to newest
- See when entries are created and updated (saved automatically)

## Tools I used

- **Frontend:** React.js, JavaScript, HTML, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Other:** VS Code, Code0, Postman, Git and GitHub

## Folders

The project has two main folders: `frontend` and `backend`.

### Backend

- `config/` – connects to MongoDB
- `controllers/` – code for the diary actions
- `models/` – what a diary entry looks like (Mongoose schema)
- `routes/` – API routes
- `server.js` – server setup
- `index.js` – starting file of the backend

### Frontend

- `components/` – parts used again, like Navbar and Footer
- `layouts/` – main layout of the app
- `pages/` – Home, My Entries and New Entry pages
- `services/` – talks to the backend
- `App.jsx` – main React component
- `main.jsx` – starting file of the React app

## How to run it

You need Node.js, npm, Git and MongoDB.

Before you start, make sure MongoDB is running and the connection settings are added in the backend.

### 1. Clone the project

```bash
git clone https://github.com/paidi-poojitha/diary.git
cd diary
```

### 2. Start the backend

```bash
npm --prefix backend install
npm --prefix backend start
```

The backend runs on port `5000`.

### 3. Start the frontend

Open a new terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Then open the link shown in the terminal.

## API endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/diaries` | Get all entries |
| GET | `/api/diaries/:id` | Get one entry |
| POST | `/api/diaries` | Add a new entry |
| PUT | `/api/diaries/:id` | Update an entry |
| DELETE | `/api/diaries/:id` | Delete an entry |

## Testing

I checked that the frontend, backend and database work together. I tested:

- Adding, viewing, editing and deleting entries
- Saving of entries in MongoDB
- Search, mood filter, date filter and sorting
- Empty or wrong inputs
- Wrong entry IDs and bad requests, and the error messages for them
- The frontend production build

## How I used Code0

I used the Code0 extension in VS Code to understand the project, write code and fix errors.

| Work | How Code0 helped | How I checked it | Result |
|---|---|---|---|
| Planning | Explained how to arrange frontend and backend | Checked how the files connect | Two separate folders |
| Backend | Helped with Express server, Mongoose schema and APIs | Tested the APIs in Postman | Add, view, update and delete work |
| Frontend | Helped with React components and Axios | Tested in the browser | Frontend connected to backend |
| Debugging | Helped fix API, input and error issues | Sent wrong inputs in Postman | Better error handling |
| Testing | Suggested more test cases | Tested the main features and build | App became more reliable |

I did not just copy the code. I checked and tested it so I could understand how the app works.

## What is missing now

- No sign up or login
- Everyone sees the same diary entries
- Only text and mood can be added
- Not online yet

## What I want to add

- Sign up and login using JWT
- Private entries for each user
- Images in entries
- Calendar view
- Mood reports
- Put the app online

## Author

**Poojitha Paidi**

GitHub: https://github.com/paidi-poojitha
