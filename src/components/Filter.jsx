import { useDispatch } from "react-redux";
import { setFilter } from "../store";

export default function Filter() {
  const dispatch = useDispatch();

  return (
    <div className="filter-buttons">
      <button onClick={() => dispatch(setFilter("all"))}>Toutes</button>
      <button onClick={() => dispatch(setFilter("done"))}>Effectuées</button>
      <button onClick={() => dispatch(setFilter("notDone"))}>Non effectuées</button>
    </div>
  );
}
