function NoteItem({note, SetActiveId, activeId}){
   const isActive = note.id === activeId;
 return(
   <>
    <li className={`list-item ${isActive ? "active-note" : ""}`} onClick={() => SetActiveId(note.id)} >
      <h5 className="note-title">{note.title.trim() || "Untitled"}</h5>
      <p className="note-preview">{note.content.trim() || "No content to show"}</p> 
      </li>
   
      </>
 )
}
export default NoteItem;