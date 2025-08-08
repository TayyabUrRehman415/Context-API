import react from "react";
import NoteContext from "./NotesContext";

const NoteState = (props) => {
    const state = {
        "name": "Tayyab",
        "class": "5th",
        "section": "A"
    }
  return (
    <NoteContext.Provider value={{state}}>
      {props.children}
    </NoteContext.Provider>
  );
}

export default NoteState;
