import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store";

export default function AddTask() {
  const [text, setText] = useState(""); // état local du champ texte
  const dispatch = useDispatch(); // hook Redux pour envoyer les actions

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTask(text)); // ajouter la tâche dans Redux
      setText(""); // réinitialiser le champ
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "15px 0" }}>
      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}
