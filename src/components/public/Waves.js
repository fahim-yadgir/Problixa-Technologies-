const colors = ["#B97655", "#899184", "#F1D3BF", "#A49C90"];
const wave = "M0 60 " + "q150 -55 300 0 t300 0 ".repeat(8);

export default function Waves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {colors.map((color, i) => (
        <svg key={color} className="drift absolute left-0 h-32 w-[4800px]" viewBox="0 0 4800 120"
          style={{ top: `${12 + i * 21}%`, animationDuration: `${22 + i * 9}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
          <path d={wave} fill="none" stroke={color} strokeWidth="2" opacity="0.45" />
        </svg>
      ))}
    </div>
  );
}