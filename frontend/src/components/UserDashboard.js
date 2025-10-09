import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStores = async () => {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/user/stores', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStores(response.data);
    };
    fetchStores();
  }, []);

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(search.toLowerCase()) ||
    store.address.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <div>
      <h2>User Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
      <input type="text" placeholder="Search by name or address" value={search} onChange={(e) => setSearch(e.target.value)} />
      <ul>
        {filteredStores.map(store => (
          <li key={store.id}>
            {store.name} - {store.address} - Rating: {store.rating}
            {/* Add rating form here */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;
