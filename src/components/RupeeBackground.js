"use client";
import { useState } from "react";

export default function RupeeBackground() {
  const [useImg, setUseImg] = useState(true);
  return (
    <div className="rupee-bg-container">
      {useImg ? (
        <img
          src="/rupee-3d.png"
          alt=""
          className="rupee-bg-image"
          aria-hidden="true"
          onError={(e) => {
            if (e.currentTarget.src.includes("rupee-3d")) {
              e.currentTarget.src = "/rupee.svg";
            } else setUseImg(false);
          }}
        />
      ) : (
        <div className="rupee-bg-image rupee-symbol-3d" aria-hidden="true">
          ₹
        </div>
      )}
    </div>
  );
}
