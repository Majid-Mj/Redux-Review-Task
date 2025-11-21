import { useSelector } from "react-redux";

export default function Text() {
  const todos = useSelector((state) => state.todos.list);

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>{t.text}</li>
      ))}
    </ul>
  );
}
