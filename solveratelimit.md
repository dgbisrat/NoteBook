import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar.jsx';
import RateLimitUI from '../components/RateLimitedUI.jsx';

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true); // Start with true
  const [networkError, setNetworkError] = useState(false); // Optional: handle other errors

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setIsRateLimited(false);
      setNetworkError(false);
      
      const res = await axios.get('http://localhost:5000/api/notes');
      console.log(res.data);
      setNotes(res.data);
      
    } catch (error) {
      console.log('Error at fetching the notes: ', error);
      
      // FIXED: Check if error.response EXISTS before accessing .status
      if (error.response && error.response.status === 429) {
        setIsRateLimited(true);
      } else {
        // Handle other errors (network issues, server down, etc.)
        setNetworkError(true);
        console.log('Network or server error:', error.message);
      }
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  if (isRateLimited) {
    return (
      <>
        <Navbar/>
        <RateLimitUI onRetry={fetchNotes}/>
      </>
    );
  }

  if (networkError) {
    return (
      <>
        <Navbar/>
        <div className='flex justify-center items-center h-64'>
          <div className='text-center bg-red-900/20 border border-red-500 rounded-lg p-8 max-w-md'>
            <div className='text-red-500 text-6xl mb-4'>🔌</div>
            <h2 className='text-2xl font-bold text-red-500 mb-2'>Connection Error</h2>
            <p className='text-gray-300 mb-4'>
              Cannot connect to the server. Please make sure the backend is running on port 5000.
            </p>
            <button 
              onClick={fetchNotes}
              className='bg-teal-500 hover:bg-teal-600 text-white font-mono py-2 px-6 rounded-lg transition-colors'
            >
              Retry Connection
            </button>
          </div>
        </div>
      </>
    );
  }

  if (loading) {
    return (
      <>
        <Navbar/>
        <div className='flex justify-center items-center h-64'>
          <div className='text-center'>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto">
            </div>
            <p className="mt-4 text-gray-600 font-mono">Loading notes...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar/>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
        {notes.map((note, index) => (
          <div key={note.id || index} className='bg-gray-900 m-5 rounded-lg p-4 border-s-4 border-teal-500'>
            <h3 className='card-title mb-4 font-mono font-extrabold'>{note.title}</h3>
            <p className='font-mono'>{note.content}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default HomePage;