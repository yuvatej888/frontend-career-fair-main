import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { registerUser } from '../api';

const Login = () => {
  const [user, setUser] = useState({ 
    username: '', 
    email: '', 
    role: 'STUDENT',
    password: 'password123' 
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerUser(user);
      alert("Registration Successful in MySQL!");
    } catch (err) {
      console.error(err);
      alert("Error: check if Backend is running.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2>Student Registration</h2>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Username" value={user.username} 
            onChange={e => setUser({...user, username: e.target.value})} required />
          <input type="email" placeholder="Email" value={user.email} 
            onChange={e => setUser({...user, email: e.target.value})} required />
          <button type="submit">Join the Fair</button>
        </form>
      </div>
    </>
  );
};

export default Login;