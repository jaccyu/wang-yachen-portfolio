import type { ArticleWork } from "@/data/portfolio";
import PreviewableImage from "./PreviewableImage";

export default function ArticleCard({ article }: { article: ArticleWork }) {
  return (
    <article className="soft-card overflow-hidden p-3 transition hover:-translate-y-1 hover:shadow-soft">
      <PreviewableImage
        src={article.cover}
        alt={article.title}
        label={article.platform}
        displayMode={article.displayMode}
        previewSrc={article.screenshotUrl}
        objectPosition={article.objectPosition}
        caption={article.caption}
      />
      <div className="p-4">
        <div className="flex flex-wrap gap-2">
          <span className="tag-pill">{article.platform}</span>
          <span className="tag-pill">{article.contentType}</span>
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-bluegray-800">{article.title}</h3>
        <p className="mt-3 text-sm leading-7 text-bluegray-600">{article.summary}</p>
        <p className="mt-4 rounded-2xl bg-sage-50 p-3 text-sm font-bold leading-6 text-bluegray-700">{article.result}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="link-button-primary" href={article.articleUrl} target="_blank" rel="noopener noreferrer">阅读文章</a>
          <a className="link-button" href={article.screenshotUrl} target={article.screenshotUrl.startsWith("http") ? "_blank" : undefined} rel="noreferrer">查看截图</a>
        </div>
      </div>
    </article>
  );
}
