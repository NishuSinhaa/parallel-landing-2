import { useState, useEffect, useLayoutEffect, useRef } from "react";
import logo from "/logo.png";

/* ─── STYLES ──────────────────────────────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

/* ── PALETTE
   navy-900  : #0a0f1f
   navy-800  : #0f1629
   navy-700  : #1a2540
   blue-600  : #F05A28
   orange    : #F05A28
   amber     : #FF9A00
   red       : #D93025
   white     : #ffffff
   off-white : #f4f6fb
   body-text : #1e2d4a
   muted     : #64748b
*/

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: #f0f4f8;
  color: #1e2d4a;
  line-height: 1.6;
  overflow-x: hidden;
}

/* ── KEYFRAMES ── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideLeft {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
}
@keyframes borderPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(240,90,40,0.5); }
  50%       { box-shadow: 0 0 0 10px rgba(200,40,40,0); }
}
@keyframes shimmerBtn {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes glow {
  0%, 100% { opacity: .5; }
  50%       { opacity: 1; }
}

.animate-hidden { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
.animate-visible { opacity: 1; transform: translateY(0); }
.anim-right { opacity: 0; transform: translateX(-30px); transition: opacity .6s ease, transform .6s ease; }
.anim-right.animate-visible { opacity: 1; transform: translateX(0); }
.anim-left  { opacity: 0; transform: translateX(30px);  transition: opacity .6s ease, transform .6s ease; }
.anim-left.animate-visible  { opacity: 1; transform: translateX(0); }

/* ── NAV ── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 5%; height: 72px;
  background: rgba(255,255,255,.98);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(10,15,31,.08);
  box-shadow: 0 2px 8px rgba(0,0,0,.04);
}
.nav-logo { display: flex; align-items: center; gap: 2px; text-decoration: none; padding: 8px 14px; border-radius: 8px; transition: all .2s; }
.nav-logo:hover { opacity: 0.85; }
.nav-logo img { height: 34px; width: auto; display: block; }
.nav-logo-text { font-family: 'Barlow', sans-serif; font-size: 22px; font-weight: 800; color: #0a0f1f; letter-spacing: -.3px; line-height: 1; }
.nav-links { display: flex; gap: 32px; list-style: none; }
.nav-links a { color: rgba(10,15,31,.65); text-decoration: none; font-size: 14px; font-weight: 500; letter-spacing: .3px; transition: color .2s; }
.nav-links a:hover { color: #F05A28; }
.nav-right { display: flex; align-items: center; gap: 16px; }
.nav-phone { color: rgba(10,15,31,.45); font-size: 13px; font-family: 'Plus Jakarta Sans', sans-serif; }
.btn-ghost {
  background: transparent; border: 1px solid rgba(240,90,40,.3);
  color: #F05A28; padding: 8px 18px; border-radius: 6px; font-size: 13px;
  font-weight: 500; cursor: pointer; transition: all .2s;
}
.btn-ghost:hover { border-color: #F05A28; color: #F05A28; background: rgba(240,90,40,.05); }
.btn-hire {
  background: linear-gradient(135deg,#F05A28 0%,#FF9A00 100%);
  color: #fff; padding: 9px 22px; border-radius: 6px; font-size: 13px;
  font-weight: 700; border: none; cursor: pointer;
  transition: transform .2s, box-shadow .2s;
}
.btn-hire:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(240,90,40,.4); }
.nav-hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.nav-hamburger span { display: block; width: 22px; height: 2px; background: #0a0f1f; border-radius: 2px; transition: all .3s; }
.nav-mobile { display: none; flex-direction: column; gap: 0; background: #fff; border-top: 1px solid rgba(10,15,31,.08); padding: 8px 5% 20px; }
.nav-mobile.open { display: flex; }
.nav-mobile a { color: rgba(10,15,31,.7); text-decoration: none; font-size: 15px; padding: 12px 0; border-bottom: 1px solid rgba(10,15,31,.06); }
.nav-mobile-btn { margin-top: 12px; }

/* ── HERO ── */
.hero {
  min-height: 100vh; position: relative; overflow: hidden;
  display: flex; align-items: center;
  background: radial-gradient(ellipse 90% 70% at 65% 50%, rgba(240,90,40,.12) 0%, rgba(37,99,235,.08) 50%, #0a0f1f 100%),
              linear-gradient(160deg,#0a0f1f 0%,#1a2540 60%,#0f1629 100%);
  padding: 72px 5% 0;
}
.hero-glow  { position: absolute; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle,rgba(240,90,40,.2) 0%,transparent 65%); top: -120px; right: -80px; pointer-events: none; animation: glow 4s ease-in-out infinite; }
.hero-glow2 { position: absolute; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle,rgba(255,154,0,.1) 0%,transparent 70%); bottom: 40px; left: 5%; pointer-events: none; animation: glow 6s ease-in-out infinite reverse; }
.hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; width: 100%; max-width: 1200px; margin: 0 auto; padding: 80px 0; }
.hero-inner { opacity: 1; }
.hero-label { display: inline-block; background: rgba(240,90,40,.1); border: 1px solid rgba(240,90,40,.3); color: #FFB077; font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; padding: 6px 14px; border-radius: 20px; margin-bottom: 24px; }
.hero-h1 { font-family: 'Barlow', sans-serif; font-size: clamp(2rem,4vw,3.4rem); font-weight: 800; line-height: 1.15; margin-bottom: 20px; color: #fff; }
.hero-h1 em { font-style: normal; background: linear-gradient(135deg,#F05A28,#FF9A00); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.hero-desc { font-size: 16px; color: rgba(255,255,255,.7); line-height: 1.75; margin-bottom: 28px; max-width: 520px; }
.hero-bullets { list-style: none; margin-bottom: 32px; display: flex; flex-direction: column; gap: 10px; }
.hero-bullet { display: flex; align-items: center; gap: 10px; font-size: 14px; color: rgba(255,255,255,.8); font-weight: 500; }
.bullet-icon { width: 20px; height: 20px; border-radius: 50%; background: rgba(217,48,37,.25); border: 1px solid rgba(217,48,37,.55); color: #ff7a72; display: flex; align-items: center; justify-content: center; font-size: 10px; flex-shrink: 0; }
.hero-cta-row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
.btn-hero {
  background: linear-gradient(135deg,#F05A28 0%,#FF9A00 100%);
  color: #fff; padding: 14px 32px; border-radius: 8px; font-size: 15px;
  font-weight: 700; border: none; cursor: pointer;
  transition: transform .2s, box-shadow .2s;
  animation: borderPulse 2s infinite;
}
.btn-hero:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(240,90,40,.4); animation: none; }
.hero-support { font-size: 12px; color: rgba(255,255,255,.4); margin-top: 8px; }

/* ── FORM CARD ── */
.form-card {
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 16px;
  padding: 32px;
  backdrop-filter: blur(12px);
}
.form-card-title { font-family: 'Barlow', sans-serif; font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 4px; }
.form-card-sub   { font-size: 13px; color: rgba(255,255,255,.5); margin-bottom: 24px; }
.form-section-label { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,.45); margin-bottom: 10px; }
.radio-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px; }
.radio-opt { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.radio-opt input { display: none; }
.radio-circle { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,.3); display: flex; align-items: center; justify-content: center; transition: border-color .2s; flex-shrink: 0; }
.radio-opt input:checked ~ .radio-circle { border-color: #F05A28; }
.radio-dot { width: 8px; height: 8px; border-radius: 50%; background: #F05A28; opacity: 0; transition: opacity .2s; }
.radio-opt input:checked ~ .radio-circle .radio-dot { opacity: 1; }
.radio-opt span:last-child { font-size: 13px; color: rgba(255,255,255,.7); }
.form-input, .form-textarea {
  width: 100%; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15);
  border-radius: 8px; padding: 11px 14px; color: #fff; font-size: 14px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  outline: none; transition: border-color .2s;
  margin-bottom: 12px;
}
.form-input::placeholder, .form-textarea::placeholder { color: rgba(255,255,255,.35); }
.form-input:focus, .form-textarea:focus { border-color: #F05A28; background: rgba(240,90,40,.08); }
.form-textarea { resize: vertical; min-height: 90px; }
.btn-enquiry {
  width: 100%; background: linear-gradient(135deg,#F05A28 0%,#FF9A00 100%);
  color: #fff; padding: 13px; border-radius: 8px; font-size: 14px;
  font-weight: 700; border: none; cursor: pointer; transition: transform .2s, box-shadow .2s;
  margin-top: 4px;
}
.btn-enquiry:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(240,90,40,.4); }
.form-nda { text-align: center; font-size: 11px; color: rgba(255,255,255,.35); margin-top: 10px; }
.form-success { text-align: center; padding: 24px; }
.form-success h3 { font-family: 'Barlow', sans-serif; font-size: 20px; color: #fff; margin-bottom: 8px; }
.form-success p { font-size: 14px; color: rgba(255,255,255,.55); }

/* ── MARQUEE ── */
  .marquee-section { padding: 52px 0; background: #e8ecf2; border-top: 1px solid #d0dce8; border-bottom: 1px solid #d0dce8; overflow: hidden; }
  .marquee-label { text-align: center; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #1a2540; margin-bottom: 24px; }
.marquee-track { overflow: hidden; }
  .marquee-inner { display: flex; gap: 64px; width: max-content; animation: marquee 28s linear infinite; }
  .marquee-item { font-family: 'Barlow', sans-serif; font-size: 18px; font-weight: 700; color: #1a2540; white-space: nowrap; letter-spacing: .5px; transition: color .2s; }
.marquee-item:hover { color: #0a0f1f; }

/* ── SECTIONS ── */
.section      { padding: 96px 5%; background: #fff; }
.section-full { padding: 96px 0; }
.sec-label { display: inline-block; background: rgba(240,90,40,.1); border: 1px solid rgba(240,90,40,.3); color: #F05A28; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding: 5px 12px; border-radius: 20px; margin-bottom: 16px; }
.sec-h2 { font-family: 'Barlow', sans-serif; font-size: clamp(1.8rem,3vw,2.8rem); font-weight: 800; color: #0a0f1f; line-height: 1.2; margin-bottom: 16px; }
.sec1-h2 { font-family: 'Barlow', sans-serif; font-size: clamp(1.8rem,3vw,2.8rem); font-weight: 800; color: #f1f1f1; line-height: 1.2; margin-bottom: 16px; }
.sec-sub { font-size: 16px; color: #4a5e88; max-width: 600px; line-height: 1.7; margin-bottom: 48px; }

/* ── SERVICES GRID ── */
.talent-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.talent-card {
  background: #fff; border: 1px solid #e2e8f4;
  border-radius: 16px; padding: 28px; transition: border-color .3s, transform .3s, box-shadow .3s;
  box-shadow: 0 2px 8px rgba(7,26,62,.06);
}
.talent-card:hover { border-color: #F05A28; transform: translateY(-4px); box-shadow: 0 12px 32px rgba(240,90,40,.12); }
.talent-icon { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; margin-bottom: 16px; }
.talent-card h3 { font-family: 'Barlow', sans-serif; font-size: 17px; font-weight: 700; color: #0a0f1f; margin-bottom: 8px; }
.talent-card p  { font-size: 14px; color: #4a5e88; line-height: 1.65; margin-bottom: 16px; }
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { background: #f0f4ff; border: 1px solid #d4daea; color: #3a5080; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 20px; letter-spacing: .3px; }
.talent-footer { max-width: 1200px; margin: 48px auto 0; display: flex; align-items: center; justify-content: space-between; background: #1a2540; border: 1px solid rgba(240,90,40,.2); border-radius: 12px; padding: 20px 28px; }
.talent-ready { font-family: 'Barlow', sans-serif; font-size: 16px; font-weight: 700; color: #fff; }
.btn-hire-sm {
  background: linear-gradient(135deg,#F05A28 0%,#FF9A00 100%);
  color: #fff; padding: 10px 24px; border-radius: 8px; font-size: 13px;
  font-weight: 700; border: none; cursor: pointer; transition: transform .2s, box-shadow .2s;
}
.btn-hire-sm:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(240,90,40,.4); }

/* ── PROCESS ── */
.process-bg { background: linear-gradient(160deg,#0a0f1f 0%,#1a2540 60%,#0a0f1f 100%); padding: 96px 5%; }
.process-inner { max-width: 1200px; margin: 0 auto; }
.process-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
.process-grid { display: flex; flex-direction: column; gap: 16px; }
.process-card {
  display: flex; gap: 20px; align-items: flex-start;
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1);
  border-radius: 12px; padding: 20px 24px; transition: border-color .3s, background .3s;
}
.process-card:hover { border-color: rgba(240,90,40,.5); background: rgba(255,255,255,.08); }
.process-num { font-family: 'Barlow', sans-serif; font-size: 32px; font-weight: 900; color: rgba(255,154,0,.5); line-height: 1; flex-shrink: 0; width: 48px; }
.process-card h3 { font-family: 'Barlow', sans-serif; font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.process-card p  { font-size: 14px; color: rgba(255,255,255,.6); line-height: 1.6; }
.process-photo { border-radius: 16px; overflow: hidden; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); padding: 40px; display: flex; flex-direction: column; gap: 24px; justify-content: center; }
.process-photo h3 { font-family: 'Barlow', sans-serif; font-size: 22px; font-weight: 800; color: #fff; line-height: 1.4; }
.process-photo p  { font-size: 14px; color: rgba(255,255,255,.6); line-height: 1.7; }
.btn-outline {
  display: inline-flex; align-items: center; gap: 8px;
  background: transparent; border: 1px solid rgba(240,90,40,.5); color: #F05A28;
  padding: 11px 24px; border-radius: 8px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all .2s; width: fit-content;
}
.btn-outline:hover { border-color: #F05A28; background: rgba(240,90,40,.12); color: #fff; }

/* ── BLUE BANNER ── */
.blue-banner {
  background: linear-gradient(135deg,#0a0f1f 0%,#1a2540 50%,#0a0f1f 100%);
  border-top: 1px solid rgba(240,90,40,.2); border-bottom: 1px solid rgba(240,90,40,.2);
  padding: 72px 5%;
}
.blue-banner h2 { font-family: 'Barlow', sans-serif; font-size: clamp(1.6rem,3vw,2.4rem); font-weight: 800; color: #fff; max-width: 700px; margin-bottom: 16px; }
.blue-banner p  { font-size: 16px; color: rgba(255,255,255,.65); max-width: 540px; margin-bottom: 28px; }
.btn-banner {
  background: #fff; color: #0a0f1f; padding: 13px 30px; border-radius: 8px;
  font-size: 14px; font-weight: 700; border: none; cursor: pointer; transition: transform .2s, box-shadow .2s;
}
.btn-banner:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,.3); }

/* ── PORTFOLIO ── */
.portfolio-bg { background: #f0f4f8; padding: 96px 5%; }
.portfolio-inner { max-width: 1200px; margin: 0 auto; }
.portfolio-categories { display: flex; flex-direction: column; gap: 48px; }
.portfolio-cat-label { font-family: 'Barlow', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #0a0f1f; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 2px solid #F05A28; }
.portfolio-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
.portfolio-card {
  background: #fff; border: 1px solid #e2e8f4;
  border-radius: 12px; padding: 20px; transition: border-color .3s, transform .3s, box-shadow .3s;
  box-shadow: 0 1px 6px rgba(7,26,62,.06);
}
.portfolio-card:hover { border-color: #F05A28; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(240,90,40,.12); }
.portfolio-tag { display: inline-block; background: rgba(217,48,37,.08); border: 1px solid rgba(217,48,37,.2); color: #D93025; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 3px 9px; border-radius: 20px; margin-bottom: 10px; }
.portfolio-card h4 { font-family: 'Barlow', sans-serif; font-size: 14px; font-weight: 700; color: #0a0f1f; margin-bottom: 6px; line-height: 1.3; }
.portfolio-card p { font-size: 12px; color: #64748b; line-height: 1.6; }

/* ── REVIEWS ── */
.reviews-bg { background: #fff; padding: 96px 5%; }
.reviews-inner { max-width: 1200px; margin: 0 auto; }
.reviews-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; margin-top: 48px; }
.review-card {
  background: #f8f9fc; border: 1px solid #e2e8f4;
  border-radius: 16px; padding: 28px; transition: border-color .3s, box-shadow .3s;
  box-shadow: 0 2px 8px rgba(7,26,62,.05);
}
.review-card:hover { border-color: #F05A28; box-shadow: 0 8px 24px rgba(240,90,40,.1); }
.review-stars { display: flex; gap: 4px; margin-bottom: 16px; }
.review-star { color: #F05A28; font-size: 14px; }
.review-text { font-size: 15px; color: #2e4070; line-height: 1.7; margin-bottom: 20px; font-style: italic; }
.review-author { font-size: 13px; font-weight: 700; color: #F05A28; }

/* ── WHY US ── */
#why.section { background: #f0f4f8; }
.why-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
.why-features { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.why-feat {
  background: #fff; border: 1px solid #e2e8f4;
  border-radius: 12px; padding: 20px; transition: border-color .3s, box-shadow .3s;
  box-shadow: 0 2px 6px rgba(7,26,62,.06);
}
.why-feat:hover { border-color: #F05A28; box-shadow: 0 6px 18px rgba(240,90,40,.1); }
.why-feat-icon { font-size: 24px; margin-bottom: 10px; }
.why-feat h4 { font-family: 'Barlow', sans-serif; font-size: 14px; font-weight: 700; color: #0a0f1f; margin-bottom: 6px; }
.why-feat p  { font-size: 13px; color: #4a5e88; line-height: 1.6; }
.why-photos { display: flex; flex-direction: column; gap: 16px; }
.why-photo { border-radius: 12px; overflow: hidden; }
.why-photo-inner { background: linear-gradient(135deg,#0a0f1f,#1a2540); border: 1px solid rgba(240,90,40,.15); border-radius: 12px; padding: 28px; }
.why-photo-inner h3 { font-family: 'Barlow', sans-serif; font-size: 18px; font-weight: 800; color: #fff; margin-bottom: 10px; }
.why-photo-inner p  { font-size: 14px; color: rgba(255,255,255,.65); line-height: 1.65; }

/* ── STATS ROW ── */
.stats-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15); border-radius: 16px; padding: 40px; margin-top: 48px; }
.stat-item { text-align: center; }
.stat-num { font-family: 'Barlow', sans-serif; font-size: clamp(2rem,3vw,3rem); font-weight: 900; color: #F05A28; line-height: 1; margin-bottom: 6px; }
.stat-label { font-size: 13px; color: rgba(255,255,255,.55); }

/* ── FAQ ── */
.faq-bg    { background: #f0f4f8; padding: 96px 5%; }
.faq-inner { max-width: 800px; margin: 0 auto; }
.faq-list  { display: flex; flex-direction: column; gap: 12px; margin-top: 48px; }
.faq-item  { background: #fff; border: 1px solid #e2e8f4; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(7,26,62,.05); }
.faq-q     { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; cursor: pointer; transition: background .2s; }
.faq-q:hover { background: #f8f9fc; }
.faq-q span:first-child { font-family: 'Barlow', sans-serif; font-size: 16px; font-weight: 700; color: #0a0f1f; }
.faq-toggle { width: 28px; height: 28px; border-radius: 50%; background: #f0f4ff; border: 1px solid #d4daea; display: flex; align-items: center; justify-content: center; font-size: 18px; color: #4a5e88; flex-shrink: 0; transition: transform .3s, background .2s; }
.faq-item.open .faq-toggle { transform: rotate(45deg); background: #F05A28; color: #fff; border-color: #F05A28; }
.faq-a { max-height: 0; overflow: hidden; transition: max-height .35s ease, padding .35s ease; }
.faq-item.open .faq-a { max-height: 400px; }
.faq-a p { padding: 0 24px 20px; font-size: 14px; color: #4a5e88; line-height: 1.75; }

/* ── CTA ── */
.cta-bg {
  background: linear-gradient(135deg,#0a0f1f 0%,#1a2540 50%,#0a0f1f 100%);
  padding: 96px 5%; text-align: center;
}
.cta-inner   { max-width: 720px; margin: 0 auto; }
.cta-label   { display: inline-block; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2); color: rgba(255,255,255,.7); font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; padding: 5px 12px; border-radius: 20px; margin-bottom: 20px; }
.cta-h2 { font-family: 'Barlow', sans-serif; font-size: clamp(2rem,4vw,3rem); font-weight: 900; color: #fff; margin-bottom: 16px; line-height: 1.2; }
.cta-h2 strong { color: #FFB077; }
.cta-desc { font-size: 16px; color: rgba(255,255,255,.65); line-height: 1.75; max-width: 580px; margin: 0 auto 36px; }
.cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-bottom: 20px; }
.cta-support { font-size: 12px; color: rgba(255,255,255,.3); }

/* ── FOOTER ── */
footer { background: #fff; border-top: 3px solid #F05A28; padding: 64px 5% 32px; box-shadow: 0 -2px 8px rgba(0,0,0,.04); }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; margin-bottom: 48px; }
.footer-logo { display: flex; align-items: center; gap: 2px; margin-bottom: 16px; padding: 8px 12px; border-radius: 8px; width: fit-content; }
.footer-logo img { height: 30px; width: auto; }
.footer-logo-text { font-family: 'Barlow', sans-serif; font-size: 19px; font-weight: 800; color: #0a0f1f; letter-spacing: -.3px; line-height: 1; }
.footer-desc { font-size: 14px; color: rgba(10,15,31,.55); line-height: 1.7; max-width: 300px; margin-bottom: 20px; }
.footer-contact a { display: block; font-size: 14px; color: rgba(10,15,31,.5); text-decoration: none; margin-bottom: 6px; transition: color .2s; }
.footer-contact a:hover { color: #F05A28; }
.footer-col h4 { font-family: 'Barlow', sans-serif; font-size: 13px; font-weight: 700; color: rgba(10,15,31,.6); margin-bottom: 16px; letter-spacing: 1px; text-transform: uppercase; }
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.footer-col li a { font-size: 14px; color: rgba(10,15,31,.5); text-decoration: none; transition: color .2s; }
.footer-col li a:hover { color: #F05A28; }
.footer-bottom { border-top: 1px solid rgba(10,15,31,.08); padding-top: 24px; display: flex; align-items: center; justify-content: space-between; }
.footer-bottom p { font-size: 13px; color: rgba(10,15,31,.4); }

/* ── RESPONSIVE ── */
@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; gap: 40px; padding: 60px 0 40px; }
  .form-card { max-width: 540px; }
  .talent-grid { grid-template-columns: repeat(2,1fr); }
  .process-layout { grid-template-columns: 1fr; }
  .process-photo { display: none; }
  .why-layout { grid-template-columns: 1fr; }
  .portfolio-grid { grid-template-columns: repeat(2,1fr); }
  .reviews-grid { grid-template-columns: 1fr 1fr; }
  .stats-row { grid-template-columns: repeat(2,1fr); }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  .nav-links, .nav-phone { display: none; }
  .nav-hamburger { display: flex; }
  .btn-hire { display: none; }
  .hero-grid { grid-template-columns: 1fr; }
  .talent-grid { grid-template-columns: 1fr; }
  .why-features { grid-template-columns: 1fr; }
  .reviews-grid { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: repeat(2,1fr); gap: 16px; padding: 24px; }
  .talent-footer { flex-direction: column; gap: 12px; text-align: center; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
}
@media (max-width: 480px) {
  .section, .section-full, .faq-bg, .process-bg, .portfolio-bg, .reviews-bg { padding: 64px 4%; }
  .portfolio-grid { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: 1fr 1fr; }
  .hero-cta-row { flex-direction: column; align-items: flex-start; }
  .btn-hero { width: 100%; text-align: center; }
}
`;

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const SERVICES = [
  { icon: "🖥️", color: "rgba(240,90,40,.15)",    title: "Web Application Development", desc: "Scalable SaaS platforms, admin dashboards, CRM/ERP systems, and enterprise web applications built with modern frameworks.", chips: ["SaaS Platforms","Admin Dashboards","CRM/ERP","Enterprise Apps"] },
  { icon: "📱", color: "rgba(255,154,0,.2)",       title: "Mobile App Development",       desc: "Native and cross-platform iOS and Android apps designed for performance, usability, and real-world scale.", chips: ["iOS","Android","Flutter","React Native"] },
  { icon: "🤖", color: "rgba(100,180,100,.15)",    title: "AI-Integrated Development",    desc: "Embedding intelligent features — automation, recommendation engines, and predictive analytics — into your product stack.", chips: ["AI Automation","Recommendation","Predictive AI"] },
  { icon: "🎨", color: "rgba(180,100,255,.15)",    title: "UI/UX Design",                 desc: "User research, design systems, prototyping, and pixel-perfect interfaces that reduce churn and increase engagement.", chips: ["Design Systems","Prototyping","User Research"] },
  { icon: "☁️", color: "rgba(255,160,0,.15)",      title: "Cloud & Infrastructure",       desc: "Cloud architecture, DevOps pipelines, and infrastructure management across AWS, GCP, and Azure for reliable, scalable products.", chips: ["AWS","GCP","Azure","DevOps"] },
];

const CLIENTS = ["Canara HSBC","PNB Housing","League AI","UDrive UAE","FM Logistic","Frontier Wallet","V2 Retail","NedBank","Vikapic","EdgeProp","Flatmates","Hunt'n Buddy"];

const PORTFOLIO = [
  { category: "Insurance & Financial Services", projects: [
    { tag: "Insurance", name: "Canara HSBC Life Insurance",  desc: "Enterprise insurance platform and digital product experience." },
    { tag: "FinTech",   name: "PNB Housing Finance",          desc: "Financial services and housing finance digital systems." },
    { tag: "Banking",   name: "NedBank",                      desc: "Customer-facing mobile banking application experience." },
  ]},
  { category: "Healthcare & Wellness", projects: [
    { tag: "Healthcare",    name: "Vikapic",     desc: "Mobile app for drug interaction scanning and patient safety." },
    { tag: "AI / Health",   name: "League AI",   desc: "Healthcare and employee benefits platform experience." },
    { tag: "Mental Health", name: "Behavidence", desc: "Mental healthcare mobile application development." },
    { tag: "Wellness",      name: "RecoPad",     desc: "Fitness and wellness application platform." },
  ]},
  { category: "Marketplace & Mobility", projects: [
    { tag: "Mobility",     name: "UDrive UAE",  desc: "Car rental and urban mobility platform for the UAE market." },
    { tag: "Travel",       name: "Rome4Kids",   desc: "Travel and family tour booking platform development." },
    { tag: "Real Estate",  name: "EdgeProp",    desc: "Property listing and real estate discovery platform." },
    { tag: "Real Estate",  name: "Flatmates",   desc: "Accommodation search and real estate platform support." },
  ]},
  { category: "Specialized Digital Products", projects: [
    { tag: "Web3",          name: "Frontier Wallet", desc: "Blockchain and multi-chain Web3 wallet platform." },
    { tag: "Outdoor / Map", name: "Hunt'n Buddy",    desc: "GPS and map-based hunting and outdoor activity application." },
    { tag: "Safety",        name: "Heroes Nearby",   desc: "Safety and SOS mobile application for emergency response." },
    { tag: "AR / PropTech", name: "Home HuntAR",     desc: "AR-enabled real estate search and viewing application." },
  ]},
];

const PROCESS = [
  { num: "01", title: "Discovery & Product Strategy",    desc: "Understanding business goals, workflows, users, and product vision before a single line of code." },
  { num: "02", title: "Architecture & Planning",         desc: "Defining scalable architecture, timelines, roadmap, and delivery strategy tailored to your needs." },
  { num: "03", title: "UI/UX & Agile Development",      desc: "Rapid iterative development with sprint-based execution and transparent weekly communication." },
  { num: "04", title: "QA, Deployment & Scaling",       desc: "Performance testing, deployment, monitoring, optimization, and long-term scaling support." },
];

const WHY = [
  { icon: "🧩", title: "Dedicated Product Teams",       desc: "Full squads — devs, designers, QA — assigned exclusively to your project." },
  { icon: "🎯", title: "Product-Focused Execution",     desc: "We think like product owners, not just developers hired to write code." },
  { icon: "🤖", title: "AI-Integrated Thinking",        desc: "Every engagement considers where intelligent automation can create leverage." },
  { icon: "🌍", title: "Cross-Industry Experience",     desc: "30+ products shipped across fintech, healthcare, mobility, and Web3." },
  { icon: "💬", title: "Transparent Communication",     desc: "Weekly syncs, dedicated Slack channels, and real-time project visibility." },
  { icon: "⚡", title: "Fast Project Kickoff",           desc: "Discovery to first delivery in under two weeks from contract sign." },
  { icon: "🔒", title: "IP Protection & NDAs",          desc: "Your intellectual property stays yours — we sign strict NDAs before talks." },
  { icon: "🔄", title: "Agile & Transparent",           desc: "Sprint-based delivery with demos, retrospectives, and full client access." },
];

const FAQS = [
  { q: "What types of software does Parallel Team build?", a: "We specialize in custom web applications, mobile apps (iOS & Android), SaaS platforms, enterprise systems, and AI-integrated digital products. From concept to production, we cover the full product lifecycle." },
  { q: "How long does it take to start a new project?", a: "We move fast. After an initial discovery call, we typically get through scoping, contracts, and team assembly within 1–2 weeks — so development begins quickly without months of pre-sales delays." },
  { q: "Do you work with startups or only large enterprises?", a: "Both. We've built MVPs for seed-stage startups and scaled platforms for enterprise clients. Our approach adapts to your stage, budget, and growth goals." },
  { q: "Can we see examples of your previous work?", a: "Yes — our portfolio section includes real products we've designed and developed across fintech, healthcare, mobility, marketplace, and Web3 sectors. We're happy to share more case studies during a discovery call." },
  { q: "How do you protect our intellectual property?", a: "We sign comprehensive NDAs before any discussion of your product. All code, designs, and product assets are fully transferred to you upon project completion. Your IP is 100% yours." },
];

const REVIEWS = [
  { text: "Parallel Team helped us move from concept to execution with strong communication and reliable delivery.", author: "Product Founder, USA" },
  { text: "Their team worked like an extension of our internal engineering department.", author: "CTO, Europe" },
  { text: "Strong technical execution combined with business understanding made a huge difference.", author: "Startup Founder, UAE" },
];

/* ─── HOOKS ────────────────────────────────────────────────────────────────── */
function useInView(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function useCounter(target, visible, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(t); }
      else setCount(start);
    }, 16);
    return () => clearInterval(t);
  }, [visible, target, duration]);
  return count;
}

/* ─── CONTACT FORM ──────────────────────────────────────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({ type: "web", timeline: "1-3m", name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) return (
    <div className="form-success">
      <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
      <h3>We got your message!</h3>
      <p>A team member will be in touch within 24 hours.</p>
    </div>
  );

  return (
    <form onSubmit={submit}>
      <div className="form-section-label">Project Type</div>
      <div className="radio-row" style={{ marginBottom: 20 }}>
        {[["web","Web App"],["mobile","Mobile App"],["ai","AI / ML"],["other","Other"]].map(([v,l]) => (
          <label className="radio-opt" key={v}>
            <input type="radio" name="type" value={v} checked={form.type===v} onChange={() => set("type",v)} />
            <span className="radio-circle"><span className="radio-dot" /></span>
            <span>{l}</span>
          </label>
        ))}
      </div>
      <div className="form-section-label">Timeline</div>
      <div className="radio-row" style={{ marginBottom: 20 }}>
        {[["asap","ASAP"],["1-3m","1–3 months"],["3-6m","3–6 months"],["6m+","6+ months"]].map(([v,l]) => (
          <label className="radio-opt" key={v}>
            <input type="radio" name="timeline" value={v} checked={form.timeline===v} onChange={() => set("timeline",v)} />
            <span className="radio-circle"><span className="radio-dot" /></span>
            <span>{l}</span>
          </label>
        ))}
      </div>
      <input required className="form-input" placeholder="Your Name" value={form.name} onChange={e => set("name",e.target.value)} />
      <input required type="email" className="form-input" placeholder="Work Email" value={form.email} onChange={e => set("email",e.target.value)} />
      <input className="form-input" placeholder="Company / Project Name" value={form.company} onChange={e => set("company",e.target.value)} />
      <textarea className="form-textarea" placeholder="Brief project description..." value={form.message} onChange={e => set("message",e.target.value)} />
      <button type="submit" className="btn-enquiry">Get My Custom Quote &#x2192;</button>
      <p className="form-nda">&#x1F512; Your information is confidential. NDA available on request.</p>
    </form>
  );
}

/* ─── STATS ROW ─────────────────────────────────────────────────────────────── */
function StatsRow() {
  const ref = useRef(null);
  const visible = useInView(ref, 0.2);
  const c1 = useCounter(50,  visible);
  const c2 = useCounter(30,  visible);
  const c3 = useCounter(12,  visible);
  const c4 = useCounter(98,  visible);
  return (
    <div className="stats-row" ref={ref}>
      <div className="stat-item"><div className="stat-num">{c1}+</div><div className="stat-label">Products Delivered</div></div>
      <div className="stat-item"><div className="stat-num">{c2}+</div><div className="stat-label">Engineers On Staff</div></div>
      <div className="stat-item"><div className="stat-num">{c3}+</div><div className="stat-label">Industries Served</div></div>
      <div className="stat-item"><div className="stat-num">{c4}%</div><div className="stat-label">Client Retention Rate</div></div>
    </div>
  );
}

/* ─── APP ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  /* Inject styles before paint */
  useLayoutEffect(() => {
    const el = document.createElement("style");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  /* Scroll animations — defer until after styles are applied */
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("animate-visible"); });
    }, { threshold: 0.12 });
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll(".animate-hidden, .anim-right, .anim-left").forEach(el => obs.observe(el));
    });
    return () => { cancelAnimationFrame(raf); obs.disconnect(); };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      {/* ── NAV ── */}
      <nav className="nav">
        <a className="nav-logo" href="#">
          <img src={logo} alt="Parallel Team" />
        </a>
        <ul className="nav-links">
          {[["services","Services"],["process","Process"],["portfolio","Portfolio"],["why","Why Us"],["faq","FAQ"]].map(([id,label]) => (
            <li key={id}><a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="btn-hire" onClick={() => scrollTo("contact")}>Get My Custom Quote</button>
          <button className="nav-hamburger" aria-label="Menu" onClick={() => setMobileOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`nav-mobile ${mobileOpen ? "open" : ""}`}>
        {[["services","Services"],["process","Process"],["portfolio","Portfolio"],["why","Why Us"],["faq","FAQ"]].map(([id,label]) => (
          <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a>
        ))}
        <button className="btn-hire nav-mobile-btn" onClick={() => scrollTo("contact")}>Get My Custom Quote</button>
      </div>

      {/* ── HERO ── */}
      <section className="hero" id="contact">
        <div className="hero-glow" />
        <div className="hero-glow2" />
        <div className="hero-grid">
          <div className="hero-inner">
            <span className="hero-label">Custom Software Development</span>
            <h1 className="hero-h1">
              Custom Software Development{" "}
              <em>Company for Scalable Web &amp; Mobile Products</em>
            </h1>
            <p className="hero-desc">We help startups, enterprises, and growing businesses design, develop, and scale custom software solutions with dedicated engineering teams, AI-ready architecture, and transparent execution.</p>
            <ul className="hero-bullets">
              {["Web & Mobile Application Development","Dedicated Remote Engineering Teams","AI-Integrated Product Development","SaaS, Enterprise & Marketplace Solutions","Fast Project Kickoff & Agile Delivery"].map(b => (
                <li className="hero-bullet" key={b}><span className="bullet-icon">&#x2713;</span>{b}</li>
              ))}
            </ul>
            <div className="hero-cta-row">
              <button className="btn-hero" onClick={() => scrollTo("contact")}>Get My Custom Quote</button>
            </div>
            <p className="hero-support">No long-term contracts &bull; Transparent pricing &bull; Response within 24 hours</p>
          </div>
          <div className="form-card">
            <div className="form-card-title">Start a Project Conversation</div>
            <div className="form-card-sub">Tell us about your project &mdash; we respond within 24 hours.</div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-section">
        <div className="marquee-label">Trusted Across Multiple Industries</div>
        <div className="marquee-track">
          <div className="marquee-inner">
            {[...CLIENTS,...CLIENTS].map((c,i) => (
              <span className="marquee-item" key={i}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section className="section" id="services">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="sec-label animate-hidden">Core Expertise</span>
          <h2 className="sec-h2 animate-hidden">Custom Software Development Services</h2>
          <p className="sec-sub animate-hidden">From concept to production &mdash; we build scalable, secure, and high-performance digital products across web, mobile, and AI.</p>
          <div className="talent-grid">
            {SERVICES.map((s,i) => (
              <div className="talent-card animate-hidden" key={i} style={{ animationDelay: `${i*0.1}s` }}>
                <div className="talent-icon" style={{ background: s.color }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="chip-row">{s.chips.map(c => <span className="chip" key={c}>{c}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="talent-footer animate-hidden">
            <div className="talent-ready">Let&apos;s discuss your project</div>
            <button className="btn-hire-sm" onClick={() => scrollTo("contact")}>Learn More &#x2192;</button>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="process-bg" id="process">
        <div className="process-inner">
          <div className="process-layout">
            <div>
              <span className="sec-label animate-hidden">How We Build</span>
              <h2 className="sec1-h2 animate-hidden">How We Build Products</h2>
              <p className="sec-sub animate-hidden">A structured, transparent delivery process &mdash; from your first call to your first launch and beyond.</p>
              <div className="process-grid">
                {PROCESS.map((p,i) => (
                  <div className="process-card animate-hidden" key={i}>
                    <div className="process-num">{p.num}</div>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24 }}>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,.55)", marginBottom: 16, fontStyle: "italic" }}>
                  We think like product owners &mdash; not just developers.
                </p>
                <button className="btn-outline" onClick={() => scrollTo("contact")}>Start a Discovery Call &#x2192;</button>
              </div>
            </div>
            <div className="process-photo">
              <h3>From your first wireframe to your millionth user</h3>
              <p>We embed into your product journey from day one &mdash; aligning technical execution with your business goals at every sprint.</p>
              <StatsRow />
            </div>
          </div>
        </div>
      </section>

      {/* ── BLUE BANNER ── */}
      <section className="blue-banner">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="animate-hidden">We Think Like Product Owners, Not Just Developers.</h2>
          <p className="animate-hidden">From your first wireframe to your millionth user &mdash; we build products that scale.</p>
          <button className="btn-banner animate-hidden" onClick={() => scrollTo("contact")}>Talk to an Expert &#x2192;</button>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className="portfolio-bg" id="portfolio">
        <div className="portfolio-inner">
          <span className="sec-label animate-hidden">Portfolio</span>
          <h2 className="sec-h2 animate-hidden">Recent Projects &amp; Product Experience</h2>
          <p className="sec-sub animate-hidden">A selection of products we&apos;ve designed, built, and scaled across industries.</p>
          <div className="portfolio-categories">
            {PORTFOLIO.map((cat,ci) => (
              <div key={ci} className="animate-hidden">
                <div className="portfolio-cat-label">{cat.category}</div>
                <div className="portfolio-grid">
                  {cat.projects.map((p,pi) => (
                    <div className="portfolio-card" key={pi}>
                      <span className="portfolio-tag">{p.tag}</span>
                      <h4>{p.name}</h4>
                      <p>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="reviews-bg">
        <div className="reviews-inner">
          <span className="sec-label animate-hidden">Client Feedback</span>
          <h2 className=" animate-hidden">What Our Clients Say</h2>
          <div className="reviews-grid">
            {REVIEWS.map((r,i) => (
              <div className="review-card animate-hidden" key={i}>
                <div className="review-stars">{[1,2,3,4,5].map(s => <span className="review-star" key={s}>&#x2605;</span>)}</div>
                <p className="review-text">&ldquo;{r.text}&rdquo;</p>
                <div className="review-author">&mdash; {r.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section" id="why">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="sec-label animate-hidden">Why Parallel Team</span>
          <h2 className="sec-h2 animate-hidden">More Than an Outsourcing Vendor</h2>
          <p className="sec-sub animate-hidden">We embed into your product, align with your goals, and deliver as a true engineering partner &mdash; not just a contractor.</p>
          <div className="why-layout">
            <div className="why-features">
              {WHY.map((w,i) => (
                <div className="why-feat animate-hidden" key={i}>
                  <div className="why-feat-icon">{w.icon}</div>
                  <h4>{w.title}</h4>
                  <p>{w.desc}</p>
                </div>
              ))}
            </div>
            <div className="why-photos">
              <div className="why-photo">
                <div className="why-photo-inner">
                  <h3>Built to Scale With You</h3>
                  <p>Whether you&apos;re launching your first product or scaling to millions of users, our team adapts to your velocity and growth stage without the overhead of traditional outsourcing.</p>
                </div>
              </div>
              <div className="why-photo">
                <div className="why-photo-inner">
                  <h3>AI-Ready Engineering</h3>
                  <p>Every product we build is architected with AI integration in mind &mdash; giving you the flexibility to embed intelligent automation today or unlock it as you grow.</p>
                </div>
              </div>
              <div className="why-photo">
                <div className="why-photo-inner">
                  <h3>30+ Products. 12 Industries.</h3>
                  <p>From fintech and healthcare to mobility and Web3, we bring cross-industry pattern recognition to every engagement &mdash; reducing your risk and shortening your path to launch.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="faq-bg" id="faq">
        <div className="faq-inner">
          <h2 className="sec-h2 animate-hidden">Frequently Asked Questions</h2>
          <div className="faq-list">
            {FAQS.map((f,i) => (
              <div className={`faq-item${openFaq===i?" open":""}`} key={i}>
                <div className="faq-q" onClick={() => setOpenFaq(openFaq===i?null:i)}>
                  <span>{f.q}</span>
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="cta-bg">
        <div className="cta-inner">
          <span className="cta-label animate-hidden">Ready to Build?</span>
          <h2 className="cta-h2 animate-hidden">Let&apos;s Build Something <strong>That Scales.</strong></h2>
          <p className="cta-desc animate-hidden">Whether you&apos;re launching a new product, modernizing an existing platform, or extending your engineering capacity &mdash; Parallel Team can help you move faster with the right strategy and execution.</p>
          <div className="cta-btns animate-hidden">
            <button className="btn-hire" style={{ padding: "13px 30px", fontSize: 15 }} onClick={() => scrollTo("contact")}>Talk to an Expert</button>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>Get My Custom Quote</button>
          </div>
          <p className="cta-support animate-hidden">Confidential discussion &bull; No obligation &bull; Fast response within 24 hours</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src={logo} alt="P" />
            </div>
            <p className="footer-desc">Custom software development partner for startups, enterprises, and growing businesses. Web, mobile, AI &mdash; built to scale.</p>
            <div className="footer-contact">
              <a href="mailto:hello@parallelteam.io">hello@parallelteam.io</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {["Web Application Dev","Mobile App Dev","AI Integration","UI/UX Design","Cloud & Infrastructure"].map(s => (
                <li key={s}><a href="#services" onClick={e => { e.preventDefault(); scrollTo("services"); }}>{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {[["process","Our Process"],["portfolio","Portfolio"],["why","Why Choose Us"],["faq","FAQs"],["contact","Contact Us"]].map(([id,l]) => (
                <li key={id}><a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Parallel Team. All rights reserved.</p>
          <p>Custom Software Development Company</p>
        </div>
      </footer>
    </>
  );
}
