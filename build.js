#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 创建dist目录
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// 创建dist/image目录
const distImageDir = path.join(distDir, 'image');
if (!fs.existsSync(distImageDir)) {
    fs.mkdirSync(distImageDir, { recursive: true });
}

console.log('🚀 开始构建项目...');

// 1. 压缩CSS文件
console.log('📦 压缩CSS文件...');
try {
    execSync('npx cleancss -o dist/styles.min.css styles.css', { stdio: 'inherit' });
    console.log('✅ CSS文件压缩完成');
} catch (error) {
    console.error('❌ CSS压缩失败:', error.message);
}

// 2. 压缩JavaScript文件
console.log('📦 压缩JavaScript文件...');
try {
    execSync('npx terser script.js -o dist/script.min.js -c -m', { stdio: 'inherit' });
    console.log('✅ JavaScript文件压缩完成');
} catch (error) {
    console.error('❌ JavaScript压缩失败:', error.message);
}

// 3. 处理HTML文件
console.log('📦 处理HTML文件...');
try {
    // 读取原始HTML文件
    let htmlContent = fs.readFileSync('index.html', 'utf8');
    
    // 替换CSS和JS文件路径为压缩版本
    htmlContent = htmlContent.replace('styles.css', 'styles.min.css');
    htmlContent = htmlContent.replace('script.js', 'script.min.js');
    
    // 压缩HTML (同步版本)
    const { minify } = require('html-minifier-terser');
    const minifiedHtml = minify(htmlContent, {
        removeComments: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        sortClassName: true,
        useShortDoctype: true,
        collapseWhitespace: true,
        conservativeCollapse: true,
        preserveLineBreaks: false,
        minifyCSS: true,
        minifyJS: true
    });
    
    // 写入压缩后的HTML文件
    fs.writeFileSync(path.join(distDir, 'index.html'), minifiedHtml);
    console.log('✅ HTML文件处理完成');
} catch (error) {
    console.error('❌ HTML处理失败:', error.message);
    // 如果压缩失败，直接复制原文件并替换路径
    let htmlContent = fs.readFileSync('index.html', 'utf8');
    htmlContent = htmlContent.replace('styles.css', 'styles.min.css');
    htmlContent = htmlContent.replace('script.js', 'script.min.js');
    fs.writeFileSync(path.join(distDir, 'index.html'), htmlContent);
    console.log('⚠️ HTML文件已复制（未压缩）');
}

// 4. 复制图片和其他资源文件
console.log('📦 复制资源文件...');
try {
    // 复制logo文件
    if (fs.existsSync('logo-large.svg')) {
        fs.copyFileSync('logo-large.svg', path.join(distDir, 'logo-large.svg'));
    }
    
    // 复制image目录下的文件
    if (fs.existsSync('image')) {
        const imageFiles = fs.readdirSync('image');
        imageFiles.forEach(file => {
            fs.copyFileSync(path.join('image', file), path.join(distImageDir, file));
        });
    }
    
    console.log('✅ 资源文件复制完成');
} catch (error) {
    console.error('❌ 资源文件复制失败:', error.message);
}

// 5. 生成部署说明文件
console.log('📝 生成部署说明...');
const deploymentInfo = `# 部署说明

## 构建完成时间
${new Date().toLocaleString('zh-CN')}

## 文件列表
- index.html (压缩后的主页面)
- styles.min.css (压缩后的样式文件)
- script.min.js (压缩后的JavaScript文件)
- logo-large.svg (Logo文件)
- image/ (图片资源目录)

## 部署步骤
1. 将dist目录下的所有文件上传到服务器
2. 确保服务器支持静态文件托管
3. 将域名指向index.html文件

## 文件大小优化
- HTML: 移除注释和空白字符
- CSS: 压缩并移除未使用的样式
- JavaScript: 压缩并混淆代码

## 注意事项
- 确保服务器支持HTTPS
- 建议启用Gzip压缩
- 设置适当的缓存策略
`;

fs.writeFileSync(path.join(distDir, 'DEPLOYMENT.md'), deploymentInfo);

console.log('🎉 构建完成！');
console.log('📁 构建文件位于 dist/ 目录');
console.log('🌐 可以直接部署 dist/ 目录到服务器');

// 显示文件大小信息
console.log('\n📊 文件大小信息:');
const files = ['index.html', 'styles.min.css', 'script.min.js'];
files.forEach(file => {
    const filePath = path.join(distDir, file);
    if (fs.existsSync(filePath)) {
        const stats = fs.statSync(filePath);
        const sizeKB = (stats.size / 1024).toFixed(2);
        console.log(`  ${file}: ${sizeKB} KB`);
    }
});