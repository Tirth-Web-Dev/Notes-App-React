import {jsPDF} from "jspdf"

function NoteEditor({activeNote, updateNotes, deletNote, setIsSidebarOpen, addNote}) {
 
  const hadleDownload = () => {
    if(!activeNote) return;
    const doc = new jsPDF;
    
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    const lineHeight = 7;

    let y = margin

    doc.setFontSize(18);
    doc.text(activeNote.title, margin, y);

    y += 12;
    
    doc.setFontSize(12);

    const lines = doc.splitTextToSize(activeNote.content, 170);

    lines.forEach(line => {
      if(y + lineHeight > pageHeight - margin){
        doc.addPage();
        y = margin
      }
      doc.text(line, margin, y);
       y += lineHeight;
    });
    
    
    doc.save(`${activeNote.title || "note"}.pdf`)
  }


  const formatTimeAgo = (time) => {
  const seconds = Math.floor((Date.now() - time) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  return `${days} day ago`;
};

  return (
        
  <div key={activeNote?.id} className="editorcontainer fade-in">
    <button 
  className="hamburger"
  onClick={() => setIsSidebarOpen(true)}
>
  ☰
</button>

    {!activeNote ? (
      <center><h4>No Notes</h4>
       {/* button */}
      <button type="button" className="addbtn" onClick={addNote}>
        + Add Note
      </button></center>
    ) : (
      /* This Fragment wraps everything below into a single parent */
      <> 
        <div className="title-delete-download">
          <input
            type="text"
            className="title-input"
            placeholder="TITLE"
            value={activeNote.title}
            onChange={(e) => updateNotes("title", e.target.value)}
          />
          <div className="buttons-editor">
 <button type="button" className="delet-btn" onClick={deletNote}>
             <i className="fa-solid fa-trash"></i>
          </button>
          <button type="button" className="doenload-btn" onClick={hadleDownload}>
             <i className="fa-solid fa-download"></i>
          </button>
          </div>
         
        </div>

        <textarea
          className="content"
          placeholder="Write your note here..."
          value={activeNote.content}
          onChange={(e) => updateNotes("content", e.target.value)}
        />

        <small className="edited">
          Saved • Edited {formatTimeAgo(activeNote.updatedAt)}
        </small>
      </>
    )}
  </div>
);
}
export default NoteEditor;
