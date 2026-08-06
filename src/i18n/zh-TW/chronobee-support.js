export const chronobeeSupport = {
  meta: {"title":"Chrono Bee 技術支援","description":"Chrono Bee 技術支援：常見問題、排查步驟與聯繫方式。"},
  brandHomeLabel: "AI之道官網",
  productLabel: "Chrono Bee",
  eyebrow: "Support",
  h1: "Chrono Bee 技術支援",
  updatedLabel: "更新",
  updatedDate: "2026-08-06",
  leadHtml: "感謝使用 Chrono Bee。這裡彙總常見問題與聯繫方式，幫助你更快解決問題。",
  footer: {"navAria":"相關頁面","product":"產品頁","support":"技術支援","privacy":"隱私政策","backHome":"返回官網"},
  footerTag: "CHRONO BEE · SUPPORT",
  articleHtml: `
<h2>關於 Chrono Bee</h2>
      <p>Chrono Bee 是一款時間記錄與複盤工具，支援在 iPhone / iPad 與 Mac 上記錄活動、浏覽足跡、查看統計，并可選用 AI 助手基於本機記錄做總结。Pro 訂閱可解鎖全部功能與 AI 能力，以及可選的 iCloud 同步。</p>

      <h2>常見問題</h2>
      <div class="doc-faq">
        <details>
          <summary>如何開始記錄？</summary>
          <p>打開「記錄」頁，選擇預設活動或新建活動後即可開始計時。記錄可附加說明文字，以及照片、影片、音訊等本地附件。</p>
        </details>
        <details>
          <summary>進行中的活動如何管理？</summary>
          <p>進行中的活動會显示在記錄頁，并可透過 Live Activity、本地通知（若已開啟提醒）等方式查看狀態。你可隨時結束、调整或补充本條記錄。</p>
        </details>
        <details>
          <summary>「足跡」裡能看到什么？</summary>
          <p>「足跡」按時間線展示历史活動，支援按分類等條件筛選與搜索，方便回顾某一天或某一類活動。</p>
        </details>
        <details>
          <summary>如何匯出資料？</summary>
          <p>进入「我的 → 資料匯出」，將本機活動記錄匯出為檔案後，可透過系統分享面板保存或發送。匯出內容以裝置本地已保存的資料為準。</p>
        </details>
        <details>
          <summary>iCloud 同步是什么？谁可用？</summary>
          <p>iCloud 同步為 Pro 專属功能。開啟後，可在你登入同一 Apple ID、并打開同步的裝置之間同步：</p>
          <ul>
            <li>進行中活動與時間線記錄的<strong>文字與時間資訊</strong></li>
            <li>附件的相對路徑等<strong>元資料</strong></li>
          </ul>
          <p>以下內容<strong>不會</strong>透過 iCloud 同步：</p>
          <ul>
            <li>照片、影片、音訊等媒體檔案本身</li>
            <li>模型 API Key 與模型配置中的密鑰資訊</li>
          </ul>
          <p>開啟或關閉同步後，若界面提示需要重启，請從多任务中滑掉 App 再重新打開，設定才會應用到本地資料庫。</p>
        </details>
        <details>
          <summary>AI 助手需要怎么配置？</summary>
          <p>AI 功能采用「自带密鑰」（BYOK）模式：你需在「我的 → 模型配置」中自行填写兼容的 Base URL、模型名與 API Key。密鑰保存在本機鑰匙串中。使用 AI 時，相關對話與工具所需的活動摘要會發送到<strong>你所配置的第三方模型服務</strong>，請仅使用你信任的服務商，并遵守其服務條款。</p>
        </details>
        <details>
          <summary>訂閱與購買問題</summary>
          <ul>
            <li>訂閱透過 Apple App Store / StoreKit 完成，由 Apple 處理支付。</li>
            <li>可在付費墙或系統「訂閱」管理中查看、取消或更改訂閱。</li>
            <li>恢復購買：在已用同一 Apple ID 登入的裝置上，於 Pro 相關頁面選擇「恢復購買」。</li>
            <li>退款請透過 Apple 的標準退款流程處理（App Store 購買記錄或 <a href="https://reportaproblem.apple.com" rel="noopener noreferrer" target="_blank">reportaproblem.apple.com</a>）。</li>
          </ul>
        </details>
        <details>
          <summary>計時提醒不工作？</summary>
          <p>請确認：</p>
          <ol>
            <li>系統設定中已允许 Chrono Bee 發送通知；</li>
            <li>App 内「計時提醒」已開啟，且模式符合你的预期；</li>
            <li>裝置未開啟可能限制通知的專注模式 / 静音相關設定。</li>
          </ol>
        </details>
        <details>
          <summary>媒體附件丢失或無法打開？</summary>
          <p>媒體檔案仅保存在本機。若解除安裝 App、清理本地資料，或在未拷贝檔案的情況下更换裝置，附件可能無法存取。啟用 iCloud 同步也<strong>不會</strong>上傳媒體檔案本身。重要附件請自行備份或使用資料匯出配合本地檔案管理。</p>
        </details>
        <details>
          <summary>Mac 菜單栏無法使用？</summary>
          <p>請确認已在 Mac 上安装并运行 Chrono Bee，且未在系統設定中隐藏菜單栏圖標。若圖標消失，可尝试完全退出後重新打開 App。</p>
        </details>
      </div>

      <h2>推荐排查步骤</h2>
      <p>反馈問題前，可先尝试：</p>
      <ol>
        <li>將 App 更新到最新版本；</li>
        <li>确認網路（仅 AI 调用、恢復購買、iCloud 帳號狀態检查等场景需要）；</li>
        <li>检查 iCloud 帳號是否可用且已登入（仅同步相關問題）；</li>
        <li>重启 App；仍异常時重启裝置；</li>
        <li>記錄大致操作步骤、裝置型號、系統版本與 App 版本，便於我們複現。</li>
      </ol>

      <h2>聯繫我們</h2>
      <div class="doc-contact">
        <p>如上述內容未能解决問題，欢迎發郵件：</p>
        <p><a class="cb-mail" href="mailto:1390128154@qq.com">1390128154@qq.com</a></p>
        <p>建議在郵件中注明：</p>
        <ul>
          <li>裝置型號與系統版本（如 iPhone 16 / iOS 18、Mac / macOS）</li>
          <li>Chrono Bee 版本號（可在「我的」或 App Store 產品頁查看）</li>
          <li>問題現象與複現步骤</li>
          <li>相關截圖（可選）</li>
        </ul>
        <p>我們會在合理時間内回覆。非工作高峰期可能稍有延迟，感谢理解。</p>
      </div>
`,
}
