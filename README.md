# ResiliGrid - Power Grid Infrastructure Management System

ResiliGrid is a full-stack MERN application designed to simplify the management and operational monitoring of power grid infrastructure. It provides a centralized platform for tracking infrastructure projects, budgets, material availability, deadlines, equipment status and operational risks.

The application also includes an infrastructure monitoring dashboard that simulates energy generation, power consumption, battery charge and equipment availability, providing a demonstration of real-time infrastructure monitoring.

## Features

### Project Management

- Interactive dashboard with project statistics and visual analytics.
- Create, view, update and delete infrastructure projects.
- Search and filter projects by status, priority and infrastructure type.
- Budget allocation, expenditure and utilization tracking.
- Material inventory management and shortage detection.
- Automated rule-based risk assessment and alerts.
- Deadline monitoring using Indian Standard Time.

### Infrastructure Monitoring

- Automatically updating simulated infrastructure telemetry.
- Battery charge percentage monitoring.
- Solar power generation monitoring in kW.
- Power consumption monitoring in kW.
- Transformer status and temperature monitoring.
- Infrastructure availability and operational status tracking.
- Equipment classification as operational, maintenance, fault or offline.
- Interactive energy generation versus consumption chart.
- Operational alerts for low battery charge, equipment unavailability, elevated transformer temperature and demand exceeding monitored solar generation.
- Automatic telemetry refresh every 10 seconds while the monitoring page is open.
- Manual refresh and auto-refresh controls.
- Persistent storage of infrastructure assets and their latest readings in MongoDB.

### General Features

- Responsive and user-friendly interface.
- REST API-based frontend and backend communication.
- MongoDB Atlas integration for persistent data storage.
- Reusable frontend components and modular backend architecture.
- Environment variable-based configuration.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Data Visualization | Recharts |
| Icons | Lucide React |
| API | REST API |
| Infrastructure Telemetry | JavaScript-based simulation |
| Version Control | Git, GitHub |
| Development Assistance | CodeZero, ChatGPT |

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[REST API]
    B --> C[Express.js Backend]
    C --> D[Project Management Controller]
    C --> E[Dashboard Controller]
    C --> F[Infrastructure Monitoring Controller]
    E --> G[Risk Analysis Engine]
    F --> H[Telemetry Simulation Engine]
    D --> I[MongoDB Atlas]
    E --> I
    F --> I
```

The frontend communicates with the Express.js backend through REST APIs. Project information, infrastructure assets and their latest simulated readings are stored in MongoDB Atlas.

The risk analysis engine evaluates project budgets, deadlines and material availability, while the telemetry simulation engine generates demonstration readings for electrical infrastructure assets.

## Project Structure

```text
ResiliGrid/
|
|-- client/
|   |-- src/
|   |   |-- components/
|   |   |   |-- Sidebar.jsx
|   |   |   |-- StatCard.jsx
|   |   |   |-- ProjectTable.jsx
|   |   |   |-- ProjectForm.jsx
|   |   |
|   |   |-- pages/
|   |   |   |-- Dashboard.jsx
|   |   |   |-- Projects.jsx
|   |   |   |-- Budget.jsx
|   |   |   |-- Materials.jsx
|   |   |   |-- RiskAlerts.jsx
|   |   |   |-- Monitoring.jsx
|   |   |   |-- Monitoring.css
|   |   |
|   |   |-- services/
|   |   |   |-- api.js
|   |   |
|   |   |-- utils/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |
|   |-- .env.example
|   |-- package.json
|   |-- vite.config.js
|
|-- server/
|   |-- config/
|   |   |-- db.js
|   |
|   |-- controllers/
|   |   |-- projectController.js
|   |   |-- dashboardController.js
|   |   |-- monitoringController.js
|   |
|   |-- models/
|   |   |-- Project.js
|   |   |-- Asset.js
|   |
|   |-- routes/
|   |   |-- projectRoutes.js
|   |   |-- dashboardRoutes.js
|   |   |-- monitoringRoutes.js
|   |
|   |-- utils/
|   |   |-- riskAnalysis.js
|   |   |-- telemetrySimulator.js
|   |
|   |-- tests/
|   |   |-- telemetrySimulator.test.js
|   |
|   |-- .env.example
|   |-- package.json
|   |-- index.js
|
|-- docs/
|   |-- code0/
|   |-- screenshots/
|
|-- .gitignore
|-- README.md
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

Configure a valid MongoDB Atlas database user and allow the required IP address through MongoDB Atlas Network Access.

Start the backend:

```bash
node index.js
```

The backend runs at:

http://localhost:5000

Verify the backend connection:

http://localhost:5000/api/health

### 3. Initialize demonstration infrastructure assets

Open a separate terminal while the backend is running.

