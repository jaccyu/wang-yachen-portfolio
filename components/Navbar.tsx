"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";

const navItems = [
  { label: "首页", href: "#hero" },
  { label: "关于", href: "#about" },
  { label: "数据", href: "#stats" },
  { label: "案例", href: "#cases" },
  { label: "AI工具设计", href: "#ai-tool-design" },
  { label: "作品", href: "#works" },
  { label: "方法论", href: "#methodology" },
  { label: "AI 工作流", href: "#ai-workflow" },
  { label: "联系", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto w-full max-w-7xl rounded-full border border-white/70 bg-linen/86 px-4 py-3 shadow-card backdrop-blur-xl sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" className="flex min-w-0 flex-1 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-700 font-serif text-lg font-bold text-white">王</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-black text-bluegray-800">{profile.name}</span>
              <span className="block truncate text-xs text-bluegray-600">AI 新媒体运营作品集</span>
            </span>
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map(item => (
              <a key={item.href} href={item.href} className="rounded-full px-3 py-2 text-sm font-bold text-bluegray-600 transition hover:bg-sage-50 hover:text-sage-700">
                {item.label}
              </a>
            ))}
          </div>
          <button type="button" className="link-button shrink-0 px-4 lg:hidden" onClick={() => setOpen(value => !value)}>
            菜单
          </button>
        </div>
        {open ? (
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-sage-500/10 pt-3 sm:grid-cols-4 lg:hidden">
            {navItems.map(item => (
              <a key={item.href} href={item.href} className="rounded-full bg-white/60 px-3 py-2 text-center text-sm font-bold text-bluegray-700" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
      </nav>
    </header>
  );
}
