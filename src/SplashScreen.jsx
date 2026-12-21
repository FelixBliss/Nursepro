import React, { useEffect, useRef, useState } from 'react';
import logoSource from './file_00000000ebd48243b0dc27ffa160eb81.png';
import './splash-screen.css';

export default function SplashScreen({ onFinish, durationMs = 2600 }) {
  const [exiting, setExiting] = useState(false);
  const spinRef = useRef(null);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setExiting(true), durationMs);
    const finishTimer = window.setTimeout(() => onFinish?.(), durationMs + 320);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [durationMs, onFinish]);

  return (
    <div className={`nursepro-splash-v2${exiting ? ' is-exiting' : ''}`} role="status" aria-label="Nursepro is loading">
      <div className="splash-v2-gradient" aria-hidden="true"/>
      <svg className="splash-v2-art" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="nursepro-wave-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D8FE1" stopOpacity=".04"/>
            <stop offset="50%" stopColor="#4CC9F0" stopOpacity=".34"/>
            <stop offset="100%" stopColor="#1D8FE1" stopOpacity=".04"/>
          </linearGradient>
        </defs>
        <path d="M230 -20 C290 60 360 80 420 190" stroke="url(#nursepro-wave-glow)" strokeWidth="1.5" fill="none"/>
        <path d="M265 -20 C310 75 340 120 420 150" stroke="url(#nursepro-wave-glow)" strokeWidth="1" fill="none"/>
        <path d="M0 395 L255 395 L272 395 L283 355 L296 445 L311 335 L324 415 L335 395 L390 395" stroke="url(#nursepro-wave-glow)" strokeWidth="2.2" fill="none" className="splash-v2-ecg"/>
        <path d="M-30 710 C60 740 110 810 190 870" stroke="url(#nursepro-wave-glow)" strokeWidth="1.2" fill="none"/>
      </svg>

      <div className="splash-v2-center">
        <img className="splash-v2-logo" src={logoSource} alt="Nursepro logo"/>
        <div className="splash-v2-wordmark"><span>Nurse</span><span>Pro</span></div>
        <p className="splash-v2-tagline">MASTER CLINICAL PROCEDURES &amp; QUIZZES</p>
      </div>

      <div className="splash-v2-footer">
        <div className="splash-v2-spinner" aria-hidden="true"><span/></div>
        <p>Powered by <strong>bliss Innovation</strong></p>
      </div>
    </div>
  );
}
