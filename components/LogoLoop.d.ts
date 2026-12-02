import type { CSSProperties, ReactNode } from "react";

export interface LogoLoopItem {
  node?: ReactNode;
  src?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt?: string;
  title?: string;
  ariaLabel?: string;
  href?: string;
  hoverColor?: string;
  [key: string]: unknown;
}

declare function LogoLoop(props: {
  logos: LogoLoopItem[];
  speed?: number;
  direction?: "left" | "right";
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  layout?: string;
  className?: string;
  style?: CSSProperties;
}): ReactNode;

export default LogoLoop;
