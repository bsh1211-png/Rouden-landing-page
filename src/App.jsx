import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import PreRegistration from "./PreRegistration";
import PreRegistrationRewardsBanner from "./PreRegistrationRewardsBanner";

// 유틸리티: 랜덤 색상 생성 함수
const randomColor = () => {
  const colors = ["#FF5733", "#33FF57", "#3357FF", "#F3FF33", "#FF33F3", "#33FFF3", "#8D33FF"];
  return colors[Math.floor(Math.random() * colors.length)];
};

export default function App() {
  // 스크롤 이동을 위한 참조(ref)
  const registrationRef = useRef(null);
  const rewardsRef = useRef(null);

  // 폰트 로드를 위한 useEffect
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // 부드러운 스크롤 함수
  const scrollToRegistration = () => {
    registrationRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToRewards = () => {
    rewardsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // 배경 이미지 경로
  const heroBg = "/hero-bg.jpg";
  const regBg = "/reg-bg.jpg";

  // 세 번째 섹션을 위한 상태 (Framer store 로직 대체)
  const [cardColor, setCardColor] = useState("#0099FF");

  return (
    <div className="w-full min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black" style={{ fontFamily: "'VT323', monospace" }}>

      {/* 1. Hero 섹션 */}
      <section
        className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-cover bg-[center_top_10%] bg-no-repeat"
        style={{ backgroundImage: `url("${heroBg}")` }}
      >
        {/* 배경 오버레이: 중심부는 밝게, 가장자리는 어둡게 */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at center 40%, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.85) 100%)"
        }}></div>
        {/* 하단 그라데이션 */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/70 to-transparent z-0 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[12vh] pb-12">
          {/* 메인 타이틀 — 이미지처럼 크고 임팩트 있게 */}
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "clamp(22px, 4.5vw, 56px)",
              color: "#FFB800",
              lineHeight: 1.4,
              letterSpacing: "3px",
              textShadow: "4px 4px 0 rgba(0,0,0,1), 8px 8px 0 rgba(0,0,0,0.3)",
              marginBottom: "24px",
              maxWidth: "1000px",
            }}
          >
            START PLAYING. LEVEL UP YOUR LIFE
          </motion.h1>

          {/* 서브타이틀 — 흰색 유지 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              marginBottom: "36px",
            }}
          >
            <p
              style={{
                fontFamily: "'Press Start 2P', cursive",
                fontSize: "clamp(10px, 1.8vw, 19px)",
                color: "#FFFFFF",
                textShadow: "2px 2px 0 rgba(0,0,0,1)",
                letterSpacing: "1px",
              }}
            >
              Rouden is not just a habit tracker.
            </p>
            <p
              style={{
                fontFamily: "'Press Start 2P', cursive",
                fontSize: "clamp(10px, 1.8vw, 19px)",
                color: "#FFFFFF",
                textShadow: "2px 2px 0 rgba(0,0,0,1)",
                letterSpacing: "1px",
              }}
            >
              It's the world's first Routine-Playing Game (RPG).
            </p>
          </motion.div>

          {/* Pre-registration Rewards 버튼 — 클릭 시 보상 섹션으로 스크롤 */}
          <PreRegistrationRewardsBanner onClick={scrollToRewards} />

          {/* PRE REGISTRATION 버튼 — 3D 푸시다운 효과 (즉각 반응) */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            whileHover={{ scale: 1.03, y: 4, boxShadow: "0 2px 0 0 #7a3d00", transition: { duration: 0.08 } }}
            whileTap={{ scale: 0.97, y: 6, boxShadow: "0 0px 0 0 #7a3d00", transition: { duration: 0.04 } }}
            onClick={scrollToRegistration}
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "clamp(16px, 2.5vw, 28px)",
              color: "#1a1a1a",
              background: "linear-gradient(180deg, #FFB347 0%, #FF8C00 100%)",
              border: "none",
              borderRadius: "4px",
              boxShadow: "0 6px 0 0 #7a3d00, 0 8px 15px rgba(0,0,0,0.5)",
              padding: "18px 48px",
              cursor: "pointer",
              letterSpacing: "2px",
              textShadow: "1px 1px 0 rgba(255,255,255,0.3)",
              transition: "box-shadow 0.05s ease",
            }}
          >
            PRE REGISTRATION
          </motion.button>

          {/* App Store Badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex items-center justify-center gap-4 mt-6"
          >
            {/* Google Play Button */}
            <a href="#" className="flex items-center gap-3 bg-black border-2 border-gray-600 rounded-xl px-4 py-2 hover:border-gray-400 transition-colors">
              <svg viewBox="0 0 24 24" className="w-7 h-7" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="gp1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00C6FF" />
                    <stop offset="100%" stopColor="#0072FF" />
                  </linearGradient>
                  <linearGradient id="gp2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFD200" />
                    <stop offset="100%" stopColor="#FF6B00" />
                  </linearGradient>
                  <linearGradient id="gp3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF3A44" />
                    <stop offset="100%" stopColor="#C31162" />
                  </linearGradient>
                  <linearGradient id="gp4" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#32A947" />
                    <stop offset="100%" stopColor="#00DF6B" />
                  </linearGradient>
                </defs>
                <path d="M3.18 1.13 13.68 12 3.18 22.87A1.5 1.5 0 0 1 2 21.5v-19A1.5 1.5 0 0 1 3.18 1.13Z" fill="url(#gp1)" />
                <path d="M13.68 12 17.5 8.2l4.1 2.3a1.5 1.5 0 0 1 0 2.6l-4.1 2.3Z" fill="url(#gp2)" />
                <path d="m3.18 22.87 10.5-10.87 3.82 3.8-11.3 6.33a1.5 1.5 0 0 1-3.02-.26Z" fill="url(#gp3)" />
                <path d="M3.18 1.13A1.5 1.5 0 0 1 6.2.87l11.3 6.33L13.68 12Z" fill="url(#gp4)" />
              </svg>
              <div className="flex flex-col items-start leading-tight" style={{ fontFamily: "sans-serif" }}>
                <span className="text-gray-400 text-[9px] uppercase tracking-widest">GET IT ON</span>
                <span className="text-white text-base font-semibold">Google Play</span>
              </div>
            </a>

            {/* App Store Button */}
            <a href="#" className="flex items-center gap-3 bg-black border-2 border-gray-600 rounded-xl px-4 py-2 hover:border-gray-400 transition-colors">
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="flex flex-col items-start leading-tight" style={{ fontFamily: "sans-serif" }}>
                <span className="text-gray-400 text-[9px] uppercase tracking-widest">Download on the</span>
                <span className="text-white text-base font-semibold">App Store</span>
              </div>
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-6 text-gray-400 text-sm text-center"
            style={{ fontFamily: "sans-serif", textShadow: "1px 1px 0 rgba(0,0,0,1)" }}
          >
            Copyright © 2026 B.U.D. All rights reserved.
          </motion.p>
        </div>
      </section>

      {/* 2. 사전예약(이메일 기입) 섹션 */}
      <section
        ref={registrationRef}
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${regBg}")` }}
      >
        {/* 상하단 그라데이션으로 위아래 섹션과 부드럽게 연결 & 고슴도치 집중 조명 효과 */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.9)_100%)] z-0 pointer-events-none"></div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-0 pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900 to-transparent z-0 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-lg mt-8">
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4 text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)]"
            style={{ fontFamily: "'Press Start 2P', cursive" }}
          >
            BECOME A LEGEND.
          </motion.h2>

          <div className="w-full flex flex-col gap-4 bg-gray-900/80 p-8 border-4 border-gray-700 shadow-[8px_8px_0_0_rgba(0,0,0,1)] backdrop-blur-sm">
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL..."
              className="w-full p-4 bg-black text-white border-2 border-gray-600 focus:outline-none focus:border-amber-500 text-xl font-mono placeholder-gray-600"
            />
            <motion.button
              whileHover={{ scale: 1.03, y: 4, boxShadow: "0 2px 0 0 #145a32", transition: { duration: 0.08 } }}
              whileTap={{ scale: 0.97, y: 6, boxShadow: "0 0px 0 0 #145a32", transition: { duration: 0.04 } }}
              style={{
                fontFamily: "'Press Start 2P', cursive",
                fontSize: "clamp(14px, 2vw, 22px)",
                color: "#1a1a1a",
                width: "100%",
                background: "linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)",
                border: "none",
                borderRadius: "4px",
                padding: "18px 24px",
                cursor: "pointer",
                boxShadow: "0 6px 0 0 #145a32, 0 8px 15px rgba(0,0,0,0.5)",
                letterSpacing: "2px",
                textShadow: "1px 1px 0 rgba(255,255,255,0.3)",
                transition: "box-shadow 0.05s ease",
                marginTop: "8px",
              }}
            >
              Enter your email
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2.5 사전예약 보상 섹션 */}
      <div ref={rewardsRef}>
        <PreRegistration />
      </div>

      {/* 3. 앱 소개 섹션 (제공해주신 Framer 인터랙션 코드 적용) */}
      <section className="w-full min-h-screen bg-slate-900 flex flex-col items-center justify-center py-20 px-4 border-t-8 border-slate-950">
        <h2
          className="text-3xl md:text-4xl text-amber-400 mb-16 text-center drop-shadow-[4px_4px_0_rgba(0,0,0,1)]"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
        >
          GAME FEATURES
        </h2>

        {/* 4개의 항목이 잘 들어가도록 md:grid-cols-2 lg:grid-cols-4 로 수정했습니다 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">

          {/* Feature 1: AUTO-BATTLE (기존 스케일업 인터랙션 유지) */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 border-4 border-slate-600 p-8 flex flex-col items-center text-center shadow-[8px_8px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <div className="w-16 h-16 bg-amber-500 rounded-full mb-6 flex items-center justify-center text-black text-3xl shadow-[0_0_15px_rgba(245,158,11,0.5)]">⚔️</div>
            <h3 className="text-xl lg:text-2xl mb-4" style={{ fontFamily: "'Press Start 2P', cursive" }}>AUTO-BATTLE</h3>
            <p className="text-lg text-slate-300">Your battles progress automatically as you complete your real-life to-dos and daily routines.</p>
          </motion.div>

          {/* Feature 2: STORY MODE (새로 추가, 둥둥 떠다니는 인터랙션) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="bg-slate-800 border-4 border-slate-600 p-8 flex flex-col items-center text-center shadow-[8px_8px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-500 rounded-full mb-6 flex items-center justify-center text-black text-3xl shadow-[0_0_15px_rgba(59,130,246,0.5)]">📖</div>
            <h3 className="text-xl lg:text-2xl mb-4" style={{ fontFamily: "'Press Start 2P', cursive" }}>STORY MODE</h3>
            <p className="text-lg text-slate-300">Embark on an epic and unforgettable journey alongside your character through Story Mode.</p>
          </motion.div>

          {/* Feature 3: PVP MODE (기존 좌우 회전 인터랙션 유지) */}
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="bg-slate-800 border-4 border-slate-600 p-8 flex flex-col items-center text-center shadow-[8px_8px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <div className="w-16 h-16 bg-emerald-500 rounded-full mb-6 flex items-center justify-center text-black text-3xl shadow-[0_0_15px_rgba(16,185,129,0.5)]">🏆</div>
            <h3 className="text-xl lg:text-2xl mb-4" style={{ fontFamily: "'Press Start 2P', cursive" }}>PVP MODE</h3>
            <p className="text-lg text-slate-300">Compete against other players, earn exclusive rewards, and grow even stronger!</p>
          </motion.div>

          {/* Feature 4: CUSTOMIZE (기존 클릭 시 색상 변경 인터랙션 유지) */}
          <motion.div
            animate={{ backgroundColor: cardColor }}
            onClick={() => setCardColor(randomColor())}
            className="border-4 border-slate-600 p-8 flex flex-col items-center text-center shadow-[8px_8px_0_0_rgba(0,0,0,1)] cursor-pointer transition-colors"
          >
            <div className="w-16 h-16 bg-white rounded-full mb-6 flex items-center justify-center text-black text-3xl shadow-[0_0_15px_rgba(255,255,255,0.5)]">✨</div>
            <h3 className="text-xl lg:text-2xl mb-4 text-white drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" style={{ fontFamily: "'Press Start 2P', cursive" }}>CUSTOMIZE</h3>
            <p className="text-lg text-white drop-shadow-[1px_1px_0_rgba(0,0,0,1)] font-bold">Grow your character as you grow in real life, and freely customize their appearance.</p>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
