import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminButton = () => {
  const navigate = useNavigate(); // Navigation ke liye hook

  const handleAdminClick = () => {
    navigate('/admin'); // Ye aapko Admin page par bhej dega
  };

  return (
    <button 
      onClick={handleAdminClick} 
      style={buttonStyle}
    >
      Admin Portal
    </button>
  );
};

// Simple styling taaki button dikhne mein achha lage
const buttonStyle = {
  padding: '8px 16px',
  backgroundColor: '#304977ff', // Admin theme red color
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold',
  marginLeft: '10px'
};


export default AdminButton; // Is line ko bilkul mat bhoolna, isi se error fix hoga