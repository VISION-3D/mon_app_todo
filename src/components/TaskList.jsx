import { useSelector } from "react-redux";
import Task from "./Task";

export default function TaskList() {
  const { list, filter } = useSelector(state => state.tasks);

  // Appliquer le filtre
  const filtered = list.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      {filtered.length > 0 ? (
        filtered.map(task => <Task key={task.id} task={task} />)
      ) : (
        <p style={{ textAlign: "center", color: "#888" }}>Aucune tâche trouvée</p>
      )}
    </div>
  );
}
