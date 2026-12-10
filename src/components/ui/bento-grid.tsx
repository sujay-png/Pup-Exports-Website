import React from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[minmax(190px,auto)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  children,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-2xl border border-[#CCB499] bg-[#FAF6EF] p-5 sm:p-6 shadow-xs transition-all duration-200 hover:shadow-md hover:border-[#C8A15A]/60",
        className,
      )}
    >
      {header}
      <div className="transition-transform duration-200 group-hover/bento:translate-x-1">
        {icon}
        {title && (
          <div className="mt-2 mb-1.5 font-sans font-bold text-[#4A413C]">
            {title}
          </div>
        )}
        {description && (
          <div className="font-sans text-xs sm:text-sm font-normal text-[#4A413C]/80 leading-relaxed">
            {description}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
