import React from "react";
import {
  Backpack,
  Camera,
  Coffee,
  Footprints,
  Glasses,
  Headphones,
  LampDesk,
  Package,
  Shirt,
  Smartphone,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { ProductIconName } from "@/types/product";

const ICON_MAP: Record<ProductIconName, LucideIcon> = {
  Footprints,
  Headphones,
  Backpack,
  Watch,
  Glasses,
  Camera,
  Shirt,
  Smartphone,
  LampDesk,
  Coffee,
};

interface ProductIconProps {
  icon: ProductIconName;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProductIconProps["size"]>, string> = {
  sm: "w-7 h-7",
  md: "w-16 h-16",
  lg: "w-28 h-28 sm:w-32 sm:h-32",
};

export function ProductIcon({
  icon,
  size = "md",
  className = "",
}: ProductIconProps) {
  const IconComponent = ICON_MAP[icon] ?? Package;
  return (
    <IconComponent
      strokeWidth={1.5}
      aria-hidden="true"
      className={`${SIZE_CLASSES[size]} text-[#0758A8] ${className}`}
    />
  );
}
