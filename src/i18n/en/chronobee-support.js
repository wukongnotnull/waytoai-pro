export const chronobeeSupport = {
  meta: {"title":"Chrono Bee Support","description":"Chrono Bee support: FAQ, troubleshooting, and contact details."},
  brandHomeLabel: "WayToAI",
  productLabel: "Chrono Bee",
  eyebrow: "Support",
  h1: "Chrono Bee Support",
  updatedLabel: "Updated",
  updatedDate: "2026-08-06",
  leadHtml: "Thanks for using Chrono Bee. This page collects FAQs and contact options to help you solve issues faster.",
  footer: {"navAria":"Related pages","product":"Product","support":"Support","privacy":"Privacy Policy","backHome":"Back to WayToAI"},
  footerTag: "CHRONO BEE · SUPPORT",
  articleHtml: `
<h2>About Chrono Bee</h2>
      <p>Chrono Bee is a time tracking and review tool for iPhone / iPad and Mac. Log activities, browse your footprint, check stats, and optionally use an AI assistant to summarize on-device records. Pro unlocks full features and AI, plus optional iCloud sync.</p>

      <h2>FAQ</h2>
      <div class="doc-faq">
        <details>
          <summary>How do I start recording?</summary>
          <p>Open the Record tab, pick a preset or create an activity, and timing starts. You can add notes and local photo, video, or audio attachments.</p>
        </details>
        <details>
          <summary>How do I manage an in-progress activity?</summary>
          <p>In-progress activities appear on the Record screen and via Live Activity or local notifications (if reminders are on). You can end, adjust, or enrich the entry anytime.</p>
        </details>
        <details>
          <summary>What shows up in Footprint?</summary>
          <p>Footprint lists historical activities on a timeline, with filters and search so you can revisit a day or a category.</p>
        </details>
        <details>
          <summary>How do I export data?</summary>
          <p>Go to Me → Export Data, then save or send the file via the system share sheet. Exports reflect what is stored on the device.</p>
        </details>
        <details>
          <summary>What is iCloud sync? Who can use it?</summary>
          <p>iCloud sync is a Pro feature. When enabled on devices signed into the same Apple ID with sync on, it syncs:</p>
          <ul>
            <li><strong>Text and time information</strong> for in-progress activities and timeline records</li>
            <li><strong>Metadata</strong> such as relative attachment paths</li>
          </ul>
          <p>The following are <strong>not</strong> synced via iCloud:</p>
          <ul>
            <li>Photo, video, or audio media files themselves</li>
            <li>Model API Keys and secret fields in model settings</li>
          </ul>
          <p>If the UI asks you to restart after toggling sync, force-quit the app from the app switcher and reopen so settings apply to the local database.</p>
        </details>
        <details>
          <summary>How do I configure the AI assistant?</summary>
          <p>AI uses bring-your-own-key (BYOK): in Me → Model settings, enter a compatible Base URL, model name, and API Key. Keys stay in Keychain. When using AI, related chat and activity summaries needed by tools go to <strong>the third-party model service you configured</strong>. Use only providers you trust and follow their terms.</p>
        </details>
        <details>
          <summary>Subscriptions and purchases</summary>
          <ul>
            <li>Subscriptions go through the Apple App Store / StoreKit; Apple handles payment.</li>
            <li>View, cancel, or change subscriptions on the paywall or in system Subscriptions.</li>
            <li>Restore purchases on a device signed into the same Apple ID from Pro-related screens.</li>
            <li>Refunds follow Apple’s process (App Store purchase history or <a href="https://reportaproblem.apple.com" rel="noopener noreferrer" target="_blank">reportaproblem.apple.com</a>).</li>
          </ul>
        </details>
        <details>
          <summary>Timer reminders not working?</summary>
          <p>Please confirm:</p>
          <ol>
            <li>System Settings allow Chrono Bee notifications;</li>
            <li>In-app timer reminders are on and match the mode you expect;</li>
            <li>Focus / silent modes are not blocking notifications.</li>
          </ol>
        </details>
        <details>
          <summary>Missing or unreadable media attachments?</summary>
          <p>Media stays on-device only. Uninstalling, clearing local data, or changing devices without copying files can make attachments unavailable. Enabling iCloud sync also <strong>does not</strong> upload media files. Back up important attachments yourself or pair Export Data with local file management.</p>
        </details>
        <details>
          <summary>Mac menu bar unavailable?</summary>
          <p>Confirm Chrono Bee is installed and running on Mac, and the menu bar icon is not hidden in system settings. If it disappears, fully quit and reopen the app.</p>
        </details>
      </div>

      <h2>Recommended troubleshooting</h2>
      <p>Before contacting us, try:</p>
      <ol>
        <li>Update to the latest app version;</li>
        <li>Check network (needed mainly for AI, restore purchases, and iCloud account checks);</li>
        <li>Confirm iCloud account availability (sync issues only);</li>
        <li>Restart the app; if needed, restart the device;</li>
        <li>Note steps to reproduce, device model, OS version, and app version.</li>
      </ol>

      <h2>Contact us</h2>
      <div class="doc-contact">
        <p>If this page doesn’t solve it, email:</p>
        <p><a class="cb-mail" href="mailto:1390128154@qq.com">1390128154@qq.com</a></p>
        <p>Please include:</p>
        <ul>
          <li>Device model and OS version (e.g. iPhone 16 / iOS 18, Mac / macOS)</li>
          <li>Chrono Bee version (Me screen or App Store product page)</li>
          <li>What happened and steps to reproduce</li>
          <li>Screenshots (optional)</li>
        </ul>
        <p>We reply within a reasonable time. Delays may happen outside peak hours — thank you for your patience.</p>
      </div>
`,
}
