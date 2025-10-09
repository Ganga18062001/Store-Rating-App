import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StoreOwnerDashboard = () => {
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRatings = async () => {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/store-owner/ratings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRatings(response.data.ratings);
      setAverage(response.data.average);
    };
    fetchRatings();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
      <p>Average Rating: {average}</p>
      <ul>
        {ratings.map(rating => (
          <li key={rating.id}>User: {rating.user_name} - Rating: {rating.rating}</li>
        ))}
      </ul>
    </div>
  );
};

export default StoreOwnerDashboard;
