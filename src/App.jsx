import React from 'react';
import { Routes, Route } from "react-router-dom";
import Sidebar from './global_components/Sidebar';
import Header from './global_components/header';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Users from './pages/Users';
import Reports from './pages/Reports';
import SeatsManagement from './pages/SeatsManagement';
import Subcriptions from './pages/Subscriptions';
import Logout from './pages/Logout';

function App() {
  return (
    <div className="App">
      <div className="woo-gl-ld-dashboard h-screen grid grid-cols-[max-content_1fr]">
        <Sidebar />
        <div className="woo-body-content h-screen grid grid-rows-[max-content_1fr]">
          <Header />
          <div className="woo-dashboard-content h-full bg-[#F5F5F5]">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/users" element={<Users />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/seats-management" element={<SeatsManagement />} />
              <Route path="/subscriptions" element={<Subcriptions />} />
              <Route path="/logout" element={<Logout />} />
            </Routes>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
