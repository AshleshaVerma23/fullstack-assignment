# Flipr Full Stack Assignment

This project is a full-stack web application developed as part of the **Flipr Placement Drive (2026 Batch)**.  
It includes a dynamic landing page and an admin panel to manage projects and clients.

---

## 🚀 Tech Stack

### Frontend
- React.js (Vite)
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- dotenv
- CORS

---

## 📂 Project Structure

fullstack-app/
├── backend/
│ ├── models/
│ ├── server.js
│ ├── .env
│ └── package.json
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── index.html
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ✨ Features

### Landing Page
- Hero section with call-to-action
- Statistics section
- Why Choose Us section
- About Us section
- **Our Projects**
  - Dynamic data fetched from backend
  - Displays project image, name, description
  - Dummy “Read More” button
- **Happy Clients**
  - Dynamic client data from backend
  - Displays client image, description, name, and designation
- Contact form (stored in database)
- Newsletter subscription

---

### Admin Panel
- Add projects
- Add clients
- Delete projects
- Delete clients
- All changes reflect instantly on the landing page

---

## 🔗 Backend APIs

- `GET /projects`
- `POST /projects`
- `DELETE /projects/:id`
- `GET /clients`
- `POST /clients`
- `DELETE /clients/:id`
- `POST /contacts`
- `POST /subscribers`

---

## 🌍 Deployment

- **Frontend:** Netlify  
  https://startling-meerkat-4391e8.netlify.app

- **Backend:** Render  
  https://flipr-backend-c23r.onrender.com

The frontend communicates with the backend using REST APIs hosted on Render.

---

## ▶️ Running Locally

### Backend
```bash
cd backend
npm install
node server.js
Frontend
bash
Copy code
cd frontend
npm install
npm run dev
📝 Notes
All project and client data is managed dynamically via the admin panel.

Static data is not used for projects or clients.

This project follows real-world full-stack development practices.

👤 Author
Ashlesha Verma