// import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import NoteState from './context/notes/NoteState';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import About from './components/About';
// import NoPage from './components/NoPage';

function App() {

  return (
    <NoteState>
      <Router>
        <Navbar />
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            {/* <Route path="*" element={<NoPage/>} /> */}
          </Routes>
        </Router>
    </NoteState>
  );
}

export default App;
