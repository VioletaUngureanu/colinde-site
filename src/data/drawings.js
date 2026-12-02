// Maps a category id to its decorative drawing.
// To add art for a section: drop a transparent PNG in /public/images/ and add
// an entry here. `shape` controls layout in the sticky bottom band:
//   "wide" -> one full-width image centered in the band
//   "tall" -> two copies, one bottom-left and one bottom-right of the lyrics
// Sections with no entry show the dashed-line placeholder.
export const drawings = {
  sezatoare: { src: "/images/sezatoare.png", shape: "wide" },
  "colinda-de-june-si-de-petit": { src: "/images/petit.png", shape: "tall" },
};
