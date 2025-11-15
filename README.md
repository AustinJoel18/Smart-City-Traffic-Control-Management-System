# Smart City Traffic Management System

A comprehensive web-based traffic management system built with React and Node.js, featuring role-based access for Citizens (Owners) and Officers.

## Features

### For Citizens (Owners)
- Register and manage personal profile
- Register and manage vehicles
- View traffic violations
- Make fine payments online
- Track payment history

### For Officers
- Register and manage officer profile
- Issue traffic violations
- Manage locations, traffic signals, and road segments
- Monitor sensor devices
- Report traffic events
- View all vehicles, owners, and violations
- Track payments

## Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React** 18
- **React Router** for navigation
- **Axios** for API calls
- Modern CSS with responsive design

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   cd dbms
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```
   This will install dependencies for root, server, and client.

3. **Set up PostgreSQL database**
   - Create a new database named `traffic_management`
   - Run the schema file to create tables:
   ```bash
   psql -U postgres -d traffic_management -f database/schema.sql
   ```

4. **Configure environment variables**
   
   Create `server/.env` file:
   ```env
   PORT=5000
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=traffic_management
   DB_PASSWORD=your_password
   DB_PORT=5432
   JWT_SECRET=your-secret-key-change-in-production
   ```

   Create `client/.env` file (optional, defaults to localhost:5000):
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Database Schema

The system includes the following entities:
- **Owner** - Citizen information
- **Vehicle** - Vehicle registration and details
- **Officer** - Traffic officer information
- **Traffic_Violation** - Traffic violation records
- **Fine_Payment** - Payment transactions
- **Location** - Geographic locations
- **Traffic_Signal** - Traffic signal management
- **Road_Segment** - Road segment information
- **Sensor_Device** - Monitoring devices
- **Traffic_Event** - Traffic incidents and events

## API Endpoints

### Authentication
- `POST /api/auth/register/owner` - Register as citizen
- `POST /api/auth/register/officer` - Register as officer
- `POST /api/auth/login` - Login

### Resources
- `/api/vehicles` - Vehicle management
- `/api/violations` - Traffic violations
- `/api/payments` - Fine payments
- `/api/locations` - Location management
- `/api/signals` - Traffic signals
- `/api/roads` - Road segments
- `/api/devices` - Sensor devices
- `/api/events` - Traffic events
- `/api/officers` - Officer management
- `/api/owners` - Owner management

All endpoints (except auth) require JWT authentication token.

## Getting Started

1. **Set up the database** by running the schema.sql file
2. **Start the server** and client
3. **Register a new account** - Choose either "Citizen (Owner)" or "Officer" role
4. **Login** with your registered credentials
5. **Start using the system** based on your role

## Project Structure

```
dbms/
├── server/                 # Backend application
│   ├── config/            # Database configuration
│   ├── middleware/       # Authentication middleware
│   ├── routes/           # API routes
│   └── index.js          # Server entry point
├── client/               # Frontend application
│   ├── public/           # Static files
│   └── src/
│       ├── components/   # React components
│       ├── pages/        # Page components
│       ├── context/      # React context (Auth)
│       └── services/     # API service
├── database/             # Database schema
│   └── schema.sql        # SQL schema file
└── README.md
```

## Features Implementation

### Role-Based Access Control
- Citizens can only view and manage their own vehicles and violations
- Officers have full access to all system features
- JWT tokens maintain session state

### Data Management
- CRUD operations for all entities
- Foreign key relationships maintained
- Transaction support for payments

### User Interface
- Responsive design
- Modal forms for data entry
- Real-time updates
- Error and success notifications

## Troubleshooting

1. **Database connection error**
   - Verify PostgreSQL is running
   - Check database credentials in `.env`
   - Ensure database exists

2. **Port already in use**
   - Change PORT in `server/.env`
   - Update `REACT_APP_API_URL` in `client/.env`

3. **CORS errors**
   - Ensure backend is running before frontend
   - Check API URL configuration

## License

This project is created for educational purposes as a DBMS project.

## Author

Smart City Traffic Management System - DBMS Project

