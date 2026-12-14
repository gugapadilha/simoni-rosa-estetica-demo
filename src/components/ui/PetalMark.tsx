import type { SVGProps } from "react";

/**
 * Round petal mark drawn for this demo, in the spirit of the floral circle in
 * her logo (four overlapping loops inside a ring). Not her logo file: swap for
 * her SVG once she sends it (see ASSETS.md).
 */
export function PetalMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden focusable="false" {...props}>
      <circle cx="50" cy="50" r="46" strokeWidth="2.2" />
      <g strokeWidth="2.6">
        <circle cx="50" cy="38" r="15" />
        <circle cx="62" cy="50" r="15" />
        <circle cx="50" cy="62" r="15" />
        <circle cx="38" cy="50" r="15" />
      </g>
      <circle cx="50" cy="50" r="4" strokeWidth="2.2" />
    </svg>
  );
}
