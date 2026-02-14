import NoteItem from "./NoteItem";

function NoteList({ notes, SetActiveId, activeId }){
 return(
    <ul className="list-container">
       {notes.length === 0 ? (
        <p><i>No notes here</i></p>
       ) : (
          notes.map(note => (
            
            <NoteItem key={note.id} note={note} SetActiveId={SetActiveId} activeId={activeId} />
        ))
       )}
       
    </ul>
 )
}
export default NoteList;