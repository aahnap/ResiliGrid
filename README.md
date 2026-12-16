# ResiliGrid – Power Grid Infrastructure Management System

ResiliGrid is a full-stack MERN application designed to simplify the management of power grid infrastructure projects. It provides a centralized platform for monitoring project progress, budgets, material availability, deadlines and operational risks.

## Features

- Interactive dashboard with project statistics and visual analytics.
- Create, view, update and delete infrastructure projects.
- Search and filter projects by status, priority and infrastructure type.
- Budget allocation, expenditure and utilization tracking.
- Material inventory management and shortage detection.
- Automated rule-based risk assessment and alerts.
- Deadline monitoring using Indian Standard Time.
- Responsive and user-friendly interface.
- MongoDB Atlas integration for persistent data storage.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Data Visualization | Recharts |
| Icons | Lucide React |
| API | REST API |
| Version Control | Git, GitHub |
| Development Assistance | CodeZero, ChatGPT |

## Project Structure

```text
ResiliGrid/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   └── index.js
├── docs/
│   ├── code0/
│   └── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/aahnap/ResiliGrid.git
cd ResiliGrid
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node index.js
```

The backend runs at http://localhost:5000.

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend health |
| GET | /api/projects | Retrieve and filter projects |
| GET | /api/projects/:id | Retrieve a specific project |
| POST | /api/projects | Create a project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |
| GET | /api/dashboard | Retrieve dashboard analytics and risk alerts |

## Risk Assessment

ResiliGrid uses a rule-based risk assessment mechanism to identify potential project issues.

| Condition | Alert Severity |
|---|---|
| Expenditure exceeds allocated budget | Critical |
| Budget utilization reaches 80% | High |
| Incomplete project is overdue | Critical |
| Incomplete project deadline is within seven days | High |
| Insufficient materials for an incomplete project | High |

Overall project risk is classified as Low, Medium, High or Critical based on the number and severity of detected alerts.

## Application Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard1.png)
![Dashboard Analytics](docs/screenshots/dashboard2.png)
![Dashboard Overview](docs/screenshots/dashboard3.png)

### Project Management

![Projects](docs/screenshots/project1.png)

### Budget Monitoring

![Budget Tracking](docs/screenshots/budgettracking1.png)
![Budget Details](docs/screenshots/budgettracking2.png)

### Material Management

![Material Inventory](docs/screenshots/materialinventory.png)

### Risk Alerts

![Risk Alerts](docs/screenshots/riskalerts1.png)
![Risk Assessment](docs/screenshots/riskalerts2.png)

### Project Form

![Project Form](docs/screenshots/projectform1.png)
![Project Form Details](docs/screenshots/projectform2.png)

## Testing and Validation

The application was tested for:

- MongoDB database connectivity.
- REST API CRUD operations.
- Project search and filtering.
- Invalid project IDs and input validation.
- Budget utilization and material shortage calculations.
- Deadline validation and risk assessment.
- Frontend and backend integration.
- Production build generation.

The production build was optimized through vendor chunk splitting.

## CodeZero Usage

CodeZero was used during project planning and initial backend development. During implementation, the connected OpenRouter service reached its daily free request limit, preventing further CodeZero-assisted activities.

The remaining implementation and verification were completed manually with ChatGPT assistance. Development activities and limitations are documented in the `docs/code0` directory.

## Security and Limitations

Database credentials are stored in environment variables and excluded from version control. Example environment files are provided for configuration.

The current application is a demonstration prototype and does not implement production authentication or role-based access control. It uses rule-based risk analysis rather than machine learning.

## Future Enhancements

- User authentication and role-based access control.
- Automated email notifications.
- Project reporting and export functionality.
- Predictive analytics for infrastructure risks.
- Cloud deployment.

## Developer

**Aahna Parmeshwar**

Computer Science and Design

Developed as part of the Frigga Cloud Labs Software Developer Intern assessment.