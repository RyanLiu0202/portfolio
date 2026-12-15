export default function RedditCase() {
  return (
    <main className="casePage paper blue">
      <div className="grain" />
      <a className="caseClose" href="/#overseas" aria-label="返回海外内容运营">×</a>
      <section className="casePageHero">
        <div className="caseIntro">
          <span className="eyebrow">InkSonic · 海外社区运营</span>
          <h1>Reddit 社区从 0 到 1</h1>
          <p className="caseSummary">创建品牌社区 r/InkSonicOfficial，策划并发布英文欢迎帖，介绍社区定位并邀请打印用户分享实际使用中的问题。</p>
          <div className="campaignBrief">
            <article>
              <h2>首帖怎么写</h2>
              <p>简短介绍 InkSonic 和产品用途，把后续内容定位在打印技巧、设备设置和故障排查，再用一个具体问题收尾：你在 DTF 打印中最头疼的是什么？</p>
            </article>
          </div>
        </div>
        <figure className="redditEvidence">
          <a href="/cases/inksonic-reddit-first-post.png" target="_blank" rel="noopener">
            <img src="/cases/inksonic-reddit-first-post.png" alt="InkSonic 官方 Reddit 社区英文欢迎帖截图" />
          </a>
          <figcaption>InkSonic 社区首帖 · 点击查看大图 ↗</figcaption>
        </figure>
      </section>
      <footer className="caseFooter">
        <a href="/#overseas">← 返回作品集</a>
      </footer>
    </main>
  );
}
