// Sample Indian Data for Smart City Traffic Management System

export const sampleOwners = [
  {
    owner_id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@gmail.com',
    contact_no: '9876543210',
    license_no: 'DL-01-2020-123456',
    address: '123 MG Road, New Delhi',
    dob: '1985-05-15',
    gender: 'Male'
  },
  {
    owner_id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    contact_no: '9876543211',
    license_no: 'DL-01-2021-234567',
    address: '456 Connaught Place, New Delhi',
    dob: '1990-08-20',
    gender: 'Female'
  },
  {
    owner_id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@gmail.com',
    contact_no: '9876543212',
    license_no: 'DL-01-2019-345678',
    address: '789 Saket, New Delhi',
    dob: '1988-03-10',
    gender: 'Male'
  },
  {
    owner_id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@gmail.com',
    contact_no: '9876543213',
    license_no: 'DL-01-2022-456789',
    address: '321 Hauz Khas, New Delhi',
    dob: '1992-11-25',
    gender: 'Female'
  }
];

export const sampleVehicles = [
  {
    vehicle_id: 1,
    registration_number: 'DL-01-AB-1234',
    model: 'Maruti Swift',
    vehicle_type: 'Car',
    colour: 'White',
    pollution_status: 'Valid',
    insurance_expiry_date: '2024-12-31',
    owner_id: 1,
    owner_name: 'Rajesh Kumar'
  },
  {
    vehicle_id: 2,
    registration_number: 'DL-01-CD-5678',
    model: 'Honda Activa',
    vehicle_type: 'Motorcycle',
    colour: 'Red',
    pollution_status: 'Valid',
    insurance_expiry_date: '2024-11-30',
    owner_id: 2,
    owner_name: 'Priya Sharma'
  },
  {
    vehicle_id: 3,
    registration_number: 'DL-01-EF-9012',
    model: 'Hyundai Creta',
    vehicle_type: 'Car',
    colour: 'Blue',
    pollution_status: 'Expired',
    insurance_expiry_date: '2023-10-15',
    owner_id: 3,
    owner_name: 'Amit Patel'
  },
  {
    vehicle_id: 4,
    registration_number: 'DL-01-GH-3456',
    model: 'Bajaj Pulsar',
    vehicle_type: 'Motorcycle',
    colour: 'Black',
    pollution_status: 'Valid',
    insurance_expiry_date: '2025-01-20',
    owner_id: 4,
    owner_name: 'Sneha Reddy'
  },
  {
    vehicle_id: 5,
    registration_number: 'DL-01-IJ-7890',
    model: 'Toyota Innova',
    vehicle_type: 'Car',
    colour: 'Silver',
    pollution_status: 'Valid',
    insurance_expiry_date: '2024-09-30',
    owner_id: 1,
    owner_name: 'Rajesh Kumar'
  }
];

export const sampleLocations = [
  {
    location_id: 1,
    road_name: 'Rajpath',
    area_name: 'Central Delhi',
    zone_type: 'Commercial',
    latitude: 28.6139,
    longitude: 77.2090
  },
  {
    location_id: 2,
    road_name: 'NH-8',
    area_name: 'Gurgaon',
    zone_type: 'Highway',
    latitude: 28.4089,
    longitude: 77.0378
  },
  {
    location_id: 3,
    road_name: 'MG Road',
    area_name: 'Connaught Place',
    zone_type: 'Commercial',
    latitude: 28.6304,
    longitude: 77.2177
  },
  {
    location_id: 4,
    road_name: 'Ring Road',
    area_name: 'South Delhi',
    zone_type: 'Residential',
    latitude: 28.5355,
    longitude: 77.3910
  }
];

export const sampleViolations = [
  {
    violation_id: 1,
    violation_type: 'Speeding',
    fine_amount: 2000,
    date_time: '2024-11-08T10:30:00',
    payment_status: 'Pending',
    vehicle_id: 1,
    registration_number: 'DL-01-AB-1234',
    location_id: 1,
    road_name: 'Rajpath',
    officer_name: 'Inspector Ramesh Singh'
  },
  {
    violation_id: 2,
    violation_type: 'Red Light Violation',
    fine_amount: 5000,
    date_time: '2024-11-07T14:20:00',
    payment_status: 'Paid',
    vehicle_id: 2,
    registration_number: 'DL-01-CD-5678',
    location_id: 3,
    road_name: 'MG Road',
    officer_name: 'Inspector Sunita Devi'
  },
  {
    violation_id: 3,
    violation_type: 'No Helmet',
    fine_amount: 1000,
    date_time: '2024-11-09T08:15:00',
    payment_status: 'Pending',
    vehicle_id: 4,
    registration_number: 'DL-01-GH-3456',
    location_id: 2,
    road_name: 'NH-8',
    officer_name: 'Inspector Vikram Mehta'
  },
  {
    violation_id: 4,
    violation_type: 'Parking Violation',
    fine_amount: 500,
    date_time: '2024-11-06T16:45:00',
    payment_status: 'Paid',
    vehicle_id: 3,
    registration_number: 'DL-01-EF-9012',
    location_id: 4,
    road_name: 'Ring Road',
    officer_name: 'Inspector Anjali Verma'
  }
];

