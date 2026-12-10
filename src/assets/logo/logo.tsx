import React from "react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://pupexports.com/wp-content/uploads/2024/09/logo_black.svg"
        alt="PUP Exports Logo"
        width={130}
        height={45}
        className="h-9 sm:h-10 w-auto object-contain"
        loading="eager"
      />
    </div>
  );
}
