import { cn } from "@/lib/utils/cn";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  containerClassName?: string;
}

export default function Section({
  as: Tag = "section",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <Tag className={cn("w-full", className)} {...props}>
      <div className={cn("max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20", containerClassName)}>
        {children}
      </div>
    </Tag>
  );
}
