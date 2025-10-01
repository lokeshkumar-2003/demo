import React, { useState } from "react";
import TaskItem from "./components/TaskItem";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
const TodoApp = () => {
  const [title, setTitle] = useState("");

  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (title.trim() === "") return;
    const newTask = { title: title, isComplete: false };
    setTasks((prevTask) => [...prevTask, newTask]);
    setTitle("");
  };

  const onComplete = (index) => {
    setTasks((prevTasks) => {
      const updatedTasks = prevTasks.map((task, i) =>
        i === index ? { ...task, isComplete: !task.isComplete } : task
      );

      return updatedTasks;
    });
  };

  const onDelete = (index) => {
    setTasks((prevTasks) => {
      const updatedTask = prevTasks.filter(
        (task, existIndex) => existIndex !== index
      );
      return updatedTask;
    });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">To-Do List</h2>
      <TaskInput setTitle={setTitle} addTask={addTask} title={title} />
      <TaskList tasks={tasks} onComplete={onComplete} onDelete={onDelete} />
    </div>
  );
};

export default TodoApp;
