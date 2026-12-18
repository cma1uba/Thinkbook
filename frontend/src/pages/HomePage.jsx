import { useEffect, useState } from "react"
import api from "../lib/axios"
import toast from "react-hot-toast"

import Navbar from "../components/Navbar"
import NoteCard from "../components/NoteCard"
import RateLimit from "../components/RateLimit"
import axios from "axios"
import NotesNotFound from "../components/NotesNotFound"

const HomePage = () => {
  const [isRateLimit, setIsRateLimit] = useState(false)
  const [notes, setNotes] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/notes")
        console.log(res.data)
        setNotes(res.data)
        setIsRateLimit(false)
      } catch (error) {
        console.log("Error fetching notes")
        console.log(error)
        if (error.response?.status === 429) {
          setIsRateLimit(true)
        }else{
          toast.error("Failed to load notes")
        }
      } finally {
        setIsLoading(false)
      }
    };

    fetchNotes();
  }, [])
  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimit && <RateLimit />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isLoading && <div className="text-center text-3xl text-primary py-100">Loading notes...</div>}

        {notes.length === 0 && !isRateLimit && !isLoading && <NotesNotFound />}

        {notes.length > 0 && !isRateLimit && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => (
                <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}

          </div>
        )}
      </div>
    </div>
  )
}
export default HomePage