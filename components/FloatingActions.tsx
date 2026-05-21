"use client";

import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a className="rounded-full bg-sage-700 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-sage-500" href="#contact">
        联系我
      </a>
      {showTop ? (
        <button
          type="button"
          className="rounded-full border border-sage-500/20 bg-linen/90 px-5 py-3 text-sm font-black text-bluegray-800 shadow-card backdrop-blur transition hover:-translate-y-0.5"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          返回顶部
        </button>
      ) : null}
    </div>
  );
}
