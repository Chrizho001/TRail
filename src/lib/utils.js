// Minimal `cn` utility (like clsx) used by the Button component.
// It flattens arrays and ignores falsy values.
export function cn(...inputs) {
  return inputs
    .flat(Infinity)
    .filter(Boolean)
    .map((i) => (typeof i === "object" ? Object.keys(i).filter((k) => i[k]).join(" ") : i))
    .join(" ");
}