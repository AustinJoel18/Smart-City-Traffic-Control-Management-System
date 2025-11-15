# Quick Database Setup Guide

## Option 1: Using PostgreSQL Command Line (Recommended)

1. **Open a new terminal window**

2. **Create the database:**
   ```bash
   createdb traffic_management
   ```
   OR if that doesn't work:
   ```bash
   psql -U postgres -c "CREATE DATABASE traffic_management;"
   ```

3. **Run the schema:**
   ```bash
   cd /Users/adityasingh/cursor/dbms
   psql -d traffic_management -f database/schema.sql
   ```
   OR if you need to specify user:
   ```bash
   psql -U postgres -d traffic_management -f database/schema.sql
   ```

## Option 2: Using pgAdmin or another PostgreSQL GUI

1. Open pgAdmin (or your PostgreSQL GUI tool)
2. Create a new database named `traffic_management`
3. Right-click on the database → Query Tool
4. Open and run the file: `database/schema.sql`

## Option 3: If PostgreSQL password is required

Create a `.env` file in the `server` folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=traffic_management
DB_PASSWORD=your_postgres_password
DB_PORT=5432
```

Then run:
```bash
PGPASSWORD=your_postgres_password psql -U postgres -d traffic_management -f database/schema.sql
```

## Verify Setup

After running the schema, try registering again. The error message should now be more specific if there are any issues.

## Current Status

✅ Backend server: Running on http://localhost:5000
✅ Frontend server: Running on http://localhost:3000
❌ Database: Needs to be set up




