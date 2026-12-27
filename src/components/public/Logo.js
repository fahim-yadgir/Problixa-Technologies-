import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center">
      <svg
        viewBox="0 0 640 192"
        className="h-12 w-auto"
        role="img"
        aria-label="Problixa Technologies"
      >
        <rect width="192" height="192" rx="12" fill="#141414" />
        <path
          d="M48 40h72v24H48zM48 104h72v24H48zM48 136h28v24H48zM48 72h28v24H48z"
          fill="#F5F1E8"
        />
        <path d="M120 40a44 44 0 0 1 0 88v-24a20 20 0 0 0 0-40z" fill="#FF4D2E" />
        <text x="228" y="108" fontSize="104" fontWeight="800" fill="#141414"
          textLength="400" lengthAdjust="spacingAndGlyphs">
          Problixa
        </text>
        <text x="232" y="168" fontSize="42" fontWeight="600" fill="#B3280F"
          textLength="392" lengthAdjust="spacing">
          TECHNOLOGIES
        </text>
      </svg>
    </Link>
  );
}