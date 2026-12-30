// A small elevation inspired by the Howrah Bridge.
export function Bridge() {
  return (
    <svg
      viewBox="0 0 212 46"
      fill="none"
      stroke="currentColor"
      strokeWidth=".9"
      strokeLinejoin="round"
      aria-hidden="true"
      className="studio-bridge h-auto w-[clamp(70px,21vw,136px)] shrink-0 lg:w-[clamp(130px,12vw,200px)]"
    >
      <g id="truss">
        <path pathLength="1" d="M5 32L46 5H52L92 22H106M5 32L46 9H52L92 24H106M5 30L46 5L52 32L46 32L52 5L56 32L46 5L42 32M5 32H106M8 32L13 28L16 32L19 24L23 32L26 21L30 32L33 17L37 32L41 12L43 32M52 10L61 32L64 14L71 32L74 18L82 32L86 22L92 32L96 24L101 32L106 24" />
        <path
          pathLength="1" strokeWidth=".5"
          d="M13 32V28M19 32V24M26 32V21M33 32V17M41 32V12M64 32V14M74 32V18M86 32V22M96 32V24"
        />
        <path pathLength="1" d="M0 34H106M44 35H55V39H44ZM15 39H62M67 39H81M34 42H55M7 42H26" />
      </g>
      <use href="#truss" transform="translate(212 0) scale(-1 1)" />
      <path pathLength="1" d="M90 41H124M102 38H118" />
    </svg>
  );
}

