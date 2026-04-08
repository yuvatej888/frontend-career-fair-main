import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getAllUsers } from '../api';

const Dashboard = () => {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    getAllUsers()
      .then(res => {
        if (res.data.length > 0) {
          // Picks the most recently registered user for the demo
          setStudent(res.data[res.data.length - 1]);
        }
      })
      .catch(err => console.error("Dashboard fetch error:", err));
  }, []); // <--- THESE BRACKETS STOP THE FREEZING

  return (
    <>
      <Navbar />
      <div className="form-container" style={{ maxWidth: '800px', textAlign: 'left' }}>
        <h1>Student Dashboard</h1>
        <hr style={{margin: '20px 0'}} />
        {student ? (
          <div>
            <div className="dashboard-info">
              <p><strong>Name:</strong> {student.username}</p>
              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Status:</strong> Active Participant</p>
            </div>
            <div className="dashboard-info" style={{borderLeftColor: '#3498db'}}>
              <h3>My Applications</h3>
              <ul style={{marginTop: '10px'}}>
                <li>Software Intern @ Google - <span style={{color: '#f39c12'}}>Pending</span></li>
                <li>Data Analyst @ JPMorgan - <span style={{color: '#27ae60'}}>Applied</span></li>
              </ul>
            </div>
          </div>
        ) : <p>Please register first to see your dashboard.</p>}
      </div>
    </>
  );
};

export default Dashboard;