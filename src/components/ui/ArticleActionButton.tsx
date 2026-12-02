"use client";
import { useState } from "react";
export default function ActionButton({
  onClick,
  icon,
  label,
  brandColor,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  brandColor: string;
  hoverAccent?: { bg: string; text: string; border: string };
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: "10px 14px",
        borderRadius: "12px",
        border: isHovered ? `1px solid ${brandColor}40` : "1px solid #E2E8F0",
        background: isHovered ? `${brandColor}0D` : "#ffffff",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "13.5px",
        color: isHovered ? brandColor : "#334155",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        transition: "all 0.2s ease",
        width: "100%",
        textAlign: "left",
      }}
    >
      <span style={{ fontSize: "16px", display: "flex", alignItems: "center" }}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
    </button>
  );
}
