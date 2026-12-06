/** Use a fixed icon instead of an arrow glyph that iOS can render as emoji. */
export function DiagonalArrow({ size = "1em" }: { size?: number | string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 16 16"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      style={{ verticalAlign: "-.12em" }}>
      <path d="M3 13 13 3M6 3h7v7" />
    </svg>
  );
}
