// Formats a total minute count into a zero-padded HH:MM string.
// Extracted so both App and MaterialCard reuse one formatter without duplicating logic.
export default function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
