#!/bin/bash

# 1. 构建项目
echo "🚀 开始构建..."
npm run build

# 2. 准备 standalone 文件
echo "📦 正在准备部署文件..."

# 确保目标目录存在
mkdir -p .next/standalone/.next
mkdir -p .next/standalone/public

# 复制静态资源 (必须步骤)
# 先删除旧的 static 文件夹防止残留
rm -rf .next/standalone/.next/static
cp -r .next/static .next/standalone/.next/static

# 复制 public 文件夹
cp -r public .next/standalone/public

# 复制 PM2 配置文件
cp ecosystem.config.js .next/standalone/

echo "✅ 构建并准备完成！"
echo "👉 请运行以下命令上传到服务器："
echo "scp -r .next/standalone/* root@YOUR_SERVER_IP:/var/www/remote-file-preview/"
echo ""
echo "👉 上传完成后，登录服务器运行："
echo "pm2 reload remote-file-preview"
