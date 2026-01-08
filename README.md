📊 React Dashboard with Cloudinary Upload

This project is a dynamic dashboard application built using React, Tailwind CSS, Node.js, and Cloudinary.
It allows real-time editing of Header, Navbar, and Footer content through a dashboard interface without page refresh.

This project was developed as part of an internship evaluation task.

🚀 Features

Editable Header with title and Cloudinary image upload

Dynamic Navbar with 3 editable navigation links

Editable Footer with contact details

Dashboard UI to manage all components

Cloudinary integration for image uploads

Global state management using React Context

Optional backend persistence using Node.js & Express

Clean UI built with Tailwind CSS

🛠️ Tech Stack
Frontend

React (Vite)

Tailwind CSS

Axios

React Hooks

Context API

Backend

Node.js

Express.js

Cloudinary

dotenv

CORS

📁 Project Structure
project-root/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── tailwind.config.js
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── config/
│   ├── server.js
│   └── .env
│
└── README.md

⚙️ Prerequisites

Make sure you have the following installed:

Node.js (v18 or above)

npm or yarn

Cloudinary account

🔐 Environment Variables

Create a .env file inside the backend folder:

PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


⚠️ Do not expose Cloudinary secrets in the frontend.

▶️ How to Run the Project
1️⃣ Clone the Repository
git clone https://github.com/your-username/react-dashboard-cloudinary.git
cd react-dashboard-cloudinary

2️⃣ Run Backend Server
cd backend
npm install
npm start


Backend will run on:

http://localhost:5000

3️⃣ Run Frontend Application

Open a new terminal:

cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173

🖼️ Cloudinary Setup (Required)

Create a Cloudinary account

Go to Settings → Upload

Create an Unsigned Upload Preset

Use the preset name in the frontend upload logic

Uploaded image URL will be dynamically displayed in the Header

📌 API Endpoints
Method	Endpoint	Description
GET	/api/components	Fetch component data
POST	/api/components	Save/update component data
🎯 Dashboard Usage

Edit Header title and upload image

Update Navbar link labels and URLs

Modify Footer contact information

Changes update instantly without page reload

✨ Bonus Features

Image preview before upload

Global state using Context API

Clean and responsive UI

Error handling for API requests

👨‍💻 Author

Arshad Nazmy
Undergraduate – Full Stack Developer
Interested in UI/UX and MERN Stack Development

📄 License

This project is created for educational and internship evaluation purposes.

If you want, I can also:

✅ Shorten this README (some companies prefer concise)

✅ Add screenshots section

✅ Customize wording to match a specific company

✅ Review your repo before submission

Just tell me 💼🔥
