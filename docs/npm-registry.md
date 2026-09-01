# npm 源：仓库走官方源，镜像是个人偏好

## 结论先说

- 仓库**不再**提交 `.npmrc`，`package-lock.json` 里 152 条 `resolved` 全部指向 `https://registry.npmjs.org`。
- 想用国内镜像加速，**写到你自己的 `~/.npmrc`**，不要写进仓库。
- `.npmrc` 已进 `.gitignore`，你在仓库根目录建的本地 `.npmrc` 不会被误提交。

## 为什么改

仓库里原本提交了这一行：

```
registry=https://registry.npmmirror.com
```

提交在仓库里的 `.npmrc` 对**所有人**生效，包括 CI。于是：

1. **CI 的 `npm ci` 从第三方镜像拉全部依赖。** GitHub Actions 每次构建都从 `registry.npmmirror.com`
   下载 149 个包。这个源不在 npm 官方信任边界内，我们对它的运维、准入、被投毒后的响应速度一无所知。
2. **拿不到 provenance。** npm 官方源支持 [npm provenance](https://docs.npmjs.com/generating-provenance-statements)
   （把包和它的构建流水线绑定的签名证明）。走镜像就没有这个链路。
3. **`npm audit` 形同虚设。** audit 要向 registry 的 advisory 接口查询，镜像不一定提供等价数据。

镜像本身没错——在国内它确实快很多。错的是**把个人网络环境的选择写进仓库，让 CI 也跟着走**。

### 顺带做的一次校验：镜像没有投毒

改之前做过一次验证：把旧 lockfile 里 149 条 `registry.npmmirror.com` 原样替换成
`registry.npmjs.org`，**`integrity` 哈希一个字都不动**，然后 `npm ci`。

结果全部通过。也就是说 npmmirror 当时分发的 tarball 与官方源**逐字节一致**，历史上没有被篡改过。
这次改动是收缩信任面，不是在善后一次投毒。

## 本地怎么用镜像

写到**用户级**配置，不碰仓库：

```bash
# 全局切到国内镜像
npm config set registry https://registry.npmmirror.com

# 确认写进的是 ~/.npmrc 而不是仓库
npm config get registry
npm config list | grep -i 'config file'
```

改回官方源：

```bash
npm config delete registry
```

只想临时用一次，不留配置：

```bash
npm install --registry=https://registry.npmmirror.com
```

### 注意：镜像会让 lockfile 里的版本落后

镜像同步有延迟。用镜像跑 `npm install` 更新依赖时，解析到的可能是比官方源旧的版本。
本次从镜像切回官方源重新解析，70 个包的版本往前跳了一截（例如 `vitest` 4.1.3 → 4.1.11、
`vite` 6.4.1 → 6.4.3、`bootstrap` 5.3.0 → 5.3.8），全部落在 `package.json` 已声明的
semver 范围内——说明旧 lockfile 是在镜像滞后的状态下生成的。

**要改依赖版本时，请用官方源解析**，再把 lockfile 提交上去：

```bash
npm install --registry=https://registry.npmjs.org <pkg>
```

或者临时把本地 registry 切回官方源再装。

## 生成 lockfile 的注意事项

如果你需要重算 `package-lock.json`：

```bash
# 确认当前解析用的是官方源
npm config get registry     # 应为 https://registry.npmjs.org/

rm package-lock.json
npm install
```

提交前自查，`registry.npmmirror.com` 必须是 0 条：

```bash
grep -c 'registry.npmmirror.com' package-lock.json   # 期望 0
grep -c 'registry.npmjs.org'     package-lock.json   # 期望 >0
```

`src/vendor/vendor-css.test.js` 里有一条守卫测试盯着这件事，镜像 URL 混回 lockfile 会让
`npm test` 失败。

## 依赖是从哪来的，一句话

| 东西 | 来源 |
| --- | --- |
| Bootstrap CSS / JS | npm `bootstrap`，Vite 打包进产物 |
| Font Awesome CSS / 字体 | npm `@fortawesome/fontawesome-free`，Vite 打包进产物 |
| Fonts | npm `@fontsource/*`，Vite 打包进产物（不再走 Google Fonts CDN） |
| Qnoto 安装包 | 构建时从 GitHub Releases 拉取并校验，见 `scripts/sync-qnoto-dmg.mjs` |
