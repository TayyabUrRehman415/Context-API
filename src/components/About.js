import React,{useContext} from 'react'
import NoteContext from '../context/notes/NotesContext';

export default function About() {
  const context = useContext(NoteContext);

  return (
    <div>
      <h2>This is a About Page</h2>
      <p>Name: {context.state.name}</p>
      <p>Class: {context.state.class}</p>
      <p>Section: {context.state.section}</p>
      <p>Context API is a way to manage state globally in React applications.</p>
      <p>It allows you to share data between components without passing props down manually at every level.</p>
      <p>Context is useful for themes, user authentication, and other global data.</p>
      <p>It helps avoid prop drilling and makes the code cleaner and more maintainable.</p>
      <p>Context API is built into React and is easy to use with createContext and useContext hooks.</p>
      <p>It can be combined with other state management libraries like Redux for more complex applications  or when you need more features.</p>
      <p>Overall, Context API is a powerful tool for managing global state in React applications.</p>
      <p>It simplifies state management and improves code organization.</p>
    </div>
  )
}
