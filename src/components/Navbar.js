import React,{useState} from 'react'
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const openMenu = () => {
    setIsOpen(true);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  const handleLinkClick = () => {
    if (isOpen=== true) {
      closeMenu();
    } else {
      openMenu();
    }

  };
  return (
    <div>
      <nav className="grid grid-cols-12 bg-gray-800 p-4 items-center justify-around sticky gap-4">
        <div className="col-span-6 sm:col-span-6 px-5 text-white text-lg font-bold">
          My Text Utils
        </div>
        <button className="sm:hidden items-center bg-blue-500 text-white px-14 py-2 rounded hover:bg-blue-600" onClick={handleLinkClick} type='menu' >
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
            <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
          </svg>
        </button>
        <div className={`sm:block ${isOpen ? 'block' : 'hidden'} sm:col-span-6 col-span-12 p-4 bg-gray-700 sm:bg-gray-800  rounded`}>
          <ul className="flex sm:flex-row sm:space-x-10 flex-col space-y-2 sm:space-y-0">
            <li><Link to="/" className="text-gray-300 hover:text-white" onClick={handleLinkClick}>Home</Link></li>
            {/* <li><a href="/" className="text-gray-300 hover:text-white" onClick={handleLinkClick}>Home</a></li> */}
            <li><Link to="/about" className="text-gray-300 hover:text-white" onClick={handleLinkClick}>About</Link></li>
          </ul>
        </div>
        {/* <div className="col-span-12 sm:col-span-6 text-right">
          <input type='switch' className='text-white'/>
        </div> */}
      </nav>
    </div>
  )
}
