// import React,{useState} from 'react'
import React from 'react'
import ToDoTask from './ToDoTask';

export default function Home() {
  // const [text, setText] = useState("");
  // const handleUpClick = ()=>{
  //   let newText = text.toUpperCase();
  //   setText(newText);
  //   alert("Converted to Uppercase");
  // }
  // const handleLowerClick = ()=>{
  //   let newText = text.toLowerCase();
  //   setText(newText);
  //   alert("Converted to Lowercase");
  // }
  // const handleOnChange = (event)=>{
  //   setText(event.target.value);
  // }
  // const handleClearTextClick = ()=>{
  //   let newText="";
  //   setText(newText);
  //   alert("Text Cleared");
  // }
  return (
    <>
      {/* <div> */}
        {/* <h2>This is a Home Page</h2>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5'>
          <textarea className='col-span-12 mx-auto w-5/6 border-4 border-black p-2'  placeholder='Enter a text here' value={text} onChange={handleOnChange} id="myBox" rows="5"></textarea>
          <button disabled={text.length===0} className='col-span-2 col-start-2 px-5 py-3 bg-blue-500 text-white rounded-xl mx-5 my-2' onClick={handleLowerClick} >Convert to Lowercase</button>
          <button disabled={text.length===0} className='col-span-2 px-5 py-3 bg-blue-500 text-white rounded-xl mx-5 my-2' onClick={handleUpClick} >Convert to Uppercase</button>
          <button disabled={text.length===0} className='col-span-1 px-5 py-3 bg-blue-500 text-white rounded-xl mx-5 my-2' onClick={handleClearTextClick} >Clear</button>
        </div>
        <div className='mx-5 my-2'>
          <h2 className='text-2xl font-bold'>Your Text Summary</h2>
          <p className='text-lg'>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
          <p className='text-lg'>Estimated reading time: {0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} minutes</p>
          <h2 className='text-2xl font-bold'>Preview</h2>
          <p className='text-lg'>{text.length>0?text:"Enter something in the textbox above to preview it here."}</p>
        </div>
      </div> */}
      <ToDoTask />
    </>
  )
}
