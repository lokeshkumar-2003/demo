import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onComplete, onDelete }) => {
  return (
    <ul className="list-group">
      {tasks?.map((task, i) => (
        <TaskItem
          key={i}
          index={i}
          task={task?.title}
          isComplete={task?.isComplete}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TaskList;
