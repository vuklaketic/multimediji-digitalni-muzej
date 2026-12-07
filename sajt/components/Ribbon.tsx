import data from "@/data/exhibits.json";

export default function Ribbon() {
  return (
    <div className="ribbon">
      <div className="wrap ribbon-in mono">
        {data.ribbon.map((r, i) => (
          <span key={r} className={i === 0 ? "acc" : "dim"}>{r}</span>
        ))}
      </div>
    </div>
  );
}
