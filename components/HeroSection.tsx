"use client";

import { motion } from "framer-motion";
import { profile, stats } from "@/data/portfolio";

export default function HeroSection() {
  const [heroName, heroRole] = profile.heroTitle.split("｜");
  const roleParts = (heroRole || profile.role).replace("新媒体运营", "|新媒体运营").split("|").filter(Boolean);

  return (
    <section id="hero" className="section-shell pt-32 lg:pt-40">
      <div className="grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
        <motion.div className="min-w-0" initial={false}>
          <p className="eyebrow">Portfolio 2026</p>
          <h1 className="mt-5 max-w-[calc(100vw-2.5rem)] font-serif text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.03em] text-bluegray-800 sm:text-6xl lg:text-7xl">
            <span className="block">{heroName}</span>
            <span className="block">
              {roleParts.map(part => (
                <span className="block sm:inline" key={part}>{part}</span>
              ))}
            </span>
          </h1>
          <p className="mt-6 max-w-[calc(100vw-2.5rem)] text-lg leading-9 text-bluegray-600 sm:max-w-2xl">{profile.heroSubtitle}</p>
          <div className="mt-7 flex max-w-[calc(100vw-2.5rem)] flex-wrap gap-2 sm:max-w-2xl">
            {profile.tags.map(tag => (
              <span className="tag-pill" key={tag}>{tag}</span>
            ))}
          </div>
          <div className="mt-9 flex max-w-[calc(100vw-2.5rem)] flex-wrap gap-3 sm:max-w-2xl">
            <a className="link-button-primary" href="#cases">查看代表案例</a>
            <a className="link-button" href="#works">查看作品</a>
            <a className="link-button" href={profile.resumeUrl} target="_blank" rel="noreferrer">下载简历</a>
            <a className="link-button" href="#contact">联系我</a>
          </div>
        </motion.div>

        <motion.div
          className="soft-card relative min-w-0 overflow-hidden p-5 sm:p-7"
          initial={false}
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-apricot-100" />
          <div className="absolute -bottom-20 left-8 h-56 w-56 rounded-full bg-sage-100" />
          <div className="relative">
            <div className="rounded-4xl bg-white/62 p-6">
              <p className="text-sm font-bold text-sage-700">一人内容中台能力视图</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {stats.slice(0, 6).map(item => (
                  <div key={item.label} className="rounded-3xl border border-sage-500/10 bg-linen/85 p-4">
                    <b className="block font-serif text-3xl text-bluegray-800">{item.value}</b>
                    <span className="mt-1 block text-sm font-bold text-bluegray-700">{item.label}</span>
                    {item.note ? <span className="mt-2 block text-xs leading-5 text-bluegray-500">{item.note}</span> : null}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-4xl border border-white/70 bg-sage-700 p-6 text-white shadow-card">
              <p className="text-sm opacity-80">{profile.location}</p>
              <p className="mt-3 text-base leading-8">{profile.summary}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
