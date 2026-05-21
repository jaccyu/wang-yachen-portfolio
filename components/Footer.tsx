import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="px-5 pb-10 text-center text-sm text-bluegray-500">
      <p>{profile.name} · 新媒体运营个人作品集</p>
      <p className="mt-2">所有案例、图片和链接均可在 data/portfolio.ts 中替换。</p>
    </footer>
  );
}
