/**
 * Tactile Glass — Complete TypeScript Definitions
 * Material 3 Expressive × iOS Fluid Optics Design System
 * Production CDN: https://cdn.getmach.cloud/tactile-glass.css & .js
 */

export type SurfaceMode = "tactile" | "frosted" | "refracted" | "solid";
export type TactileHue = "blue" | "green" | "violet" | "coral" | "crimson";
export type HapticProfile = "gentle" | "balanced" | "crisp";

export interface HapticRecipe {
  label: string;
  steps: number;
  minOn?: number;
  maxOn?: number;
  curve: (t: number) => number;
}

export interface SheetOptions {
  surface?: SurfaceMode;
  grab?: boolean;
  maxWidth?: number;
  fromTop?: boolean;
  onReady?: (bodyEl: HTMLElement, sheetEl: HTMLElement) => void;
}

export interface SheetEngine {
  open: (source: HTMLElement | null, html: string, options?: SheetOptions) => void;
  close: () => void;
  expand: () => void;
  fit: () => void;
}

export interface TactileHapticsEngine {
  enabled: boolean;
  audioPreview: boolean;
  profile: HapticProfile;
  intensity: number;
  recipes: Record<string, HapticRecipe>;
  compile: (name: string) => number[];
  play: (
    name: string,
    overrideOpts?: {
      profile?: HapticProfile;
      intensity?: number;
      vibrate?: boolean;
      audio?: boolean;
    }
  ) => number[];
  scrub: (velocity?: number) => void;
}

export type ExpressiveThumbMode =
  | "line"
  | "morph"
  | "circle"
  | "clover4"
  | "cookie6"
  | "cookie9"
  | "cookie12"
  | "sunny"
  | "softBurst"
  | "diamond"
  | "arch"
  | "heart";

export interface EnhanceRangeOptions {
  /** Tactile Color hex rendered with crisp refracted glass across track & thumb */
  hex?: string;
  /** `"line"` (default pill), any M3E shape name, or `"morph"` to spin-morph across `shapes` */
  thumb?: ExpressiveThumbMode;
  /** Shape sequence used when `thumb: "morph"` */
  shapes?: string[];
  /** Visual diameter of shape handle in px */
  thumbSize?: number;
  /** Peak wave amplitude in px (0 = flat track) */
  amplitude?: number;
  /** Peak-to-peak wavelength in px */
  wavelength?: number;
  /** Track stroke thickness in px */
  strokeWidth?: number;
}

export interface TactileGlassGlobal {
  init: () => void;
  ensureFilters: () => SVGSVGElement | null;
  haptics: TactileHapticsEngine;
  sheet: SheetEngine;
  toast: (message: string, surface?: SurfaceMode) => void;
  animateWave: (filterId?: string, speed?: number) => () => void;
  shouldIgnoreSheetTrigger: (target: EventTarget | null) => boolean;
  clampMenu: (
    anchorEl: HTMLElement,
    menuEl: HTMLElement,
    preferredSide?: "above" | "below",
    margin?: number
  ) => void;
  wavyPath: (
    width: number,
    centerY: number,
    amplitude?: number,
    wavelength?: number,
    phaseRad?: number,
    stepPx?: number
  ) => string;
  enhanceRange: (inputEl: HTMLInputElement, opts?: EnhanceRangeOptions) => () => void;
  getTactileRefraction: () => number;
  setTactileRefraction: (level: number) => void;
  hydrateTactileColors: (root?: ParentNode) => void;
  buildTactileColor: (hex: string, isDark?: boolean) => Record<string, string> | null;
  buildTactileRawDataUri: (
    hex: string,
    refractLevel?: number,
    isDark?: boolean,
    forText?: boolean,
    soft?: boolean
  ) => string;
  buildTactileSvgDataUri: (
    hex: string,
    refractLevel?: number,
    isDark?: boolean,
    forText?: boolean
  ) => string;
  loaderSequence: string[];
  shapes: Record<string, string>;
  presets: Record<string, any>;
}

declare global {
  interface Window {
    TactileGlass: TactileGlassGlobal;
    TactileHaptics: TactileHapticsEngine;
  }
}
