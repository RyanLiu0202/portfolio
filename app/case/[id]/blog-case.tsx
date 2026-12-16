export default function BlogCase() {
  return (
    <main className="casePage paper blue">
      <div className="grain" />
      <a className="caseClose" href="/#overseas" aria-label="返回海外内容运营">×</a>
      <section className="casePageHero">
        <div className="caseIntro">
          <span className="eyebrow">InkSonic · 英文博客与 SEO</span>
          <h1>从产品出发做英文博客选题</h1>
          <p className="caseSummary">
            负责 InkSonic 英文博客的选题、写作与发布，一个月内上线 37 篇。围绕 DTF 和 UV DTF 打印产品，把产品能做的事转化为读者找得到、用得上的内容。
          </p>
          <div className="campaignBrief">
            <article>
              <h2>选题怎么做</h2>
              <p>先看产品能帮用户做什么，再从节日节点、顾客日常遇到的问题和网络热点中找切入点。节日选题提供定制灵感，顾客常问的问题写成教程或方法对比，网络热点则先判断是否与打印应用相关，再决定是否跟进。</p>
            </article>
          </div>
        </div>
        <section className="campaignBrief" aria-labelledby="blog-examples">
          <span className="eyebrow" id="blog-examples">选题示例</span>
          <article>
            <h2>感恩节 T 恤设计</h2>
            <p><strong>节日选题</strong> · 围绕家庭聚餐、朋友聚会等场景，整理 20 个定制 T 恤设计点子，展示如何用 DTF 打印实现。</p>
            <p><a href="https://www.inksonic.com/blogs/start-grow/custom-thanksgiving-shirt-ideas-20-designs-you-can-make-with-dtf" target="_blank" rel="noopener noreferrer">查看英文原文 ↗</a></p>
          </article>
          <article>
            <h2>如何在家制作透明贴纸</h2>
            <p><strong>用户问题</strong> · 对比透明贴纸纸、透明胶带转印和 UV DTF 三种做法，说明各自需要的设备和适用场景。</p>
            <p><a href="https://www.inksonic.com/blogs/start-grow/how-to-make-clear-stickers" target="_blank" rel="noopener noreferrer">查看英文原文 ↗</a></p>
          </article>
        </section>
      </section>
      <footer className="caseFooter">
        <a href="/#overseas">← 返回作品集</a>
      </footer>
    </main>
  );
}
