import { useEffect, useState } from 'react'
import './App.css'
import NoteEditor from './components/NoteEditor'
import Sidebar from './components/Sidebar'

function App() {

  const [notes, SetNotes] = useState([]);
  const [activeId, SetActiveId] = useState(null);
  const [searchText, SetSearchText] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");

    if(savedNotes){
      const parsed = JSON.parse(savedNotes)
      SetNotes(parsed)

      if (parsed.length > 0) {
        SetActiveId(parsed[0].id)
      }
    }
  },[])

 useEffect(() => {
  if (notes.length > 0) {
    localStorage.setItem("notes", JSON.stringify(notes));
  }
}, [notes]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title:"Untitled",
      content:"",
      updatedAt: Date.now()
    }

    SetNotes([newNote,...notes])
    SetActiveId(newNote.id)
  }

  const deletNote = () => {
    const filteredNote = notes.filter(note => note.id !== activeId)

       SetNotes(filteredNote)
    
     if(filteredNote.length > 0){SetActiveId(filteredNote[0].id)}
     else{SetActiveId(null)}
  }

  const activeNote = notes.find(note => note.id === activeId);
  
  const searchNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchText.toLowerCase())
  )
  const updateNotes = (field, value) => {
    SetNotes(notes.map(note => (
      note.id === activeId ? {...note, [field]: value, updatedAt: Date.now()} : note
    )))
  }
  

  return (
    
    <div className='appconatiner'>
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>

            <Sidebar 
            notes={searchNotes} 
            addNote={addNote} 
            SetActiveId={SetActiveId}
            searchText = {searchText}
            SetSearchText = {SetSearchText}
            activeId = {activeId}
            isSidebarOpen={isSidebarOpen}
  setIsSidebarOpen={setIsSidebarOpen}
            />
      </div>
      {isSidebarOpen && (
  <div 
    className="overlay"
    onClick={() => setIsSidebarOpen(false)}
  />
)}

      <div className="editor">
            <NoteEditor activeNote={activeNote} updateNotes={updateNotes} deletNote={deletNote}  setIsSidebarOpen={setIsSidebarOpen} addNote={addNote}/>
      </div>
    </div>
    
     
  
  )
}

export default App;
