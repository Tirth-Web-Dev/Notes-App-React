import NoteList from "./NoteList";

function Sidebar({ notes, addNote, SetActiveId, searchText, SetSearchText, activeId, isSidebarOpen }) {
  return (
    <div className={`sidecontainer ${isSidebarOpen? "open" : ""}`}>

      {/* button */}
      <button type="button" className="addbtn" onClick={addNote}>
        + Add Note
      </button>

      {/* search */}
      <input
        className="search-bar"
        type="search"
        placeholder="Search"
        aria-label="Search"
        value={searchText}
        onChange={(e) => SetSearchText(e.target.value)}
      />

      {/* NoteList */}
          <NoteList notes={notes} SetActiveId={SetActiveId} activeId={activeId} />
      
    </div>
  );
}
export default Sidebar;
