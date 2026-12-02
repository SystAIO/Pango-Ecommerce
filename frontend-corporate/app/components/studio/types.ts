export type Side = "front" | "back";

export type LayerKind = "logo" | "text" | "shape";

export type ShapeKind = "rect" | "rounded" | "circle" | "ring" | "triangle" | "line";

export type Layer = {
  id: string;
  kind: LayerKind;
  /** Position of the layer centre, as a percentage of the product canvas. */
  x: number;
  y: number;
  /** Width of the layer, as a percentage of the product canvas. */
  width: number;
  rotation: number;
  /** Text content, image data URL, or shape kind. */
  content: string;
  color?: string;
  fontSize?: number;
  shape?: ShapeKind;
};

export type DesignState = {
  logoDataUrl: string;
  brandName: string;
  colorSlug: string;
  frontPosition: "left" | "right" | "center" | "full";
  backPrint: "big" | "small" | "none";
  printColor: "full" | "white" | "black" | "auto";
  addCompanyName: boolean;
  logoSize: number;
  removeBackground: boolean;
  bgStrength: number;
  trims: { top: number; bottom: number; left: number; right: number };
  frontLayers: Layer[];
  backLayers: Layer[];
};

export function emptyDesign(logoDataUrl: string, brandName: string, colorSlug: string): DesignState {
  return {
    logoDataUrl,
    brandName,
    colorSlug,
    frontPosition: "left",
    backPrint: "big",
    printColor: "full",
    addCompanyName: false,
    logoSize: 100,
    removeBackground: false,
    bgStrength: 45,
    trims: { top: 0, bottom: 0, left: 0, right: 0 },
    frontLayers: [],
    backLayers: [],
  };
}

export const uid = () => Math.random().toString(36).slice(2, 9);
