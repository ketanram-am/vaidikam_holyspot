import { ImageResponse } from "next/og";
import BrandMark from "@/components/ui/BrandMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#742F27",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BrandMark color="#F4EEE2" accentColor="#D7B980" width={128} height={128} />
      </div>
    ),
    { ...size }
  );
}
