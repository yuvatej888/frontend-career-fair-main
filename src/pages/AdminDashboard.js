import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getAllUsers } from '../api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getAllUsers().then(res => setUsers(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <div style={{padding: '40px'}}>
        <h2>Registered Participants (From MySQL)</h2>
        <table border="1" width="100%" style={{marginTop: '20px', borderCollapse: 'collapse'}}>
          <thead style={{background: '#2c3e50', color: 'white'}}>
            <tr>
              <th style={{padding: '10px'}}>ID</th>
              <th style={{padding: '10px'}}>Username</th>
              <th style={{padding: '10px'}}>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{textAlign: 'center'}}>
                <td style={{padding: '10px'}}>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminDashboard;