// Adapted from Motion Prompt, MIT © 2026 Shohei Ohtaki.
export default `
<a class="skip" href="#gallery" data-t="skip">見本の一覧へ移動</a>



<main>
  <h1 class="sr">Motion Prompt</h1>
  <section id="gallery" class="gallery" aria-labelledby="gallery-h">
    <h2 id="gallery-h" class="sr" data-t="galleryH">見本の一覧</h2>
    <div class="tools">
      <div class="wrap tools-in">
        <div class="tools-side">
          <label class="search">
            <span class="sr" data-t="searchLabel">見本を探す</span>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
            <input type="search" id="q" autocomplete="off" spellcheck="false" placeholder="Search by name or tag" data-t-attr="placeholder:searchPh">
          </label>
          <button type="button" class="btn btn-ghost playtoggle" id="play" aria-pressed="true">
            <svg class="i-pause" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="2.5" width="3.6" height="11" rx="1" fill="currentColor"/><rect x="9.4" y="2.5" width="3.6" height="11" rx="1" fill="currentColor"/></svg>
            <svg class="i-play" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.6v10.8a.6.6 0 0 0 .9.5l9-5.4a.6.6 0 0 0 0-1l-9-5.4a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>
            <span id="play-t">一時停止</span>
          </button>
        </div>
        <div class="chips" id="packs" role="group" aria-label="パックで絞り込む" data-t-attr="aria-label:packFilterLabel"></div>
        <nav id="category-path" class="category-path" aria-label="Category path"></nav>
        <div class="chips chips-sub" id="cats" role="group" aria-label="カテゴリで絞り込む" data-t-attr="aria-label:catFilterLabel" hidden></div>
        <div class="chips chips-sub" id="subcats" role="group" hidden></div>
        <details class="facet-panel" id="facet-panel">
          <summary data-t="refine">按运动手法与触发方式筛选</summary>
          <div class="facet-body">
            <p class="facet-help" data-t="facetHelp">同组多选为“或”，不同组之间为“且”。</p>
            <div id="techniques"></div>
            <div id="triggers"></div>
          </div>
        </details>
        <div class="filter-status" id="filter-status" hidden>
          <div id="active-filters" class="active-filters"></div>
          <button class="clear-filters" id="clear-filters" type="button" data-t="clearFilters">清除全部条件</button>
        </div>
      </div>
    </div>
    <div class="wrap">
      <p class="count" id="count" role="status" aria-live="polite"></p>
      <div id="grid"></div>
      <p class="empty" id="empty" hidden data-t="empty">No matching samples. Try another name or tag.</p>
      <noscript><p class="empty">JavaScript is required for animated previews. <a href="/motion-prompt/api/v1/en/catalog.tsv">Download the catalog</a>.</p></noscript>
    </div>
  </section>


</main>

<footer class="foot">
  <div class="wrap foot-in">
    <span data-t="creditsThanks">感谢</span>
    <a href="https://github.com/showheyohtaki/motion-prompt" rel="noopener">Motion Prompt</a>
    <a href="https://github.com/Seokwoooo/lucian-uxui-prompt" rel="noopener" data-t="webMotion">网页动效</a>
  </div>
</footer>



<dialog class="detail" id="detail" aria-labelledby="d-name">
  <div class="d-bar">
    <p class="d-id"><span class="d-where" id="d-where"></span></p>
    <div class="d-nav">
      <button type="button" class="icon-b playtoggle" id="d-play" aria-pressed="true" aria-label="一時停止">
        <svg class="i-pause" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="2.5" width="3.6" height="11" rx="1" fill="currentColor"/><rect x="9.4" y="2.5" width="3.6" height="11" rx="1" fill="currentColor"/></svg>
        <svg class="i-play" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.6v10.8a.6.6 0 0 0 .9.5l9-5.4a.6.6 0 0 0 0-1l-9-5.4a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>
      </button>
      <button type="button" class="icon-b" id="d-prev" aria-label="前の名前"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button type="button" class="icon-b" id="d-next" aria-label="次の名前"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button type="button" class="icon-b" id="d-close" aria-label="閉じる"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    </div>
  </div>
  <div class="d-body">
    <div class="d-stage"><canvas id="d-canvas" aria-hidden="true"></canvas></div>
    <div class="d-head">
      <h2 id="d-name" tabindex="-1"></h2>
      <p class="d-sub" id="d-sub"></p>
      <p class="d-meaning" id="d-meaning"></p>
      <p class="d-summary" id="d-summary"></p>
    </div>
    <div class="d-main">
      <h3 id="d-ask-h" data-t="dAsk">AIへの頼み方の例</h3>
      <p class="d-ask" id="d-ask"></p>
      <h3 data-t="dSpec">動きの仕様</h3>
      <ul class="d-spec" id="d-spec"></ul>
      <h3 data-t="dUse">使いどころ</h3>
      <p id="d-use"></p>
      <ul class="d-tags" id="d-tags" aria-label="タグ" data-t-attr="aria-label:tagsLabel"></ul>
    </div>
    <div class="d-side">
      <button type="button" class="btn btn-main" id="d-copy-prompt" data-t="copyPrompt">プロンプトをコピー</button>
      <button type="button" class="btn" id="d-copy-code" data-t="copyCode">コードをコピー</button>
      <pre class="d-prompt" id="d-prompt" tabindex="0" aria-label="コピーされるプロンプト" data-t-attr="aria-label:promptLabel"></pre>
      <details class="d-code">
        <summary data-t="showCode">コードを見る</summary>
        <pre id="d-code" tabindex="0"></pre>
      </details>
      <p class="d-links"><a id="d-kit" href="#"></a><a id="d-txt" href="#"></a></p>
      <p class="sr" id="d-live" role="status" aria-live="polite"></p>
    </div>
  </div>
</dialog>

<p class="sr" id="live" role="status" aria-live="polite"></p>




`
