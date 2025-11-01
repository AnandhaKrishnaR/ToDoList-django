import React from "react";

function AddTask({ newTask, setNewTask, addTask }) {
  return (
    <div>
      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter a new task"
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default AddTask;
