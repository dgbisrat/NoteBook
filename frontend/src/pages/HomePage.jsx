import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar.jsx';
import RateLimitUI from '../components/RateLimitedUI.jsx';
import NoteDetailPage from './NoteDetailPage.jsx';
import api from '../lib/axios.js';
import NotesNotFound from './NotesNotFound.jsx';
import NoteCard from './NoteCard.jsx';
// we will add toast.error("error to fetch") in the else block of error 

const HomePage = () => {
  
  const [isRateLimited, setIsRateLimited ] = useState(false);
  const [notes,setNotes] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchNotes = async () => {
        try {
  
          setLoading(true);
          setError(null);
          const res = await api.get(`/notes`);
          console.log(res.data);

          setNotes(res.data);
          setIsRateLimited(false);
        } catch (error) {
          console.log('Error at fetching the notes:  ',error);

          if(error.response && error.response.status === 429){
            setIsRateLimited(true)
          } else {
            setError("Unable to connect to server. Please check your internet connection.")
          }
         
        } finally{
          setLoading(false);
        }
    }

    fetchNotes();
  },[]);




  if(isRateLimited){
    return (
      <>
        <Navbar/>
        <RateLimitUI/>
      </>
    )
  }



  if(loading){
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
    )
  }

  if(error){
    return (
      <>
        <Navbar/>
        <div className='flex justify-center items-center h-64'>
          <div className="text-center">
              <p className="text-red-500 text-xl mb-4">
                {error}
              </p>

              <button onClick={() => window.location.reload()} className='px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600' >
                  Try Again
              </button>
          </div>

        </div>
      
      </>


    )
  }



  return (
    <>
      <Navbar/>
      <div className="max-w-7xl mx-auto p-4 mt-6">

        {notes.length === 0 && !isRateLimited && <NotesNotFound/> }{
          
        }

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
              notes.map(note => (
                <NoteCard  key={note._id} note={note} setNotes={setNotes}/>
              ))
            }
          </div>

        )}  


      </div>
    </>
  )
}

export default HomePage;