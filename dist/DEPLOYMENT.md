# 部署说明

## 构建完成时间
2025/11/6 09:49:58

## 文件列表
- index.html (压缩后的主页面)
- styles.min.css (压缩后的样式文件)
- script.min.js (压缩后的JavaScript文件)
- logo-large.svg (Logo文件，已压缩)
- image/ (图片资源目录，已压缩)

## 部署步骤
1. 将dist目录下的所有文件上传到服务器
2. 确保服务器支持静态文件托管
3. 将域名指向index.html文件

## 文件大小优化
- HTML: 移除注释和空白字符
- CSS: 压缩并移除未使用的样式
- JavaScript: 压缩并混淆代码
- 图片: PNG/JPG图片已压缩，减少文件大小

## 注意事项
- 确保服务器支持HTTPS
- 建议启用Gzip压缩
- 设置适当的缓存策略
