import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../store";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false); // mode édition
  const [newDesc, setNewDesc] = useState(task.description); // texte temporaire

  return (
    <div className="task">
      {/* Checkbox pour cocher/décocher */}
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button onClick={() => {
            dispatch(editTask({ id: task.id, newDescription: newDesc }));
            setIsEditing(false);
          }}>Valider</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
        </>
      )}
    </div>
  );
}
