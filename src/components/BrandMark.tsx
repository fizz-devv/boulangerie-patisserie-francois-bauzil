import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.35"
      />
      {/* Stylized wheat stalk inspired by the Mirepoix storefront crest */}
      <path
        d="M20 31V10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 12C17.2 12 15.6 10.6 15.2 9C17.8 9 19.6 10.2 20 12Z"
        fill="currentColor"
      />
      <path
        d="M20 12C22.8 12 24.4 10.6 24.8 9C22.2 9 20.4 10.2 20 12Z"
        fill="currentColor"
      />
      <path
        d="M20 17.5C16.8 17.4 14.8 15.8 14.2 13.8C17.1 13.8 19.3 15.2 20 17.5Z"
        fill="currentColor"
      />
      <path
        d="M20 17.5C23.2 17.4 25.2 15.8 25.8 13.8C22.9 13.8 20.7 15.2 20 17.5Z"
        fill="currentColor"
      />
      <path
        d="M20 23.2C16.5 23 14.5 21.3 14 19.2C17 19.2 19.3 20.7 20 23.2Z"
        fill="currentColor"
      />
      <path
        d="M20 23.2C23.5 23 25.5 21.3 26 19.2C23 19.2 20.7 20.7 20 23.2Z"
        fill="currentColor"
      />
      <path
        d="M12 27.5C14.8 28.8 17.4 29.2 20 29.2C22.6 29.2 25.2 28.8 28 27.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}
