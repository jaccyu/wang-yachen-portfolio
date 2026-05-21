import Image from "next/image";
import { contacts } from "@/data/portfolio";

const showActionButtons = false;

export default function ContactSection() {
  return (
    <section id="contact" className="section-shell">
      <div className="soft-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1fr_.72fr]">
          <div className="p-7 sm:p-10">
            <p className="eyebrow">Contact</p>
            <h2 className="magazine-title mt-3">如果你想找一位懂内容、懂转化，也愿意用 AI 搭系统的新媒体运营</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-bluegray-600">
              可以通过邮箱、手机或微信联系我，后续也可以按需开放更多联系入口。
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-sage-50 p-5">
                <p className="text-sm font-bold text-sage-700">邮箱</p>
                <a className="mt-2 block text-lg font-black text-bluegray-800" href={`mailto:${contacts.email}`}>{contacts.email}</a>
              </div>
              <div className="rounded-3xl bg-apricot-50 p-5">
                <p className="text-sm font-bold text-apricot-500">手机</p>
                <a className="mt-2 block text-lg font-black text-bluegray-800" href={`tel:${contacts.phone}`}>{contacts.phone}</a>
              </div>
            </div>
            {showActionButtons && (
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="link-button-primary" href={contacts.resumeUrl} target="_blank" rel="noreferrer">下载简历 PDF</a>
                <a className="link-button" href={contacts.bossUrl} target={contacts.bossUrl.startsWith("http") ? "_blank" : undefined} rel="noreferrer">Boss 直聘入口</a>
                <a className="link-button" href={contacts.miniProgramUrl} target={contacts.miniProgramUrl.startsWith("http") ? "_blank" : undefined} rel="noreferrer">微信小程序入口</a>
              </div>
            )}
          </div>
          <div className="border-t border-sage-500/10 bg-sage-50/75 p-7 lg:border-l lg:border-t-0">
            <div className="flex h-full items-center justify-center">
              <div className="w-full max-w-[260px] text-center">
                <div className="mx-auto inline-flex rounded-2xl bg-white p-3 shadow-soft ring-1 ring-sage-500/10">
                  <Image
                    src={contacts.wechatQr}
                    alt="微信扫码联系"
                    width={192}
                    height={192}
                    priority
                    unoptimized
                    className="h-44 w-44 rounded-xl object-contain sm:h-48 sm:w-48"
                  />
                </div>
                <p className="mt-4 text-base font-black text-bluegray-800">微信扫码联系</p>
                <p className="mt-2 text-sm leading-6 text-bluegray-600">添加微信，沟通作品、岗位与合作需求。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
