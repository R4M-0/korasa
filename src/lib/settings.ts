import { BACKGROUNDS, FONT_FAMILIES, type FontFamily, type PageBackground } from "@/lib/editor/scene";

/**
 * User settings (per device, kept in localStorage). Defaults reproduce the app
 * as it is out of the box, so an untouched install looks and behaves the same.
 */
export const SETTINGS_KEY = "korasa.settings";

export const INPUT_DEVICES = ["mouse", "stylus"] as const;
export type InputDevice = (typeof INPUT_DEVICES)[number];

export const SMOOTHING = ["off", "light", "strong"] as const;
export type Smoothing = (typeof SMOOTHING)[number];

export const ERASER_SIZES = ["fine", "medium", "wide"] as const;
export type EraserSize = (typeof ERASER_SIZES)[number];

export const WHEEL_ACTIONS = ["scroll", "zoom"] as const;
export const PRESSURE_CURVES = ["off", "soft", "balanced", "firm"] as const;
export type PressureCurve = (typeof PRESSURE_CURVES)[number];
export const FINGER_ACTIONS = ["move", "draw"] as const;
export const PEN_BUTTON_ACTIONS = ["erase", "pan", "menu"] as const;

export const PALETTES = ["paper", "graphite", "mat", "blueprint", "kraft", "eraser", "violet", "contrast"] as const;
export type Palette = (typeof PALETTES)[number];
export const ACCENTS = ["theme", "blue", "teal", "green", "rust", "rose", "violet"] as const;
export type Accent = (typeof ACCENTS)[number];
export const HEADINGS = ["classic", "handwritten", "plain"] as const;
export const CORNERS = ["sharp", "soft", "round"] as const;
export const DESKS = ["dots", "grid", "plain"] as const;
export const SHEETS = ["white", "cream", "dim"] as const;

export const DOCK_POSITIONS = ["left", "bottom", "right"] as const;
export type DockPosition = (typeof DOCK_POSITIONS)[number];
export const OPEN_ZOOMS = ["width", "fit"] as const;
export const TEXT_SIZES = [14, 16, 18, 22, 28] as const;
export const PEN_WIDTHS = [2, 3, 5, 8, 14] as const;

export interface Settings {
  device: InputDevice;
  /** The user picked a device (or was offered the choice) at least once. */
  deviceChosen: boolean;
  mouse: {
    smoothing: Smoothing;
    eraser: EraserSize;
    wheel: (typeof WHEEL_ACTIONS)[number];
  };
  stylus: {
    smoothing: Smoothing;
    eraser: EraserSize;
    pressure: PressureCurve;
    /** What a finger does on the canvas; "move" also ignores a resting palm. */
    fingers: (typeof FINGER_ACTIONS)[number];
    /** The pen's side (barrel) button. */
    button: (typeof PEN_BUTTON_ACTIONS)[number];
    /** Open projects with the pen tool selected. */
    penReady: boolean;
    largeControls: boolean;
  };
  appearance: {
    palette: Palette;
    accent: Accent;
    headings: (typeof HEADINGS)[number];
    corners: (typeof CORNERS)[number];
    desk: (typeof DESKS)[number];
    /** On-screen tint of the sheets; exports are always white. */
    sheet: (typeof SHEETS)[number];
    reduceMotion: boolean;
  };
  editor: {
    dock: DockPosition;
    openZoom: (typeof OPEN_ZOOMS)[number];
    background: PageBackground;
    keepTool: boolean;
    font: FontFamily;
    fontSize: number;
    penColor: string;
    penWidth: number;
  };
  /** Desktop app only. */
  updates: {
    /** Look for a new version when Korasa opens. */
    check: boolean;
  };
}

export const DEFAULT_SETTINGS: Settings = {
  device: "mouse",
  deviceChosen: false,
  mouse: { smoothing: "light", eraser: "fine", wheel: "scroll" },
  stylus: {
    smoothing: "off",
    eraser: "medium",
    pressure: "balanced",
    fingers: "move",
    button: "erase",
    penReady: true,
    largeControls: true,
  },
  appearance: {
    palette: "paper",
    accent: "theme",
    headings: "classic",
    corners: "soft",
    desk: "dots",
    sheet: "white",
    reduceMotion: false,
  },
  editor: {
    dock: "bottom",
    openZoom: "width",
    background: "ruled",
    keepTool: false,
    font: "sans",
    fontSize: 18,
    penColor: "#1f1d1a",
    penWidth: 3,
  },
  updates: { check: true },
};

