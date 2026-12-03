import { ImageResponse } from "next/og";

export const alt = "Void Academy Courses – Interactive coding courses with certificates";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0f0f0f 0%, #262626 100%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.7, marginBottom: 24 }}>codynn.com/courses</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Interactive Coding Courses</div>
        <div style={{ fontSize: 38, marginTop: 28, opacity: 0.85, lineHeight: 1.3 }}>
          Learn Python, JavaScript, C, Lua and more with hands-on lessons, quizzes and certificates.
        </div>
      </div>
    ),
    size,
  );
}
