#!/bin/bash

# Setup script for Smart City Traffic Management System Database

echo "Setting up database for Smart City Traffic Management System..."
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "PostgreSQL is not installed or not in PATH."
    echo "Please install PostgreSQL first."
    exit 1
fi

# Database name
DB_NAME="traffic_management"

# Prompt for PostgreSQL username (default: postgres)
read -p "Enter PostgreSQL username [postgres]: " DB_USER
DB_USER=${DB_USER:-postgres}

# Prompt for PostgreSQL password
read -sp "Enter PostgreSQL password: " DB_PASSWORD
echo ""

# Create database
echo "Creating database '$DB_NAME'..."
PGPASSWORD=$DB_PASSWORD psql -U $DB_USER -h localhost -c "CREATE DATABASE $DB_NAME;" 2>/dev/null || echo "Database may already exist, continuing..."

# Run schema
echo "Running schema.sql..."
PGPASSWORD=$DB_PASSWORD psql -U $DB_USER -h localhost -d $DB_NAME -f database/schema.sql

if [ $? -eq 0 ]; then
    echo ""
    echo "✓ Database setup completed successfully!"
    echo ""
    echo "You can now start the server with:"
    echo "  cd server && npm run dev"
else
    echo ""
    echo "✗ Database setup failed. Please check the error messages above."
    exit 1
fi




