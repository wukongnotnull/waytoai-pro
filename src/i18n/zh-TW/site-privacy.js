export const sitePrivacy = {
  meta: {
    title: '網站隱私說明',
    description: 'AI之道官網如何使用自建Umami做訪問概覽：收集什麼、用於什麼、資料放在哪',
  },
  brandHomeLabel: 'AI之道',
  eyebrow: 'Privacy',
  h1: '網站隱私說明',
  effectiveLabel: '生效',
  updatedLabel: '更新',
  effectiveDate: '2026-09-04',
  updatedDate: '2026-09-04',
  leadHtml:
    '本說明涵蓋<strong>waytoai.cn</strong>網站（含各語言與產品頁）的訪問統計。Chrono Bee等<strong>應用內</strong>資料仍以各產品隱私政策為準。',
  operatorHtml:
    '<strong>營運方：</strong>悟空非空也 · <strong>聯絡信箱：</strong><a href="mailto:1390128154@qq.com">1390128154@qq.com</a>',
  footer: { navAria: '相關頁面', backHome: '返回首頁' },
  footerTag: 'WAYTOAI · PRIVACY',
  articleHtml: `
<h2>1. 我們收集什麼</h2>
<p>為了解官網如何被造訪，我們在正式站waytoai.cn載入自建的<strong>Umami</strong>。瀏覽器會向<code>analytics.waytoai.cn</code>回報頁面路徑、來源（referrer）、大致裝置與瀏覽器資訊等彙總指標。我們用它們查看瀏覽量、獨立訪客估算、熱門路徑與來源分布。</p>
<p>我們<strong>不</strong>用這些資料做廣告畫像，也<strong>不</strong>做跨站行銷追蹤。</p>

<h2>2. 儀表板與子網域</h2>
<p>統計服務跑在我們自己的伺服器上，對外主機名為<code>analytics.waytoai.cn</code>。查看報表需要登入；我們關閉公開分享連結。採集腳本可被訪客瀏覽器存取，這不等於報表對公眾開放。</p>

<h2>3. IP與Cookie</h2>
<p>Umami報表<strong>不保存原始IP</strong>。採集子網域的Web訪問日誌已關閉。伺服器端可能瞬間使用請求位址產生訪客雜湊或粗略地區，不把原始位址寫入可查詢的營運報表。</p>
<p>Umami預設可在無Cookie的情況下運作。因此本站不彈同意條：腳本僅在正式域名waytoai.cn載入，本機與預覽環境不上報。</p>

<h2>4. 用途與期限</h2>
<p>僅用於營運概覽與改進網站。保留期限以Umami後台設定為準，一般為滾動彙總，不作廣告用途。</p>

<h2>5. 聯絡</h2>
<p>如有疑問或權利請求，請寫信至<a href="mailto:1390128154@qq.com">1390128154@qq.com</a>。</p>
`,
}
