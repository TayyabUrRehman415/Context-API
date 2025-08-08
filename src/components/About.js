import React,{useContext,useEffect} from 'react'
import NoteContext from '../context/notes/NoteContext';

export default function About() {
  const context = useContext(NoteContext);
  useEffect(() => {
    context.update();
    // eslint-disable-next-line 
  }, [context]);

  return (
    <div>
      <h2>This is a About Page</h2>
      <p>Name: {context.state.name}</p>
      <p>Class: {context.state.class}</p>
      <p>Section: {context.state.section}</p>
    </div>
  )
}
