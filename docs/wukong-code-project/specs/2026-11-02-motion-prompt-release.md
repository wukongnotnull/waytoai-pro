# Motion Prompt 合并发布

用户授权合并并发布当前分支。通过PR完成CI检查后合并main，现有GitHub Actions自动部署，再执行线上冒烟与三语页面/关键资源检查。

发布检查发现生产CSP的frame-src none会拦截200项专用DOM预览。仅为三语Motion Prompt HTML路径（含查询参数和index.html）放行固定源https://waytoai.cn/motion-prompt/lucian/previews/，其余路径继续none。同步权威Nginx配置，先备份并nginx -t再reload，失败恢复备份。已核对现网配置和仓库旧版SHA256完全一致。此配置变动只服务该展示页，是发布完整功能的必要步骤。

验收：路径匹配单测；全量CI通过；远程nginx语法检查通过；线上三语200、CSP仅允许专用预览路径、所有原公开页面与敏感路径冒烟正常；浏览器DOM预览能够展示。
