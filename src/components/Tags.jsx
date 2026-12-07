export default function Tags({ items, small }) {
  return (
    <ul className={`tag-list${small ? " tag-list-sm" : ""}`}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
