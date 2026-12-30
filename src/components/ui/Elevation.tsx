// Building elevations for the eight sector entries. All share one ground line.
import type { sectors } from "@/content/practice";
type Sector = (typeof sectors)[number][0];

function Grid({
  x,
  y,
  w,
  h,
  columns,
  rows,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  columns: number;
  rows: number;
}) {
  return (
    <g strokeWidth=".9">
      <rect x={x} y={y} width={w} height={h} />
      {Array.from({ length: columns - 1 }, (_, i) => (
        <path d={`M${x + (w * (i + 1)) / columns} ${y}v${h}`} key={"x" + i} />
      ))}
      {Array.from({ length: rows - 1 }, (_, i) => (
        <path d={`M${x} ${y + (h * (i + 1)) / rows}h${w}`} key={"y" + i} />
      ))}
    </g>
  );
}

const elevations: Record<Sector, React.ReactNode> = {
  Commercial: (
    <>
      <path d="M15 66V27L57 12V66M57 24H83V66M21 66V32L51 21V66M28 30V66M36 27V66M44 24V66M21 44L51 37M21 55L51 51" />
      <Grid x={62} y={29} w={16} h={37} columns={3} rows={5} />
    </>
  ),
  Healthcare: (
    <>
      <path d="M7 66V36H36V22H64V36H93V66M36 36V66M64 36V66M33 49H67V53H33ZM42 66V53M58 66V53M50 66V53" />
      <Grid x={12} y={41} w={19} h={19} columns={3} rows={2} />
      <Grid x={69} y={41} w={19} h={19} columns={3} rows={2} />
      <path d="M50 28V42M43 35H57" strokeWidth="3" />
    </>
  ),
  Hospitals: (
    <>
      <path d="M8 66V42H24V15H76V42H92V66M24 42V66M76 42V66M33 66V56H67V66M29 56V52H71V56ZM42 66V56M58 66V56M50 56V66M38 15V10H62V15" />
      <Grid x={29} y={21} w={42} h={26} columns={7} rows={4} />
      {[12, 80].map((x) => (
        <Grid key={x} x={x} y={47} w={8} h={13} columns={2} rows={2} />
      ))}
    </>
  ),
  "Mixed Use": (
    <>
      <path d="M6 66V48H17V19H45V48H94V66M17 48H45M53 48V8H80V48M53 13H80M6 53H94" />
      <Grid x={22} y={24} w={18} h={24} columns={3} rows={3} />
      <Grid x={58} y={18} w={17} h={30} columns={4} rows={5} />
      <Grid x={12} y={53} w={76} h={13} columns={8} rows={1} />
    </>
  ),
  Housing: (
    <>
      <path d="M7 66V43L32 24L57 43V66M3 42L32 20L61 42M51 34L68 21L97 43M56 36L68 27L92 45V66M25 66V46H39V66M11 47H20V57H11ZM44 47H53V57H44ZM30 34H34V38H30Z" />
      <Grid x={65} y={46} w={19} h={12} columns={3} rows={1} />
    </>
  ),
  Temples: (
    <>
      <path d="M7 66V62H93V66M11 62V46H89V62M7 46L19 36L31 46M69 46L81 36L93 46M19 36V30M81 36V30M31 62V41H69V62M27 41H73L68 36H32ZM33 36Q42 27 45 12H55Q58 27 67 36M43 12L50 6L57 12ZM50 6V2M42 62V50Q50 38 58 50V62M39 29H61M42 23H58M44 17H56M16 62V50H22V62M78 62V50H84V62M35 47V60M65 47V60" />
    </>
  ),
  Hotels: (
    <>
      <path d="M14 66V16H86V66M10 16H90V12H10ZM32 66V54H68V66M29 54V50H71V54M41 54V66M50 54V66M59 54V66" />
      {[0, 1, 2].map((i) => (
        <Grid
          key={i}
          x={19}
          y={21 + i * 10}
          w={62}
          h={6}
          columns={8}
          rows={1}
        />
      ))}
      <path d="M19 52H26V60H19ZM74 52H81V60H74Z" />
    </>
  ),
  Institutions: (
    <>
      <path d="M5 66V62H95V66M9 62V58H91V62M12 58V32H88V58M9 32H91V28H9ZM5 28L50 10L95 28ZM23 25L50 15L77 25Z" />
      {[16, 28, 40, 56, 68, 80].map((x) => (
        <path key={x} d={`M${x} 32v26h4V32M${x - 2} 36h8M${x - 2} 54h8`} />
      ))}
    </>
  ),
};
export function Elevation({ sector }: { sector: Sector }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 76"
      className="w-20 sm:w-24 transition-transform duration-500 ease-draw group-hover:-translate-y-1"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      fill="none"
    >
      {elevations[sector]}
      <path d="M0 66H100M19 70H53M60 70H83" strokeWidth=".9" />
    </svg>
  );
}