export const samplePayments = [
  {
    payment_id: 1,
    payment_date: '2024-11-07T15:30:00',
    payment_mode: 'UPI',
    amount: 5000,
    receipt_no: 'RCP-2024-001234',
    violation_id: 2,
    violation_type: 'Red Light Violation',
    registration_number: 'DL-01-CD-5678'
  },
  {
    payment_id: 2,
    payment_date: '2024-11-06T17:00:00',
    payment_mode: 'Online',
    amount: 500,
    receipt_no: 'RCP-2024-001235',
    violation_id: 4,
    violation_type: 'Parking Violation',
    registration_number: 'DL-01-EF-9012'
  }
];

export const sampleEvents = [
  {
    event_id: 1,
    event_type: 'Accident',
    date_time: '2024-11-09T09:00:00',
    status: 'Resolved',
    security_level: 'High',
    reported_by: 'Inspector Ramesh Singh',
    location_id: 1,
    road_name: 'Rajpath',
    officer_name: 'Inspector Ramesh Singh'
  },
  {
    event_id: 2,
    event_type: 'Traffic Jam',
    date_time: '2024-11-08T18:30:00',
    status: 'Active',
    security_level: 'Medium',
    reported_by: 'Citizen Report',
    location_id: 3,
    road_name: 'MG Road',
    officer_name: 'Inspector Sunita Devi'
  },
  {
    event_id: 3,
    event_type: 'Road Block',
    date_time: '2024-11-07T12:15:00',
    status: 'Resolved',
    security_level: 'Low',
    reported_by: 'Inspector Vikram Mehta',
    location_id: 2,
    road_name: 'NH-8',
    officer_name: 'Inspector Vikram Mehta'
  }
];

export const sampleOfficers = [
  {
    officer_id: 1,
    name: 'Inspector Ramesh Singh',
    email: 'ramesh.singh@traffic.gov.in',
    contact_number: '9876543220',
    rank: 'Inspector',
    assigned_area: 'Central Delhi',
    shift_timing: 'Morning'
  },
  {
    officer_id: 2,
    name: 'Inspector Sunita Devi',
    email: 'sunita.devi@traffic.gov.in',
    contact_number: '9876543221',
    rank: 'Inspector',
    assigned_area: 'Connaught Place',
    shift_timing: 'Evening'
  },
  {
    officer_id: 3,
    name: 'Inspector Vikram Mehta',
    email: 'vikram.mehta@traffic.gov.in',
    contact_number: '9876543222',
    rank: 'Sub-Inspector',
    assigned_area: 'Gurgaon',
    shift_timing: 'Morning'
  },
  {
    officer_id: 4,
    name: 'Inspector Anjali Verma',
    email: 'anjali.verma@traffic.gov.in',
    contact_number: '9876543223',
    rank: 'Inspector',
    assigned_area: 'South Delhi',
    shift_timing: 'Night'
  }
];

export const sampleSignals = [
  {
    signal_id: 1,
    cycle_time: 120,
    current_status: 'Operational',
    last_maintenance_date: '2024-10-15',
    location_id: 1,
    road_name: 'Rajpath'
  },
  {
    signal_id: 2,
    cycle_time: 90,
    current_status: 'Operational',
    last_maintenance_date: '2024-11-01',
    location_id: 3,
    road_name: 'MG Road'
  },
  {
    signal_id: 3,
    cycle_time: 150,
    current_status: 'Maintenance',
    last_maintenance_date: '2024-09-20',
    location_id: 2,
    road_name: 'NH-8'
  }
];

export const sampleRoads = [
  {
    road_id: 1,
    road_name: 'Rajpath Extension',
    speed_limit: 60,
    start_location: 'India Gate',
    end_location: 'Rashtrapati Bhavan',
    location_id: 1,
    area_name: 'Central Delhi'
  },
  {
    road_id: 2,
    road_name: 'NH-8 Expressway',
    speed_limit: 100,
    start_location: 'Delhi Border',
    end_location: 'Gurgaon',
    location_id: 2,
    area_name: 'Gurgaon'
  },
  {
    road_id: 3,
    road_name: 'MG Road Commercial',
    speed_limit: 40,
    start_location: 'Connaught Place',
    end_location: 'Rajiv Chowk',
    location_id: 3,
    area_name: 'Connaught Place'
  }
];

export const sampleDevices = [
  {
    device_id: 1,
    device_type: 'Speed Camera',
    status: 'Active',
    installation_date: '2024-01-15',
    location_id: 1,
    road_name: 'Rajpath'
  },
  {
    device_id: 2,
    device_type: 'Traffic Camera',
    status: 'Active',
    installation_date: '2024-02-20',
    location_id: 3,
    road_name: 'MG Road'
  },
  {
    device_id: 3,
    device_type: 'Sensor',
    status: 'Inactive',
    installation_date: '2023-12-10',
    location_id: 2,
    road_name: 'NH-8'
  }
];




