import React from "react";
import { motion } from "framer-motion";

export default function PreRegistrationRewardsBanner({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.7 }}
      whileHover={{ scale: 1.03, y: 4, boxShadow: "0 2px 0 0 #005a8a, 0 0 12px rgba(0,160,233,0.3)", transition: { duration: 0.08 } }}
      whileTap={{ scale: 0.97, y: 6, boxShadow: "0 0px 0 0 #005a8a", transition: { duration: 0.04 } }}
      onClick={onClick}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        background: "linear-gradient(180deg, #00B4FF 0%, #0088CC 100%)",
        border: "none",
        borderRadius: "4px",
        boxShadow: "0 6px 0 0 #005a8a, 0 8px 15px rgba(0,0,0,0.5), 0 0 20px rgba(0,160,233,0.3)",
        padding: "14px 32px",
        marginBottom: "16px",
        cursor: "pointer",
        userSelect: "none",
        transition: "box-shadow 0.1s ease",
      }}
    >
      {/* 왼쪽 이모지 */}
      <span
        style={{
          fontSize: "26px",
          filter: "drop-shadow(1px 1px 0 rgba(0,0,0,0.8))",
          lineHeight: 1,
        }}
      >
        🎁
      </span>

      {/* 배너 텍스트 */}
      <span
        style={{
          fontFamily: "'Press Start 2P', cursive",
          fontSize: "clamp(11px, 1.8vw, 18px)",
          color: "#FFFFFF",
          letterSpacing: "2px",
          textShadow: "2px 2px 0 rgba(0,0,0,0.8)",
          whiteSpace: "nowrap",
        }}
      >
        PRE-REGISTRATION REWARDS
      </span>

      {/* 오른쪽 이모지 */}
      <span
        style={{
          fontSize: "26px",
          filter: "drop-shadow(1px 1px 0 rgba(0,0,0,0.8))",
          lineHeight: 1,
        }}
      >
        💎
      </span>

      {/* 오른쪽 상단 빨간 태그 — 겹치지 않게 위치 조정 + 사이렌 이모지 추가 */}
      <div
        style={{
          position: "absolute",
          top: "-20px",
          right: "-14px",
          background: "linear-gradient(180deg, #FF4444 0%, #CC2222 100%)",
          border: "2px solid #AA1111",
          borderRadius: "3px",
          boxShadow: "2px 2px 0 0 rgba(0,0,0,0.8), 0 0 8px rgba(231,76,60,0.4)",
          padding: "5px 12px",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ fontSize: "13px", lineHeight: 1 }}>🚨</span>
        <span
          style={{
            fontFamily: "'Press Start 2P', cursive",
            fontSize: "clamp(7px, 1.2vw, 11px)",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
            textShadow: "1px 1px 0 rgba(0,0,0,0.8)",
            letterSpacing: "0.5px",
          }}
        >
          PRE-REGISTERS ONLY
        </span>
      </div>
    </motion.div>
  );
}
