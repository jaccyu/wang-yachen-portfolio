import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsGrid from "@/components/StatsGrid";
import CaseStudyCard from "@/components/CaseStudyCard";
import WorkGallery from "@/components/WorkGallery";
import ArticleCard from "@/components/ArticleCard";
import VideoCard from "@/components/VideoCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import AIWorkflow from "@/components/AIWorkflow";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import PreviewableImage from "@/components/PreviewableImage";
import FloatingActions from "@/components/FloatingActions";
import { aiCoverWorks, aiToolProject, articles, caseStudies, designWorks, newsCases, platformShowcases, platforms, prCases, profile, stats, videos, workflows } from "@/data/portfolio";

export default function Home() {
  const featuredNews = newsCases[0];
  const supportingNews = newsCases.slice(1, 3);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        <section id="about" className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
            <SectionHeader eyebrow="About" title="关于我" description="我更关注内容背后的业务目标：谁会看、为什么看、看完做什么，以及如何把经验变成可复用流程。" />
            <div className="grid gap-4">
              {profile.about.map(item => (
                <div key={item} className="soft-card p-6 text-base leading-8 text-bluegray-700">{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="section-shell">
          <SectionHeader eyebrow="Core Data" title="核心数据" description="让面试官先看见结果，再进入具体案例。" />
          <StatsGrid stats={stats} />
        </section>

        <section id="platforms" className="section-shell">
          <SectionHeader eyebrow="Platform Results" title="平台运营及成果" description="不同平台承担不同任务：公众号做信息承接，短视频做场景触达，小红书做种草，头条扩大分发。" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {platforms.map(item => (
              <article key={item.name} className="soft-card p-6">
                <h3 className="font-serif text-2xl font-semibold text-bluegray-800">{item.name}</h3>
                <p className="mt-4 text-sm font-bold leading-7 text-sage-700">{item.role}</p>
                <p className="mt-4 text-sm leading-7 text-bluegray-600">{item.result}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {platformShowcases.map(item => (
              <article key={item.id} className="soft-card overflow-hidden p-3">
                <PreviewableImage
                  src={item.image}
                  alt={item.title}
                  label={item.category}
                  displayMode={item.displayMode}
                  previewSrc={item.previewSrc || item.image}
                  objectPosition={item.objectPosition}
                  caption={item.caption}
                  className="!h-[230px]"
                />
                <div className="p-4">
                  <span className="tag-pill">{item.category}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-bluegray-800">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="cases" className="section-shell">
          <SectionHeader eyebrow="Case Studies" title="重点案例" description="每个案例用背景、目标、策略、执行、结果和作品链接组织，方便快速判断业务理解和落地能力。" />
          <div className="grid gap-8">
            {caseStudies.map((caseStudy, index) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} index={index} />
            ))}
          </div>
        </section>

        <section id="ai-tool-design" className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
            <div>
              <p className="eyebrow">AI Tool Design</p>
              <h2 className="magazine-title mt-3">AI工作流工具设计｜小红书内容生成器</h2>
              <p className="mt-5 text-lg leading-9 text-bluegray-700">{aiToolProject.subtitle}</p>
              <p className="mt-5 text-base leading-8 text-bluegray-600">{aiToolProject.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {aiToolProject.tags.map(tag => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="link-button-primary" href={aiToolProject.toolUrl} target="_blank" rel="noopener noreferrer">
                  查看工具界面
                </a>
                <a className="link-button" href="#ai-tool-details">
                  查看项目说明
                </a>
              </div>
            </div>

            <div className="soft-card overflow-hidden p-3">
              <div className="rounded-[20px] border border-white/80 bg-white/75">
                <div className="flex items-center gap-2 border-b border-sage-500/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sage-500" />
                  <span className="ml-2 min-w-0 truncate rounded-full bg-linen px-4 py-1.5 text-xs font-bold text-bluegray-500">xhs-content-generator / 工作台预览</span>
                </div>
                <div className="h-[360px] overflow-hidden rounded-b-[20px] bg-white sm:h-[430px]">
                  <iframe
                    title="小红书内容生成器工具界面预览"
                    src={aiToolProject.toolUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts"
                  />
                </div>
              </div>
            </div>
          </div>

          <div id="ai-tool-details" className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="soft-card p-6">
              <span className="tag-pill">项目角色</span>
              <p className="mt-4 text-sm font-bold leading-7 text-bluegray-700">{aiToolProject.role}</p>
            </article>
            <article className="soft-card p-6">
              <span className="tag-pill">工具类型</span>
              <p className="mt-4 text-sm font-bold leading-7 text-bluegray-700">{aiToolProject.toolType}</p>
            </article>
            <article className="soft-card p-6">
              <span className="tag-pill">项目定位</span>
              <p className="mt-4 text-sm font-bold leading-7 text-bluegray-700">运营 + AI工具设计 + 产品思维 + 自动化意识</p>
            </article>
          </div>

          <div className="mt-14">
            <SectionHeader
              eyebrow="Problem To Workflow"
              title="为什么要做这个工具"
              description="我把内容运营中的高频动作整理成一个集成式工作台，通过页面化工具把内容生产流程标准化、模块化，让运营人员可以更快完成从选题到发布前检查的流程。"
            />
            <div className="grid gap-5 md:grid-cols-2">
              {aiToolProject.painPoints.map((item, index) => (
                <article key={item.pain} className="soft-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-700 text-sm font-black text-white">{index + 1}</span>
                    <h3 className="font-serif text-xl font-semibold text-bluegray-800">{item.pain}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-bluegray-600">{item.solution}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <SectionHeader
              eyebrow="Core Functions"
              title="核心功能展示"
              description="每个功能都来自真实运营环节，不是为了展示技术，而是为了让选题、文案、封面、排期和质检变得更顺手。"
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {aiToolProject.features.map(feature => (
                <article key={feature.title} className="soft-card p-6">
                  <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-white px-4 text-sm font-black text-sage-700 shadow-card">{feature.marker}</span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold leading-tight text-bluegray-800">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{feature.description}</p>
                  <p className="mt-4 rounded-[18px] bg-white/65 px-4 py-3 text-xs font-bold leading-6 text-bluegray-600">{feature.ability}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
            <div>
              <p className="eyebrow">Capability Summary</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-bluegray-800 sm:text-4xl">这个项目体现了我的什么能力？</h3>
              <p className="mt-5 text-base leading-8 text-bluegray-600">{aiToolProject.interviewLine}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {aiToolProject.abilities.map((ability, index) => (
                <article key={ability.title} className="soft-card p-5">
                  <span className="text-sm font-black text-sage-700">0{index + 1}</span>
                  <h4 className="mt-2 font-serif text-xl font-semibold text-bluegray-800">{ability.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{ability.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <SectionHeader
              eyebrow="Project Output"
              title="项目成果表达"
              description="通过这个工具，我把小红书内容生产中的多个重复环节进行集中管理，让选题整理、文案生成、封面提示词、内容检查等步骤形成更清晰的工作流。这个项目也让我具备了用 AI 解决实际运营问题的能力，而不是只停留在“会使用 AI 工具”的层面。"
            />
            <div className="grid gap-5 md:grid-cols-3">
              {aiToolProject.results.map(result => (
                <article key={result.title} className="soft-card p-6">
                  <h3 className="font-serif text-2xl font-semibold leading-tight text-bluegray-800">{result.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-bluegray-600">{result.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="works" className="section-shell">
          <SectionHeader eyebrow="Design Taste" title="设计及审美展示" description="作品墙用于展示封面、活动视觉、结案页和 AI 批量海报风格；后续只需要替换 data/portfolio.ts 中的图片路径。" />
          <WorkGallery works={designWorks} />
        </section>

        <section id="ai-covers" className="section-shell">
          <SectionHeader
            eyebrow="AI Cover Design"
            title="AI生成小红书封面图展示"
            description="能够根据小红书平台特性与内容主题，结合标题提炼、信息层级、数据可视化与视觉排版，使用 AI 辅助完成具有传播力的封面图设计。"
          />
          <div className="mb-8 flex flex-wrap gap-3">
            {["选题视觉化", "数据信息图封面", "房产类爆款封面表达"].map(item => (
              <span key={item} className="tag-pill">{item}</span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aiCoverWorks.map(item => (
              <article key={item.id} className="soft-card overflow-hidden p-3 transition hover:-translate-y-1 hover:shadow-soft">
                <PreviewableImage
                  src={item.image}
                  alt={item.title}
                  label={item.category}
                  displayMode="article"
                  cropMode="contain"
                  previewSrc={item.image}
                  caption={item.description}
                  className="!h-[360px] sm:!h-[420px]"
                />
                <div className="p-4">
                  <span className="tag-pill">{item.category}</span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-bluegray-800">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-bluegray-600">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="articles" className="section-shell">
          <SectionHeader eyebrow="Articles" title="文章作品" description="突出平台、内容类型、结果数据和可点击查看的文章与截图。" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {articles.map(article => <ArticleCard key={article.id} article={article} />)}
          </div>
        </section>

        <section id="videos" className="section-shell">
          <SectionHeader eyebrow="Short Videos" title="短视频作品" description="展示脚本、拍摄、剪辑、发布和复盘中的个人贡献。" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {videos.map(video => <VideoCard key={video.id} video={video} />)}
          </div>
        </section>

        <section id="pr" className="section-shell">
          <SectionHeader eyebrow="PR & KOL" title="PR 达人案例" description="从达人匹配到结款结案，用标准流程降低沟通成本、沉淀链接截图和数据。" />
          <div className="soft-card mb-6 overflow-x-auto p-5">
            <div className="flex min-w-max items-center gap-2">
              {workflows.prProcess.map((step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-full bg-white px-4 py-3 text-sm font-black text-bluegray-700 shadow-card">{step}</span>
                  {index < workflows.prProcess.length - 1 ? <span className="text-sage-500">→</span> : null}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {prCases.map(item => (
              <article key={item.id} className="soft-card overflow-hidden p-3">
                <PreviewableImage
                  src={item.screenshot}
                  alt={item.title}
                  label={item.platform}
                  displayMode={item.displayMode}
                  previewSrc={item.screenshot}
                  objectPosition={item.objectPosition}
                  caption={item.caption}
                />
                <div className="p-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="tag-pill">{item.platform}</span>
                    <span className="tag-pill">{item.category}</span>
                    <span className="tag-pill">{item.status}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-bluegray-800">{item.title}</h3>
                  <p className="mt-2 text-sm font-bold text-sage-700">{item.creator}</p>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a className="link-button-primary" href={item.publishUrl} target="_blank" rel="noopener noreferrer">查看达人发布链接 →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="news" className="section-shell">
          <SectionHeader eyebrow="News Release" title="新闻稿发布展示" description="用于展示活动传播、项目节点和品牌公信力沉淀。" />
          <article className="soft-card overflow-hidden p-3">
            <div className="grid gap-0 overflow-hidden rounded-[20px] bg-white/55 lg:grid-cols-[1.05fr_.95fr]">
              <PreviewableImage
                src={featuredNews.image}
                alt={featuredNews.title}
                label={featuredNews.media}
                displayMode={featuredNews.displayMode}
                previewSrc={featuredNews.image}
                objectPosition={featuredNews.objectPosition}
                caption={featuredNews.caption}
                className="!h-[360px] rounded-none lg:!h-[430px]"
              />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2">
                  <span className="tag-pill">{featuredNews.media}</span>
                  <span className="tag-pill">{featuredNews.type}</span>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-bluegray-800">{featuredNews.title}</h3>
                <p className="mt-4 text-sm leading-7 text-bluegray-600">{featuredNews.summary}</p>
                <div className="mt-5 rounded-3xl bg-sage-50 p-4 text-sm font-bold leading-7 text-bluegray-700">
                  发布平台与版面截图用于证明项目传播、媒体背书和活动节点内容沉淀；页面只展示重点版面，点开查看完整新闻稿长图。
                </div>
                <a className="mt-6 inline-flex text-sm font-bold text-sage-700" href={featuredNews.url} target={featuredNews.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">查看发布链接 →</a>
              </div>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {supportingNews.map(item => (
                <div key={item.id} className="grid gap-4 rounded-[20px] bg-[#F8F7F2] p-3 sm:grid-cols-[180px_1fr]">
                  <PreviewableImage
                    src={item.image}
                    alt={item.title}
                    label={item.media}
                    displayMode={item.displayMode}
                    previewSrc={item.image}
                    objectPosition={item.objectPosition}
                    caption={item.caption}
                    className="!h-[220px]"
                  />
                  <div className="p-2">
                    <div className="flex flex-wrap gap-2">
                      <span className="tag-pill">{item.media}</span>
                      <span className="tag-pill">{item.type}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-bluegray-800">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-bluegray-600">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section id="methodology" className="section-shell">
          <SectionHeader eyebrow="Methodology" title="新媒体方法论" description="不是单点做内容，而是把内容从产品理解一路推到转化优化。" />
          <ProcessTimeline steps={workflows.methodology} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {workflows.methodologyAssets.map(item => (
              <article key={item.id} className="soft-card overflow-hidden p-3">
                <PreviewableImage
                  src={item.image}
                  alt={item.title}
                  label={item.category}
                  displayMode={item.displayMode}
                  previewSrc={item.previewSrc || item.image}
                  objectPosition={item.objectPosition}
                  caption={item.caption}
                  className="!h-[330px] lg:!h-[360px]"
                />
                <div className="p-4">
                  <span className="tag-pill">{item.category}</span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-bluegray-800">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ai-workflow" className="section-shell">
          <SectionHeader eyebrow="AI Workflow" title="AI 自动化工作流展示" description="展示自动化看板、信息抓取、任务流转和内容推送，把重复搜集与分发工作沉淀成可持续流程。" />
          <AIWorkflow />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {workflows.aiAssets.map(item => (
              <article key={item.id} className="soft-card overflow-hidden p-3">
                <PreviewableImage
                  src={item.image}
                  alt={item.title}
                  label={item.category}
                  displayMode={item.displayMode}
                  previewSrc={item.previewSrc || item.image}
                  objectPosition={item.objectPosition}
                  caption={item.caption}
                  className="!h-[320px] sm:!h-[350px]"
                />
                <div className="p-4">
                  <span className="tag-pill">{item.category}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-bluegray-800">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
      <FloatingActions />
      <Footer />
    </>
  );
}
