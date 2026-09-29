import { ImageResponse } from "next/og";
import BrandMark from "@/components/ui/BrandMark";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 10,
        }}
      >
        <BrandMark color="#F4EEE2" accentColor="#D7B980" width={40} height={40} />
      </div>
    ),
    { ...size }
  );
}
