
import React,{useState} from 'react';
import NoteContext from "./NoteContext";

const NoteState = (props) => {
    const s1 = {
        "name": "Tayyab",
        "class": "5th",
        "section": "A"
    }
    const [state,setState] = useState(s1);
    const update = () => {
        setTimeout(() => {
            setState({
                "name": "Faran",
                "class": "6th",
                "section": "B"
            });
        }, 10000);
    }
    
    const [task, setTask] = useState("");
    const [description, setDescription] = useState("");
    const [btnTask, setBtnTask] = useState("Incomplete");
    const [addedTask, setAddedTask] = useState([]);
    const [completeTask, setCompleteTask] = useState([]);

    const handleTaskChange = (event) => {
        setTask(event.target.value);
    }
    const handleDescriptionChange = (event) => {
      setDescription(event.target.value);
    }

    const handleAddTask = () => {
      if (task && description) {
        setAddedTask([...addedTask,{ task, description , btnTask }]);
        // handleTask(); // Save to state
        setTask("");
        setDescription("");
        alert("Task added successfully!");
      } else {
        alert("Please fill in both fields.");
      }
    }
    const handleDelete = (index) => {
      // console.log("Deleting task at index:", index);
      const newTasks = addedTask.filter((_, idx) => idx !== index);
      setAddedTask(newTasks);
    }
    const handleCompleteDelete = (index) => {
      console.log("Deleting task at index:", index);
      const deleteInComplete1 = addedTask.filter((_, idx) => idx !== index);
      const deleteInComplete2 = completeTask.filter((_, idx) => idx !== index);
      setAddedTask(deleteInComplete1);
      setCompleteTask(deleteInComplete2);
    }
    const taskComplete = (index) => {
      // console.log("Task completed at index:", index);
      setAddedTask(
        addedTask.map((t, idx) =>
          idx === index ? { ...t, btnTask: "Complete" } : t
        )
      );
    const completedTask = addedTask[index];
    setCompleteTask([...completeTask, completedTask]);
      console.log("Completed Task:", completeTask);

    }

  return (
    <NoteContext.Provider value={{state, update,task, setTask, description, setDescription, addedTask, setAddedTask, handleTaskChange, handleDescriptionChange, handleAddTask, handleDelete, btnTask, setBtnTask, taskComplete, handleCompleteDelete}}>
      {props.children}
    </NoteContext.Provider>
  );
}

export default NoteState;
