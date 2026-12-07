"use client";

import React from "react";

export function ButterflyMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M23.5 21C19 13 8.5 11.5 7 18.5C5.8 24 12.5 27.5 22.5 24.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 21C29 13 39.5 11.5 41 18.5C42.2 24 35.5 27.5 25.5 24.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.8 25.5C14 27 10.5 34.5 16 37.5C19.8 39.6 22.5 34.5 23.5 28"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.2 25.5C34 27 37.5 34.5 32 37.5C28.2 39.6 25.5 34.5 24.5 28"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 16V33M23.5 16C22 11.5 19.5 9.5 17 9M24.5 16C26 11.5 28.5 9.5 31 9"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarFourPoint({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1C12.7 8.4 15.6 11.3 23 12C15.6 12.7 12.7 15.6 12 23C11.3 15.6 8.4 12.7 1 12C8.4 11.3 11.3 8.4 12 1Z" />
    </svg>
  );
}
