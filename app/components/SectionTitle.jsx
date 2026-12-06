export default function SectionTitle({ children, id }) {
  return (
    <div className="st" id={id}>
      <h2>{children}</h2>
    </div>
  );
}
