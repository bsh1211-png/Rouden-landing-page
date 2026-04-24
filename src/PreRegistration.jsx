import React from "react";
import { motion } from "framer-motion";

const rewardCards = [
  {
    emoji: "🛡️",
    title: "LEGENDARY SKIN",
    color: "#FF8C00",
    shadow: "0 0 10px #FF8C00, 0 0 25px #FF8C00, 0 0 50px rgba(255,140,0,0.4)",
    glowHover: "0 0 15px #FF8C00, 0 0 35px #FF8C00, 0 0 70px rgba(255,140,0,0.5)",
  },
  {
    emoji: "⚔️",
    title: "MYTHIC WEAPON",
    color: "#A855F7",
    shadow: "0 0 10px #A855F7, 0 0 25px #A855F7, 0 0 50px rgba(168,85,247,0.4)",
    glowHover: "0 0 15px #A855F7, 0 0 35px #A855F7, 0 0 70px rgba(168,85,247,0.5)",
  },
  {
    emoji: "💰",
    title: "MASSIVE GOLD",
    color: "#FACC15",
    shadow: "0 0 10px #FACC15, 0 0 25px #FACC15, 0 0 50px rgba(250,204,21,0.4)",
    glowHover: "0 0 15px #FACC15, 0 0 35px #FACC15, 0 0 70px rgba(250,204,21,0.5)",
  },
  {
    emoji: "💎",
    title: "RARE DIAMOND",
    color: "#38BDF8",
    shadow: "0 0 10px #38BDF8, 0 0 25px #38BDF8, 0 0 50px rgba(56,189,248,0.4)",
    glowHover: "0 0 15px #38BDF8, 0 0 35px #38BDF8, 0 0 70px rgba(56,189,248,0.5)",
  },
];

// 카드 등장 애니메이션 variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function PreRegistration() {
  return (
    <section
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #1a1a1a 0%, #222222 30%, #1a1a1a 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 상단 그라데이션 연결부 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "100px",
          background: "linear-gradient(to bottom, #000000, transparent)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* 미세한 배경 파티클 느낌의 도트 패턴 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* 하단 그라데이션 연결부 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "100px",
          background: "linear-gradient(to top, #0f172a, transparent)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* 콘텐츠 영역 */}
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "1100px" }}>

        {/* 메인 타이틀 */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{
            fontFamily: "'Press Start 2P', cursive",
            fontSize: "clamp(18px, 3.5vw, 36px)",
            color: "#FFA500",
            textAlign: "center",
            marginBottom: "12px",
            lineHeight: 1.6,
            textShadow:
              "3px 3px 0 rgba(0,0,0,1), 0 0 20px rgba(255,165,0,0.4)",
          }}
        >
          EXCLUSIVE PRE-REGISTRATION
        </motion.h2>

        {/* 부제목 */}
        <motion.p
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontFamily: "'Press Start 2P', cursive",
            fontSize: "clamp(10px, 1.8vw, 16px)",
            color: "#FFFFFF",
            textAlign: "center",
            marginBottom: "56px",
            letterSpacing: "2px",
            textShadow: "2px 2px 0 rgba(0,0,0,1)",
          }}
        >
          ONLY FOR OUR EARLY SUPPORTERS!
        </motion.p>

        {/* 보상 카드 그리드 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
            marginBottom: "56px",
          }}
          className="prereg-card-grid"
        >
          {rewardCards.map((card, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              animate={{ y: [0, -8, 0] }}
              transition={{
                y: {
                  duration: 2.5 + i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                },
              }}
              whileHover={{
                scale: 1.07,
                boxShadow: card.glowHover,
              }}
              style={{
                background: "rgba(30,30,30,0.9)",
                border: `2px solid ${card.color}`,
                borderRadius: "4px",
                padding: "32px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                cursor: "pointer",
                boxShadow: card.shadow,
                transition: "box-shadow 0.3s ease",
              }}
            >
              {/* 아이콘 */}
              <div
                style={{
                  fontSize: "48px",
                  marginBottom: "16px",
                  filter: `drop-shadow(0 0 8px ${card.color})`,
                }}
              >
                {card.emoji}
              </div>
              {/* 카드 타이틀 */}
              <span
                style={{
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: "clamp(10px, 1.4vw, 14px)",
                  color: card.color,
                  textShadow: `0 0 10px ${card.color}`,
                  lineHeight: 1.5,
                }}
              >
                {card.title}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA 버튼 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <motion.button
            whileHover={{ scale: 1.03, y: 4, boxShadow: "0 2px 0 0 #7a3d00" }}
            whileTap={{ scale: 0.97, y: 6, boxShadow: "0 0px 0 0 #7a3d00" }}
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "clamp(14px, 2vw, 22px)",
              color: "#1a1a1a",
              background: "linear-gradient(180deg, #FFB347 0%, #FF8C00 100%)",
              border: "none",
              borderRadius: "4px",
              padding: "18px 48px",
              cursor: "pointer",
              boxShadow:
                "0 6px 0 0 #7a3d00, 0 8px 15px rgba(0,0,0,0.5)",
              letterSpacing: "2px",
              textShadow: "1px 1px 0 rgba(255,255,255,0.3)",
              transition: "box-shadow 0.1s ease",
            }}
          >
            PRE-REGISTER NOW
          </motion.button>
        </div>
      </div>

      {/* 반응형 스타일 (2x2 그리드) */}
      <style>{`
        @media (max-width: 768px) {
          .prereg-card-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