/** Rebuild settings from untrusted storage, falling back field by field. */
export function parseSettings(input: unknown): Settings {
  const group = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
  const oneOf = <T,>(v: unknown, allowed: readonly T[], fallback: T) => (allowed.includes(v as T) ? (v as T) : fallback);
  const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);

  const d = DEFAULT_SETTINGS;
  const raw = group(input);
  const mouse = group(raw.mouse);
  const stylus = group(raw.stylus);
  const look = group(raw.appearance);
  const ed = group(raw.editor);
  const updates = group(raw.updates);
  return {
    device: oneOf(raw.device, INPUT_DEVICES, d.device),
    deviceChosen: bool(raw.deviceChosen, d.deviceChosen),
    mouse: {
      smoothing: oneOf(mouse.smoothing, SMOOTHING, d.mouse.smoothing),
      eraser: oneOf(mouse.eraser, ERASER_SIZES, d.mouse.eraser),
      wheel: oneOf(mouse.wheel, WHEEL_ACTIONS, d.mouse.wheel),
    },
    stylus: {
      smoothing: oneOf(stylus.smoothing, SMOOTHING, d.stylus.smoothing),
      eraser: oneOf(stylus.eraser, ERASER_SIZES, d.stylus.eraser),
      pressure: oneOf(stylus.pressure, PRESSURE_CURVES, d.stylus.pressure),
      fingers: oneOf(stylus.fingers, FINGER_ACTIONS, d.stylus.fingers),
      button: oneOf(stylus.button, PEN_BUTTON_ACTIONS, d.stylus.button),
      penReady: bool(stylus.penReady, d.stylus.penReady),
      largeControls: bool(stylus.largeControls, d.stylus.largeControls),
    },
    appearance: {
      palette: oneOf(look.palette, PALETTES, d.appearance.palette),
      accent: oneOf(look.accent, ACCENTS, d.appearance.accent),
      headings: oneOf(look.headings, HEADINGS, d.appearance.headings),
      corners: oneOf(look.corners, CORNERS, d.appearance.corners),
      desk: oneOf(look.desk, DESKS, d.appearance.desk),
      sheet: oneOf(look.sheet, SHEETS, d.appearance.sheet),
      reduceMotion: bool(look.reduceMotion, d.appearance.reduceMotion),
    },
    editor: {
      dock: oneOf(ed.dock, DOCK_POSITIONS, d.editor.dock),
      openZoom: oneOf(ed.openZoom, OPEN_ZOOMS, d.editor.openZoom),
      background: oneOf(ed.background, BACKGROUNDS, d.editor.background),
      keepTool: bool(ed.keepTool, d.editor.keepTool),
      font: oneOf(ed.font, FONT_FAMILIES, d.editor.font),
      fontSize: oneOf(ed.fontSize, TEXT_SIZES as readonly number[], d.editor.fontSize),
      penColor: typeof ed.penColor === "string" && /^#[0-9a-f]{6}$/i.test(ed.penColor) ? ed.penColor : d.editor.penColor,
      penWidth: oneOf(ed.penWidth, PEN_WIDTHS as readonly number[], d.editor.penWidth),
    },
    updates: { check: bool(updates.check, d.updates.check) },
  };
}

/**
 * Mirror the settings that CSS cares about onto <html> as data attributes
 * (see globals.css). Defaults set nothing.
 *
 * Also serialised into SETTINGS_SCRIPT, so it must stay self-contained: no
 * imports, no outer variables.
 */
export function applySettings(root: HTMLElement, s: Pick<Settings, "device" | "stylus" | "appearance">) {
  const set = (name: string, value: string, fallback: string) => {
    if (value && value !== fallback) root.setAttribute("data-" + name, value);
    else root.removeAttribute("data-" + name);
  };
  const look = s.appearance;
  set("palette", look.palette, "paper");
  set("accent", look.accent, "theme");
  set("headings", look.headings, "classic");
  set("corners", look.corners, "soft");
  set("desk", look.desk, "dots");
  set("sheet", look.sheet, "white");
  set("motion", look.reduceMotion ? "off" : "on", "on");
  set("controls", s.device === "stylus" && s.stylus.largeControls ? "large" : "normal", "normal");
}

/** Runs in <head> before first paint so a saved theme never flashes. */
export const SETTINGS_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(SETTINGS_KEY)}));if(s&&s.state)(${applySettings.toString()})(document.documentElement,s.state)}catch(e){}})()`;