For Windows PowerShell:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/monitoring/seed" -Method Post
```

Generate the initial simulated readings:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/monitoring/refresh" -Method Post
```

Alternatively, using curl:

```bash
curl -X POST http://localhost:5000/api/monitoring/seed
curl -X POST http://localhost:5000/api/monitoring/refresh
```

This initializes five demonstration infrastructure assets:

| Asset | Location | Initial Status |
|---|---|---|
| Solar Power Plant A | Bangalore | Operational |
| Battery Storage Unit B-01 | Bangalore | Operational |
| Transformer T-01 | Bangalore | Operational |
| Transformer T-02 | Mumbai | Maintenance |
| Distribution Substation S-01 | Pune | Operational |

The initialization endpoint preserves existing matching demonstration assets rather than intentionally creating duplicate records.

### 4. Frontend setup

Open another terminal from the ResiliGrid root directory:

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

Open the application in your browser:

http://localhost:5173

Select Infrastructure Monitoring from the sidebar to view the simulated operational dashboard.

## REST API Endpoints

### Project Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend health |
| GET | /api/projects | Retrieve and filter projects |
| GET | /api/projects/:id | Retrieve a specific project |
| POST | /api/projects | Create a project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |
| GET | /api/dashboard | Retrieve dashboard analytics and project risk alerts |

### Infrastructure Monitoring APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/monitoring | Retrieve infrastructure assets, telemetry summaries and operational alerts |
| POST | /api/monitoring/seed | Initialize demonstration infrastructure assets |
| POST | /api/monitoring/refresh | Generate and store updated simulated telemetry |

## Project Risk Assessment

ResiliGrid uses a rule-based risk assessment mechanism to identify potential project issues.

| Condition | Alert Severity |
|---|---|
| Expenditure exceeds allocated budget | Critical |
| Budget utilization reaches 80% | High |
| Incomplete project is overdue | Critical |
| Incomplete project deadline is within seven days | High |
| Insufficient materials for an incomplete project | High |

Overall project risk is classified as Low, Medium, High or Critical based on the number and severity of detected alerts.

## Infrastructure Monitoring and Telemetry Simulation

The infrastructure monitoring module demonstrates how electrical infrastructure can be monitored through a centralized dashboard.

The telemetry simulation engine generates changing readings for operational assets within predefined ranges.

### Simulated Parameters

| Parameter | Simulation Logic |
|---|---|
| Solar generation | Between 35% and 95% of rated power capacity |
| Battery charge | Incremental random variation, bounded between 0% and 100% |
| Power consumption | Between 40% and 85% of rated capacity for operational substations and distribution assets |
| Transformer temperature | Between 45 and 75 degrees Celsius |
| Equipment availability | Determined by the stored operational status |

Non-operational assets do not generate simulated power or consumption readings.

### Operational Alerts

| Condition | Alert Severity |
|---|---|
| Battery charge is 20% or below | Critical |
| Equipment status is fault | Critical |
| Equipment is under maintenance or offline | High |
| Operational transformer temperature exceeds 70 degrees Celsius | High |
| Monitored demand exceeds monitored solar generation | Medium |

These thresholds are illustrative demonstration rules and are not certified electrical engineering or equipment safety limits.

### Telemetry Refresh Workflow

```mermaid
flowchart TD
    A[Open Infrastructure Monitoring] --> B[Retrieve Stored Readings]
    B --> C[Display Monitoring Dashboard]
    C --> D{Auto Refresh Enabled?}
    D -->|Yes| E[Wait 10 Seconds]
    E --> F[Request New Simulated Telemetry]
    F --> G[Update MongoDB Asset Readings]
    G --> H[Evaluate Operational Alerts]
    H --> I[Update Dashboard and Chart]
    I --> D
    D -->|No| J[Wait for Manual Refresh or Re-enable Auto Refresh]
    J -->|Manual Refresh| F
    J -->|Re-enable| D
```

The dashboard maintains up to 20 recent readings in frontend memory for the energy generation versus consumption chart.

MongoDB stores the latest reading for each infrastructure asset. Historical telemetry is not permanently stored.

## Application Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard1.png)

![Dashboard Analytics](docs/screenshots/dashboard2.png)

![Dashboard Overview](docs/screenshots/dashboard3.png)

### Project Management

![Projects](docs/screenshots/project1.png)

### Infrastructure Monitoring

![Infrastructure Monitoring Overview](docs/screenshots/Infra%20Monitor%201.png)

![Infrastructure Monitoring Analytics](docs/screenshots/Infra%20Monitor%202.png)

![Infrastructure Asset Monitoring](docs/screenshots/Infra%20Monitor%203.png)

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

### Project Management Testing

The application was tested for:

- MongoDB database connectivity.
- REST API CRUD operations.
- Project search and filtering.
- Invalid project IDs and input validation.
- Budget utilization and material shortage calculations.
- Deadline validation and risk assessment.
- Frontend and backend integration.
- Production build generation.

