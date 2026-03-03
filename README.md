# SMART-PARKING-SYSTEM

A next-generation smart parking solution with Node.js backend and modern frontend.

## Features
- User registration and login
- Admin dashboard for monitoring and management
- Real-time parking slot status
- RFID-based user management
- Responsive frontend (HTML/CSS/JS)
- RESTful API (Express.js)
- MongoDB integration

## Project Structure
```
SMART-PARKING-SYSTEM/
├── FASTPARK&RELAX/
│   ├── admin-users.html
│   ├── admin.html
│   ├── index.html
│   ├── login-admin.html
│   ├── login-user.html
│   ├── register-user.html
│   ├── script.js
│   ├── server.js
│   ├── styles.css
│   ├── user.html
│   └── models/
│       └── User.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB (local or cloud)

### Installation
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd SMART-PARKING-SYSTEM/FASTPARK&RELAX
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Configure environment variables:
   - Create a `.env` file in `FASTPARK&RELAX` with:
     ```env
     MONGO_URI=mongodb://localhost:27017/fastpark
     PORT=5000
     ```
4. Start the server:
   ```sh
   node server.js
   ```
5. Open your browser and visit:
   - [http://localhost:5000/](http://localhost:5000/)

## API Endpoints
- `POST /api/register` — Register a new user
- `POST /api/login` — User login
- `GET /api/admin/users` — List all users (admin)

## Usage
- Register as a user and log in to access your dashboard.
- Admins can log in and view/manage all users and parking slots.

## License
MIT
