import type { ComponentProps } from "react";

// The one pressable button. `variant` is what it says, `size` is its shape.
// - primary: the brand blue with a clearly darker lower edge that presses flat.
// - neutral: the same press for secondary actions, on a plain surface.
// - accent: the same press in a Home card's own colour (--card-accent), with the
//   edge darkened from that colour so it reads on any card.
// - default is a labelled button; icon and icon-lg are square, for a lone icon.
// No outline: the darker lower edge alone does the work, in light and dark.
// Add new blue buttons here rather than restyling a <button> by hand.
const VARIANTS = {
  primary: "bg-brand text-white shadow-[0_4px_0_var(--color-brand-deep)] hover:bg-brand-soft",
  accent:
    "bg-accent text-white shadow-[0_4px_0_color-mix(in_srgb,rgb(var(--card-accent))_75%,black)] hover:brightness-110",
  neutral:
    "border border-[#b8b2a8] bg-white text-neutral-800 shadow-[0_4px_0_#d8d4cd] hover:brightness-110 dark:border-[#666] dark:bg-[#262626] dark:text-night-ink dark:shadow-[0_4px_0_#3d3d3d]",
};

const SIZES = {
  default: "rounded-[14px] px-4",
  icon: "grid size-10 flex-none place-items-center rounded-xl",
  "icon-lg": "grid size-14 flex-none place-items-center rounded-2xl",
};

type ButtonProps = ComponentProps<"button"> & { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES };

export function Button({ variant = "primary", size = "default", className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      data-cuelume-press="pulse"
      data-cuelume-release="release"
      className={`relative font-medium transition-[transform,filter,box-shadow] duration-75 hover:-translate-y-0.5 active:translate-y-1 active:shadow-none disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
