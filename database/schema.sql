-- Smart City Traffic Management System Database Schema
-- Based on ER Diagram

-- Drop existing tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS Fine_Payment CASCADE;
DROP TABLE IF EXISTS Traffic_Violation CASCADE;
DROP TABLE IF EXISTS Traffic_Event CASCADE;
DROP TABLE IF EXISTS Sensor_Device CASCADE;
DROP TABLE IF EXISTS Traffic_Signal CASCADE;
DROP TABLE IF EXISTS Road_Segment CASCADE;
DROP TABLE IF EXISTS Vehicle CASCADE;
DROP TABLE IF EXISTS Owner CASCADE;
DROP TABLE IF EXISTS Officer CASCADE;
DROP TABLE IF EXISTS Location CASCADE;

-- Create Location table (referenced by many tables)
CREATE TABLE Location (
    Location_ID SERIAL PRIMARY KEY,
    Road_Name VARCHAR(255),
    Latitude DECIMAL(10, 8),
    Longitude DECIMAL(11, 8),
    Zone_Type VARCHAR(50),
    Area_Name VARCHAR(255)
);

-- Create Owner table
CREATE TABLE Owner (
    Owner_ID SERIAL PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Address TEXT,
    DOB DATE,
    Gender VARCHAR(10),
    Contact_No VARCHAR(20),
    License_No VARCHAR(50) UNIQUE,
    Email VARCHAR(255) UNIQUE NOT NULL,
    Password_Hash VARCHAR(255) NOT NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Vehicle table
CREATE TABLE Vehicle (
    Vehicle_ID SERIAL PRIMARY KEY,
    Registration_Number VARCHAR(50) UNIQUE NOT NULL,
    Model VARCHAR(100),
    Vehicle_Type VARCHAR(50),
    Colour VARCHAR(50),
    Pollution_Status VARCHAR(20),
    Insurance_Expiry_Date DATE,
    Owner_ID INTEGER REFERENCES Owner(Owner_ID) ON DELETE CASCADE,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Officer table
CREATE TABLE Officer (
    Officer_ID SERIAL PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Contact_Number VARCHAR(20),
    Rank VARCHAR(50),
    Assigned_Area VARCHAR(255),
    Assigned_Area_ID INTEGER REFERENCES Location(Location_ID),
    Shift_Timing VARCHAR(50),
    Email VARCHAR(255) UNIQUE NOT NULL,
    Password_Hash VARCHAR(255) NOT NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Traffic_Violation table
CREATE TABLE Traffic_Violation (
    Violation_ID SERIAL PRIMARY KEY,
    Violation_Type VARCHAR(100) NOT NULL,
    Fine_Amount DECIMAL(10, 2) NOT NULL,
    Date_Time TIMESTAMP NOT NULL,
    Payment_Status VARCHAR(20) DEFAULT 'Pending',
    Device_Captured VARCHAR(100),
    Captured_By_Device INTEGER,
    Vehicle_ID INTEGER REFERENCES Vehicle(Vehicle_ID) ON DELETE SET NULL,
    Location_ID INTEGER REFERENCES Location(Location_ID) ON DELETE SET NULL,
    Officer_ID INTEGER REFERENCES Officer(Officer_ID) ON DELETE SET NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Fine_Payment table
CREATE TABLE Fine_Payment (
    Payment_ID SERIAL PRIMARY KEY,
    Payment_Date TIMESTAMP NOT NULL,
    Payment_Mode VARCHAR(50) NOT NULL,
    Amount DECIMAL(10, 2) NOT NULL,
    Receipt_No VARCHAR(100) UNIQUE,
    Violation_ID INTEGER REFERENCES Traffic_Violation(Violation_ID) ON DELETE CASCADE,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Traffic_Signal table
CREATE TABLE Traffic_Signal (
    Signal_ID SERIAL PRIMARY KEY,
    Cycle_Time INTEGER,
    Current_Status VARCHAR(50),
    Last_Maintenance_Date DATE,
    Location_ID INTEGER REFERENCES Location(Location_ID) ON DELETE SET NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Road_Segment table
CREATE TABLE Road_Segment (
    Road_ID SERIAL PRIMARY KEY,
    Road_Name VARCHAR(255),
    Speed_Limit INTEGER,
    Start_Location TEXT,
    End_Location TEXT,
    Start_Location_ID INTEGER REFERENCES Location(Location_ID),
    End_Location_ID INTEGER REFERENCES Location(Location_ID),
    Location_ID INTEGER REFERENCES Location(Location_ID) ON DELETE CASCADE,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Sensor_Device table
CREATE TABLE Sensor_Device (
    Device_ID SERIAL PRIMARY KEY,
    Device_Type VARCHAR(100),
    Status VARCHAR(50),
    Installation_Date DATE,
    Location_ID INTEGER REFERENCES Location(Location_ID) ON DELETE SET NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add FK for violation captured device after Sensor_Device exists
ALTER TABLE Traffic_Violation
    ADD CONSTRAINT fk_violation_captured_device
    FOREIGN KEY (Captured_By_Device)
    REFERENCES Sensor_Device(Device_ID)
    ON DELETE SET NULL;

-- Create Traffic_Event table
CREATE TABLE Traffic_Event (
    Event_ID SERIAL PRIMARY KEY,
    Event_Type VARCHAR(100) NOT NULL,
    Date_Time TIMESTAMP NOT NULL,
    Status VARCHAR(50),
    Severity_Level VARCHAR(50),
    Reported_By VARCHAR(255),
    Officer_ID INTEGER REFERENCES Officer(Officer_ID) ON DELETE SET NULL,
    Location_ID INTEGER REFERENCES Location(Location_ID) ON DELETE SET NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_vehicle_owner ON Vehicle(Owner_ID);
CREATE INDEX idx_violation_vehicle ON Traffic_Violation(Vehicle_ID);
CREATE INDEX idx_violation_location ON Traffic_Violation(Location_ID);
CREATE INDEX idx_violation_officer ON Traffic_Violation(Officer_ID);
CREATE INDEX idx_violation_device ON Traffic_Violation(Captured_By_Device);
CREATE INDEX idx_payment_violation ON Fine_Payment(Violation_ID);
CREATE INDEX idx_signal_location ON Traffic_Signal(Location_ID);
CREATE INDEX idx_officer_assigned_area ON Officer(Assigned_Area_ID);
CREATE INDEX idx_road_location ON Road_Segment(Location_ID);
CREATE INDEX idx_road_start_location ON Road_Segment(Start_Location_ID);
CREATE INDEX idx_road_end_location ON Road_Segment(End_Location_ID);
CREATE INDEX idx_device_location ON Sensor_Device(Location_ID);
CREATE INDEX idx_event_location ON Traffic_Event(Location_ID);
CREATE INDEX idx_event_officer ON Traffic_Event(Officer_ID);

-- Insert sample data for testing
INSERT INTO Location (Road_Name, Latitude, Longitude, Zone_Type, Area_Name) VALUES
('Main Street', 28.6139, 77.2090, 'Commercial', 'Downtown'),
('Highway 101', 28.7041, 77.1025, 'Highway', 'Suburbs'),
('Park Avenue', 28.5355, 77.3910, 'Residential', 'City Center');

-- Sample Owner and Officer data removed
-- Please register accounts through the web interface
-- The registration endpoints will create users with proper password hashing

