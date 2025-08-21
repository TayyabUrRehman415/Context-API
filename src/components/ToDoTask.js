import React, { useContext} from 'react'
// import React, { useState} from 'react'
import NoteContext from '../context/notes/NoteContext';



export default function ToDoTask() {
    const context = useContext(NoteContext);
    // const [btnTask, setBtnTask] = useState("Incomplete");
    // const taskComplete = (index) => {
    //     console.log("Task completed at index:", index);
    //     setBtnTask("Complete");

    // }
    
    
        // const [task, setTask] = useState("");
        // const [description, setDescription] = useState("");
        // const [addedTask, setAddedTask] = useState([]); // State for displaying the added task
    
        // const handleTaskChange = (event) => {
        //     setTask(event.target.value);
        // }
        // const handleDescriptionChange = (event) => {
        //   setDescription(event.target.value);
        // }
    
        // const handleAddTask = () => {
        //   if (task && description) {
        //     setAddedTask([...addedTask,{ task, description }]);
        //     // handleTask(); // Save to state
        //     setTask("");
        //     setDescription("");
        //     alert("Task added successfully!");
        //   } else {
        //     alert("Please fill in both fields.");
        //   }
        // }
        // const handleDelete = (index) => {
        //   console.log("Deleting task at index:", index);
        //   const newTasks = addedTask.filter((_, idx) => idx !== index);
        //   setAddedTask(newTasks);
        // }

    return (

        // <div className='bg-gray-400 min-h-screen p-5'>
        //     <h1 className='text-4xl text-center font-bold mx-auto mt-5'>My Todos</h1>
        //     <div className='grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5'>
        //         <h2 className='text-2xl font-bold mx-auto justify-center'>Tasks</h2>
        //         <div className='col-span-12 grid grid-cols-8 p-2'>
        //             <div className='col-span-3 text-lg'>
        //                 <label className='mr-2'>To Do Task:</label>
        //                 <input type="text" onChange={handleTaskChange} id='toDoTask' name='toDoTask' value={task} className='border-2 border-gray-300 p-1 rounded-lg' />
        //             </div>
        //             <div className='col-span-3 text-lg'>
        //                 <label className='mr-2'>Description:
        //                     <input type="text" onChange={handleDescriptionChange} id='toDoDescription' name='toDoDescription' value={description} className='border-2 max-w-96 mx-4 border-gray-300 p-1 rounded-lg' />
        //                 </label>
        //             </div>
        //             <div className='col-span-2 text-lg'>
        //                 <button disabled={task.length===0&&description.length===0} className='col-span-1 px-5 py-2 bg-blue-500 text-white rounded-lg mx-2 mt-2' onClick={handleAddTask}>Add Task</button>
        //             </div>
        //         </div>
        //     </div>
        //     <div className='mx-5 my-2'>
        //         <button className='px-5 py-2 bg-green-500 text-white rounded-lg mx-2 mt-2'>ToDo</button>
        //         <button className='px-5 py-2 bg-green-500 text-white rounded-lg mx-2 mt-2'>Complete</button>
        //     </div>

        //     {addedTask.map((t, idx) =>(
        //         <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5 p-5 w-5/6 mx-auto bg-teal-500 rounded-lg shadow-md">
        //             <div className='col-span-1 md:col-span-10 text-lg'>
        //                 <h1 className='text-3xl font-bolder'>Task {idx + 1}:</h1>
        //                 <h2 className='text-xl font-semibold'>{t.task}</h2>
        //                 <p className='texl-md '>{t.description}</p>
        //             </div>
        //             <button className='px-5 py-2 bg-red-500 text-white rounded-lg mx-2 mt-2' onClick={() => handleDelete(idx)}>Delete</button>
        //         </div>
        //     ))}
        // </div>



        <div className='bg-gray-400 min-h-screen p-5'>
            <h1 className='text-4xl text-center font-bold mx-auto mt-5'>My Todos</h1>
            <div className='grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5'>
                <h2 className='text-2xl font-bold mx-auto justify-center'>Tasks</h2>
                <div className='col-span-12 grid grid-cols-8 p-2'>
                    <div className='col-span-3 text-lg'>
                        <label className='mr-2'>To Do Task:</label>
                        <input type="text" onChange={context.handleTaskChange} id='toDoTask' name='toDoTask' value={context.task} className='border-2 border-gray-300 p-1 rounded-lg' />
                    </div>
                    <div className='col-span-3 text-lg'>
                        <label className='mr-2'>Description:
                            <input type="text" onChange={context.handleDescriptionChange} id='toDoDescription' name='toDoDescription' value={context.description} className='border-2 max-w-96 mx-4 border-gray-300 p-1 rounded-lg' />
                        </label>
                    </div>
                    <div className='col-span-2 text-lg'>
                        <button disabled={context.task.length===0&&context.description.length===0} className='col-span-1 px-5 py-2 bg-blue-500 text-white rounded-lg mx-2 mt-2' onClick={context.handleAddTask}>Add Task</button>
                    </div>
                </div>
            </div>
            {/* <div className='mx-5 my-2'>
                <button className='px-5 py-2 bg-green-500 text-white rounded-lg mx-2 mt-2'>ToDo</button>
                <button className='px-5 py-2 bg-green-500 text-white rounded-lg mx-2 mt-2' onClick={
                    context.completeTask.map((ta, indx) =>(
                <div key={indx} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5 p-5 w-5/6 mx-auto bg-teal-500 rounded-lg shadow-md">
                    <div className='col-span-1 md:col-span-9 text-lg'>
                        <h1 className='text-3xl font-extrabold'>Task {indx + 1}:</h1>
                        <h2 className='text-xl font-semibold'>{ta.task}</h2>
                        <p className='texl-md '>{ta.description}</p>
                    </div>
                    <button className='px-3 py-2 bg-red-500 text-white rounded-lg mx-2 mt-2' onClick={() => context.handleCompleteDelete(indx)}>Delete</button>
                </div>
            ))}>Complete</button>
            </div> */}

            {context.addedTask.map((t, idx) =>(
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-5 p-5 w-5/6 mx-auto bg-teal-500 rounded-lg shadow-md">
                    <div className='col-span-1 md:col-span-9 text-lg'>
                        <h1 className='text-3xl font-extrabold'>Task {idx + 1}:</h1>
                        <h2 className='text-xl font-semibold'>{t.task}</h2>
                        <p className='texl-md '>{t.description}</p>
                    </div>
                    <button className='px-3 py-2 bg-red-500 text-white rounded-lg mx-2 mt-2' onClick={() => context.handleDelete(idx)}>Delete</button>
                    <button className={`col-span-2 px-5 py-2 ${t.btnTask==='Incomplete'?"bg-red-500":"bg-green-700"} text-white rounded-lg mx-2 mt-2`}  disabled={t.btnTask==='Complete'} onClick={() => context.taskComplete(idx)} >{t.btnTask}</button>
                </div>
            ))}
        </div>
    )
}