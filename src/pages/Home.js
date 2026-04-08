import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import BoothCard from '../components/BoothCard';

const Home = () => {
  // State to handle the Chatbot toggle
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <Navbar />
      
      <header style={{textAlign: 'center', padding: '50px 0'}}>
        <h1 style={{fontSize: '2.5rem', color: '#2c3e50'}}>Welcome to the Virtual Career Fair</h1>
        <p style={{fontSize: '1.2rem', color: '#7f8c8d'}}>Explore booths and connect with top companies in real-time.</p>
      </header>

      {/* The Interactive Booth Grid */}
      <div className="booth-grid">
        <BoothCard name="Google" description="Cloud and AI Engineering" />
        <BoothCard name="JPMorgan Chase" description="Financial Technology & Analytics" />
        <BoothCard name="Microsoft" description="Software and Hardware Innovation" />
        <BoothCard name="Amazon" description="E-commerce and AWS Solutions" />
      </div>

      {/* --- CHATBOT SIMULATION --- */}
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
        {/* Floating Chat Button */}
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          style={{ 
            borderRadius: '50%', 
            width: '70px', 
            height: '70px', 
            fontSize: '30px', 
            backgroundColor: '#27ae60', 
            color: 'white', 
            border: 'none', 
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }}
        >
          {chatOpen ? '✖' : '💬'}
        </button>
        
        {/* Chat Window Popup */}
        {chatOpen && (
          <div className="form-container" style={{ 
            position: 'absolute', 
            bottom: '80px', 
            right: '0', 
            width: '320px', 
            margin: 0, 
            textAlign: 'left',
            animation: 'slideUp 0.3s ease'
          }}>
            <h4 style={{borderBottom: '1px solid #eee', paddingBottom: '10px'}}>Career Assistant</h4>
            <div style={{height: '150px', overflowY: 'auto', padding: '10px 0', fontSize: '0.9rem'}}>
              <p><strong>Bot:</strong> Hello! Looking for a job at {new Date().getHours() > 12 ? 'JPMorgan' : 'Google'}?</p>
              <p><strong>Bot:</strong> I can help you find roles matching your profile.</p>
            </div>
            <button onClick={() => alert("Searching for Software Intern roles...")} style={{ fontSize: '0.8rem', padding: '8px', marginTop: '5px' }}>Find Software Jobs</button>
            <button onClick={() => alert("Our HR will contact you via email shortly!")} style={{ fontSize: '0.8rem', padding: '8px', marginTop: '5px', backgroundColor: '#34495e' }}>Talk to HR</button>
          </div>
        )}
      </div>

      <footer style={{textAlign: 'center', padding: '30px', marginTop: '50px', backgroundColor: '#2c3e50', color: 'white'}}>
        <p>&copy; 2026 Virtual Career Fair | Y S N LAKSHMI | KL University</p>
      </footer>
    </>
  );
};

export default Home;