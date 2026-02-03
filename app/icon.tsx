import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
    width: 32,
    height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 20,
                    background: "#000000",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    borderRadius: "50%",
                    fontWeight: 800,
                    fontFamily: "sans-serif",
                }}
            >
                <span>TM</span>
                <span style={{ color: "#f97316" }}>.</span>
            </div>
        ),
        {
            ...size,
        }
    );
}
