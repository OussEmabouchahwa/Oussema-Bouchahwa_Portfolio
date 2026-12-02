import { renderOg, ogSize } from "@/lib/og";

export const alt = "Oussema Bouchahwa";
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg("fr");
}
