# 💼 JobCity – MERN Stack Job Portal

A full-stack, role-based Job Portal built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**. JobCity connects jobseekers with recruiters through a platform where users can discover job opportunities, apply with resumes, manage applications, and monitor recruitment activities.

🌐 **Live Demo:** https://hlozaid.github.io/JobCity/

🔗 **GitHub Repository:** https://github.com/hlozaid/JobCity

---

## 📌 Project Overview

JobCity is a recruitment management platform designed with three different user roles:

- **Jobseeker:** Search for jobs, apply for opportunities, manage profiles, and track applications.
- **Recruiter:** Create and manage job postings and review applications.
- **Admin:** Monitor platform activity and manage users, jobs, and applications.

The application uses JWT authentication, role-based authorization, Cloudinary file storage, and email-based password reset functionality.

## ✨ Key Features

### 👨‍💻 Jobseeker Features
- User registration and secure login.
- Browse and search available jobs.
- View detailed job descriptions.
- Apply for jobs with PDF resume uploads.
- Track application status (Pending, Accepted, Rejected).
- Manage personal profile and skills.
- Upload and update profile pictures.
- Save/bookmark jobs.
- Receive notifications.
- Create resumes using the Resume Builder.
- Change password and reset forgotten passwords.

### 🏢 Recruiter Features
- Recruiter registration and login.
- Recruiter dashboard.
- Create new job postings.
- Edit and delete job listings.
- Manage posted jobs.
- View applications received for jobs.
- Review applicant details and resumes.
- Update application status.
- Notify applicants about application updates.

### 🛡️ Admin Features
- Admin dashboard with platform statistics.
- View and manage registered users.
- Search and filter users.
- View and manage job listings.
- View and manage applications.
- Update application statuses.
- Delete users, jobs, and applications.

### 🔐 Security Features
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected frontend routes.
- Protected backend APIs.
- Helmet security headers.
- CORS configuration.
- API rate limiting.
- Request validation.
- Secure environment variable configuration.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| File Upload | Multer, Streamifier |
| Cloud Storage | Cloudinary |
| Email Service | Nodemailer, SMTP |
| Security | Helmet, CORS, Express Rate Limit |
| Validation | express-validator |
| Version Control | Git, GitHub |
| Frontend Deployment | GitHub Pages |
| Backend Deployment | Render |

---

## 🏗️ Project Architecture

```text
                  USER
                   |
                   v
           REACT FRONTEND
          (GitHub Pages)
                   |
                   | Axios HTTP Requests
                   | JWT Bearer Token
                   v
          NODE.JS + EXPRESS
               (Render)
                   |
          Authentication Middleware
                   |
           Role Authorization
                   |
              Controllers
                   |
              Mongoose ODM
                   |
                   v
             MongoDB Atlas

       External Integrations:
       - Cloudinary: File Storage
       - Nodemailer: Email Service
```

### Application Workflow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Authentication middleware verifies the JWT token.
4. Role middleware checks user permissions.
5. Controllers execute application logic.
6. Mongoose communicates with MongoDB Atlas.
7. Cloudinary stores uploaded files.
8. Nodemailer sends password reset emails.
9. The backend returns JSON responses to the frontend.

---

## 📂 Project Folder Structure

```text
JobCity/
│
├── .github/
│   └── workflows/
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   ├── applicationController.js
│   │   ├── adminController.js
│   │   └── resumeController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── uploadMiddleware.js
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   ├── Notification.js
│   │   └── Resume.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── resumeRoutes.js
│   │   └── notificationRoutes.js
│   │
│   ├── validators/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Models

JobCity uses MongoDB Atlas with Mongoose.

| Model | Description |
|---|---|
| User | Stores user accounts, roles, profile information and password reset details. |
| Job | Stores job title, company, description, salary, skills and recruiter reference. |
| Application | Stores applicant, job reference, resume URL and application status. |
| Notification | Stores user notifications and related information. |
| Resume | Stores Resume Builder information. |

### Main Relationships

- A recruiter can create multiple jobs.
- A job can receive multiple applications.
- A jobseeker can submit multiple applications.
- An application references both a User and a Job.
- Users can save multiple jobs.
- Notifications are associated with relevant users and activities.

---

## 🔑 Authentication and Authorization

JobCity uses JSON Web Tokens (JWT) for authentication.

### Authentication Process

1. User registers with account details.
2. Password is hashed using bcryptjs.
3. User logs in using email and password.
4. Backend verifies the credentials.
5. A JWT token is generated.
6. Frontend stores the token and uses it for protected API requests.
7. Backend middleware verifies the token before allowing access.

### User Roles

```javascript
const roles = [
  "jobseeker",
  "recruiter",
  "admin"
];
```

Role-based middleware restricts access to specific backend routes.

---

## 🔌 REST API Overview

All backend API routes use the `/api` prefix.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password/:token` | Reset password |
| GET | `/api/auth/profile` | Get profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/change-password` | Change password |

### Job APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all jobs |
| GET | `/api/jobs/:id` | Get job details |
| POST | `/api/jobs` | Create job (Recruiter) |
| PUT | `/api/jobs/:id` | Update job (Recruiter) |
| DELETE | `/api/jobs/:id` | Delete job (Recruiter) |

### Application APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications/apply` | Apply for job |
| GET | `/api/applications/my-applications` | Get my applications |
| GET | `/api/applications/job/:jobId` | Get job applications |
| PUT | `/api/applications/:applicationId/status` | Update application status |

### Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/users` | Get users |
| GET | `/api/admin/users/:id` | Get user details |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/jobs` | Get jobs |
| GET | `/api/admin/jobs/:id` | Get job details |
| DELETE | `/api/admin/jobs/:id` | Delete job |
| GET | `/api/admin/applications` | Get applications |
| GET | `/api/admin/applications/:id` | Get application details |
| PUT | `/api/admin/applications/:id/status` | Update application status |
| DELETE | `/api/admin/applications/:id` | Delete application |

**Note:** Protected endpoints require a valid JWT token. Admin endpoints require administrator authorization.

---

## ⚙️ Installation and Setup

Follow these steps to run JobCity on your local computer.

### 1. Prerequisites

Install the following:

- Node.js and npm
- Git
- Visual Studio Code
- MongoDB Atlas account
- Cloudinary account

### 2. Clone the Repository

```bash
git clone https://github.com/hlozaid/JobCity.git
```

```bash
cd JobCity
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Backend Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URL=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

FRONTEND_URL=http://localhost:5173
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_google_app_password
EMAIL_FROM=JobCity <your_email@gmail.com>
```

Replace all placeholder values with your own credentials. Check `backend/config/cloudinary.js` and the email configuration file for the exact environment variable names expected by the source code.

**Important:** Never upload your actual `.env` file or private credentials to GitHub.

### 5. Start Backend Server

```bash
npm run dev
```

Or:

```bash
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start Frontend Server

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

**Local development note:** The current frontend API configuration points to the deployed Render backend. To use your local backend, update the Axios `baseURL` in `frontend/src/services/api.js` to:

```javascript
http://localhost:5000/api
```

---

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URL | MongoDB connection string |
| JWT_SECRET | JWT signing secret |
| FRONTEND_URL | Allowed frontend origin for CORS |
| CLIENT_URL | Frontend URL used in password reset links |
| CLOUDINARY_CLOUD_NAME | Cloudinary account name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |
| SMTP_HOST | SMTP server |
| SMTP_PORT | SMTP port |
| SMTP_USER | Email account |
| SMTP_PASS | Email App Password |
| EMAIL_FROM | Sender email information |

---

## ☁️ Deployment

JobCity is deployed using the following services:

| Component | Platform | URL |
|---|---|---|
| Frontend | GitHub Pages | https://hlozaid.github.io/JobCity/ |
| Backend | Render | https://jobcity-backend.onrender.com |
| Database | MongoDB Atlas | Cloud Database |
| File Storage | Cloudinary | Cloud Storage |

### Frontend Deployment

The React frontend is built using Vite and deployed through GitHub Pages using GitHub Actions.

### Backend Deployment

The Node.js and Express backend is deployed on Render.

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

Configure backend environment variables in Render's Environment settings.

### Database Deployment

MongoDB Atlas hosts the production database. The backend connects using the `MONGO_URL` environment variable.

---

## 🧪 Testing Checklist

- [ ] User registration
- [ ] User login and logout
- [ ] JWT authentication
- [ ] Role-based route protection
- [ ] Job listing and job details
- [ ] Recruiter job creation
- [ ] Recruiter job editing and deletion
- [ ] Job application submission
- [ ] PDF resume upload
- [ ] Duplicate application prevention
- [ ] Application status updates
- [ ] Profile management
- [ ] Profile picture upload
- [ ] Forgot and reset password
- [ ] Notifications
- [ ] Resume Builder
- [ ] Admin dashboard and management operations

---

## 🔒 Security Notes

- Passwords are stored as hashes, not plaintext.
- JWT secrets and database credentials must remain private.
- Backend routes verify authentication and authorization.
- Admin operations are restricted to authorized administrators.
- File uploads have validation and size limits.
- CORS, Helmet and rate limiting provide additional protection.
- Never expose Cloudinary API secrets or SMTP passwords in frontend code.

---

## 📚 Documentation

The complete technical documentation covers:

- Project architecture and objectives.
- Technology explanations.
- Folder structure.
- Database models and relationships.
- Authentication and authorization.
- API endpoints.
- Important code examples.
- Environment configuration.
- Installation and deployment.
- Testing and troubleshooting.
- Interview questions and answers.

---

## 🚀 Future Scope

Possible future improvements include:

- Advanced job search and filters.
- Email notifications for application updates.
- Job recommendation system.
- Analytics and reporting.
- Enhanced mobile and tablet experience.
- Automated testing and CI improvements.

---

## 👨‍💻 Developer

**Mohd Zaid**

- GitHub: https://github.com/hlozaid
- LinkedIn: https://www.linkedin.com/in/mohdzaid18/

---

## ⭐ Support

If you find this project useful for learning or development, consider giving the repository a star ⭐.

**JobCity – Connecting Jobseekers and Recruiters through Technology.**