import React, { useEffect, useState } from "react";

const tips = [
  "Did you know? A written contract is always stronger than a verbal agreement in court.",
  "Did you know? You have the right to request a copy of any legal document filed in your name.",
  "Did you know? Missing a hearing date can result in automatic judgment against you.",
  "Did you know? Legal deadlines called 'statutes of limitations' vary by case type.",
  "Did you know? Confidentiality between a lawyer and client is protected by law.",
];

function LegalTipBanner() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % tips.length);
        setFade(true);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="legal-tip-banner">
      <span className="tip-label">⚖ Legal Tip</span>
      <span className="tip-text" style={{ opacity: fade ? 1 : 0 }}>{tips[index]}</span>
    </div>
  );
}

export default LegalTipBanner;
