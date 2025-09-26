import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <h1> Mon Application ToDo avec Redux</h1>
      <AddTask />
      <Filter />
      <TaskList />
    </div>
  );
}