### Infrastructure Monitoring Testing

The infrastructure monitoring module was tested for:

- Infrastructure asset initialization.
- MongoDB persistence of infrastructure assets.
- Simulated telemetry generation.
- Monitoring API responses.
- Solar generation and power consumption calculations.
- Battery charge monitoring.
- Operational and unavailable asset counts.
- Infrastructure monitoring dashboard integration.
- Automatic and manual telemetry refresh.
- Energy generation versus consumption chart updates.
- Equipment maintenance status and operational alerts.
- Compatibility with existing application pages.

### Code Quality and Build

Run frontend linting:

```bash
cd client
npm run lint
```

Generate a production build:

```bash
npm run build
```

The production build configuration uses vendor chunk splitting to improve frontend bundle organization.

## CodeZero Usage

CodeZero was used for project planning, initial backend
development and targeted code reviews.

During initial implementation, OpenRouter reached its free
request limit. The remaining implementation was completed
manually with ChatGPT assistance.

CodeZero was subsequently used for two targeted read-only reviews:

- Telemetry simulation engine: numerical boundaries, input
  validation and deterministic testing.
- Project controller: input validation, query safety,
  error handling and CRUD edge cases.

The recommendations were critically evaluated before implementation.
Accepted improvements were implemented manually with ChatGPT
assistance and independently verified.

### Development Activity Documentation

| Activity | Documentation |
|---|---|
| Project Planning | [Activity 1](docs/code0/activity-1-planning.md) |
| Backend Development | [Activity 2](docs/code0/activity-2-backend.md) |
| REST API Development | [Activity 3](docs/code0/activity-3-rest-api.md) |
| Frontend Development | [Activity 4](docs/code0/activity-4-frontend.md) |
| Testing and Optimization | [Activity 5](docs/code0/activity-5-testing-optimization.md) |
| CodeZero Telemetry Review | [Activity 6](docs/code0/activity-6-telemetry-review.md) |
| CodeZero Backend Review | [Activity 7](docs/code0/activity-7-backend-review.md) |

The activity documents distinguish direct CodeZero usage
from manually completed AI-assisted development.

### Independent Verification Results

| Verification Category | Passed | Failed |
|---|---:|---:|
| Automated telemetry unit tests | 10 | 0 |
| Normal backend API checks | 3 | 0 |
| Query validation checks | 6 | 0 |
| Invalid project input checks | 9 | 0 |
| CRUD regression checks | 10 | 0 |
| Total | 38 | 0 |

All 38 recorded checks passed. These include 10 automated
unit tests and 28 scripted REST API checks.

### Run Automated Telemetry Tests

From the repository root:

```bash
node --test server/tests/telemetrySimulator.test.js
```

### Verification Evidence

![Telemetry Automated Tests](docs/screenshots/telemetry-tests.png)

![Backend Query Validation](docs/screenshots/backend-query-tests.png)

![Backend Input Validation](docs/screenshots/backend-validation-tests.png)

![Backend CRUD Regression](docs/screenshots/backend-crud-tests.png)


## Security and Limitations

- Database credentials are stored in environment variables and excluded from version control.
- Example environment files are provided for configuration.
- Backend project inputs are validated using controller-level checks and Mongoose schemas.
- The current application is a demonstration prototype and does not implement production authentication or role-based access control.
- Project risk assessment uses rule-based logic rather than machine learning.
- Infrastructure telemetry is simulated and is not connected to physical sensors, smart meters, solar panels or electrical equipment.
- Simulated battery charge does not represent a physical battery charging or discharging model.
- Operational alert thresholds are illustrative and should not be used for real-world electrical safety decisions.
- Energy generation and consumption values do not represent a complete physical grid energy balance.
- MongoDB stores the latest infrastructure readings rather than a complete historical telemetry dataset.
- Chart history is maintained in frontend memory and resets when the monitoring page is reopened.
- Automatic telemetry generation occurs while the monitoring page is open and auto-refresh is enabled.
- The demonstration APIs are not intended for direct public production exposure without additional security controls.

## Future Enhancements

- User authentication and role-based access control.
- Integration with IoT sensors and smart meters.
- Real-time telemetry through WebSockets or MQTT.
- Historical telemetry storage and advanced energy analytics.
- Predictive maintenance using machine learning.
- Intelligent battery charging and energy optimization.
- Automated email notifications.
- Project reporting and export functionality.
- Predictive analytics for infrastructure risks.
- Cloud deployment.
- API pagination and large-scale performance optimization.
- Concurrent update protection.

## Developer

**Aahna Parmeshwar**

Computer Science and Design

Developed as part of the Frigga Cloud Labs Software Developer Intern assessment.