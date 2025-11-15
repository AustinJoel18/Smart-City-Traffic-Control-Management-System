import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Violations from './pages/Violations';
import Payments from './pages/Payments';
import Locations from './pages/Locations';
import Signals from './pages/Signals';
import Roads from './pages/Roads';
import Devices from './pages/Devices';
import Events from './pages/Events';
import Officers from './pages/Officers';
import Owners from './pages/Owners';
import Navbar from './components/Navbar';
import './App.css';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="container">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/*" element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                  
                  {/* Citizen Routes */}
                  <Route path="/vehicles" element={<PrivateRoute allowedRoles={['citizen']}><Vehicles /></PrivateRoute>} />
                  <Route path="/events" element={<PrivateRoute allowedRoles={['citizen', 'officer']}><Events /></PrivateRoute>} />
                  
                  {/* Officer Routes */}
                  <Route path="/violations" element={<PrivateRoute allowedRoles={['officer']}><Violations /></PrivateRoute>} />
                  <Route path="/payments" element={<PrivateRoute allowedRoles={['officer']}><Payments /></PrivateRoute>} />
                  
                  {/* Administrator Routes */}
                  <Route path="/locations" element={<PrivateRoute allowedRoles={['administrator']}><Locations /></PrivateRoute>} />
                  <Route path="/signals" element={<PrivateRoute allowedRoles={['administrator']}><Signals /></PrivateRoute>} />
                  <Route path="/roads" element={<PrivateRoute allowedRoles={['administrator']}><Roads /></PrivateRoute>} />
                  <Route path="/devices" element={<PrivateRoute allowedRoles={['administrator']}><Devices /></PrivateRoute>} />
                  
                  {/* Admin/Officer shared views */}
                  <Route path="/officers" element={<PrivateRoute allowedRoles={['administrator', 'officer']}><Officers /></PrivateRoute>} />
                  <Route path="/owners" element={<PrivateRoute allowedRoles={['administrator', 'officer']}><Owners /></PrivateRoute>} />
                </Routes>
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

