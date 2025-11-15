# Database Setup Instructions

## Current Status
✅ Backend: Running on port 5000  
✅ Frontend: Running on port 3000  
❌ Database: Needs setup (this is why registration is failing)

## Step 1: Install PostgreSQL (if not installed)

### On macOS:
```bash
# Using Homebrew
brew install postgresql@14
brew services start postgresql@14

# OR download from: https://postgresapp.com/
```

## Step 2: Set up the Database

### Option A: Using Postgres.app (Easiest for macOS)
1. Download and install from https://postgresapp.com/
2. Open Postgres.app
3. Click "Initialize" to create a new server
4. Open Terminal from Postgres.app menu
5. Run:
   ```bash
   createdb traffic_management
   psql traffic_management < /Users/adityasingh/cursor/dbms/database/schema.sql
   ```

### Option B: Using Homebrew PostgreSQL
```bash
# Add PostgreSQL to PATH (add to ~/.zshrc or ~/.bash_profile)
export PATH="/opt/homebrew/opt/postgresql@14/bin:$PATH"

# Then run:
createdb traffic_management
psql traffic_management < /Users/adityasingh/cursor/dbms/database/schema.sql
```

### Option C: Using pgAdmin (GUI)
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click "Databases" → Create → Database
4. Name: `traffic_management`
5. Right-click the new database → Query Tool
6. Open `database/schema.sql` and execute it

## Step 3: Configure Database Connection (if needed)

If your PostgreSQL has a password, create `server/.env`:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=traffic_management
DB_PASSWORD=your_password
DB_PORT=5432
```

## Step 4: Test Registration

1. Go to http://localhost:3000/register
2. Try registering again
3. The improved error messages will now show specific issues if any

## Quick Test

After setup, you can test the database connection:
```bash
psql -d traffic_management -c "SELECT COUNT(*) FROM Owner;"
```

If this works, your database is set up correctly!




