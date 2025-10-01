const TaskItem = ({ task, index, onComplete, isComplete, onDelete }) => {
  return (
    <li
      className={`list-group-item d-flex justify-content-between align-items-center `}
    >
      <p className={`${isComplete ? "text-decoration-line-through" : ""} m-0`}>
        {task}
      </p>
      <div className="d-flex gap-2">
        <button
          className="btn btn-success btn-sm "
          onClick={() => onComplete(index)}
        >
          Complete
        </button>

        <button
          className="btn btn-danger btn-sm "
          onClick={() => onDelete(index)}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
