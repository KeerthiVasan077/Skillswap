import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    name: '', bio: '',
    skillsOffered: '',
    skillsWanted: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/users/profile');
        setUser(res.data);
        setForm({
          name: res.data.name,
          bio: res.data.bio || '',
          skillsOffered: res.data.skillsOffered.join(', '),
          skillsWanted: res.data.skillsWanted.join(', ')
        });
      } catch (err) {
        navigate('/login');
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put('/users/profile', {
        name: form.name,
        bio: form.bio,
        skillsOffered: form.skillsOffered.split(',').map(s => s.trim()),
        skillsWanted: form.skillsWanted.split(',').map(s => s.trim())
      });
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage('Error updating profile');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  if (!user) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Profile</h2>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>
        {message && <p className="text-green-500 mb-4">{message}</p>}
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded"
          />
          <label className="block text-sm font-medium mb-1">Bio</label>
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded"
            rows="3"
            placeholder="Tell others about yourself..."
          />
          <label className="block text-sm font-medium mb-1">
            Skills I Can Offer (comma separated)
          </label>
          <input
            type="text"
            name="skillsOffered"
            value={form.skillsOffered}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded"
            placeholder="Python, React, Guitar..."
          />
          <label className="block text-sm font-medium mb-1">
            Skills I Want to Learn (comma separated)
          </label>
          <input
            type="text"
            name="skillsWanted"
            value={form.skillsWanted}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded"
            placeholder="Graphic Design, Spanish, Cooking..."
          />
          <button type="submit" className="w-full bg-purple-600 text-white p-3 rounded hover:bg-purple-700">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}