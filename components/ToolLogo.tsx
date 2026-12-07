// A letter tile in a colour picked from the tool's id. We don't use tools' own logos
// (they're trademarks and would need downloading). White text passes AA on every colour.
const COLOURS = ["#2F6B4F", "#6A4FE0", "#3563D9", "#A1366E", "#0E7A60", "#B5573A", "#1F5FBF", "#B83D63", "#176F80", "#C2410C", "#7A2BC4"];

function colourFor(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLOURS[h % COLOURS.length];
}

export function ToolLogo({ id, name, size = 44 }: { id: string; name: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="display flex flex-none items-center justify-center text-white"
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.28), background: colourFor(id), fontSize: Math.round(size * 0.42) }}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
