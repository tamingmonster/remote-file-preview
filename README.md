# Minimalist Markdown Reader

A minimalist web application for browsing and reading Markdown files on your server.

## Features

- **File Browser**: Browse directories and files with a clean, Notion-like interface.
- **Markdown Reader**: Read `.md` files with syntax highlighting and GFM support.
- **Secure**: Prevents path traversal attacks and restricts access to specified directory.
- **Responsive**: Works great on desktop and mobile.
- **Fast**: Built with Next.js App Router and Server Components.

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Markdown**: react-markdown, remark-gfm
- **Syntax Highlighting**: react-syntax-highlighter (Prism)
- **Icons**: lucide-react

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## Configuration

By default, the application serves files from the project root. To change the root directory, set the `DOCS_ROOT` environment variable.

```bash
DOCS_ROOT=/path/to/your/docs npm run dev
```

## Security

- Path validation ensures users cannot access files outside the `DOCS_ROOT`.
- Only `.md` files are readable as content.
- Hidden files (starting with `.`) are excluded from listing.

## 部署指南 (Deployment)

本项目推荐使用 **Node.js + PM2 + Nginx** 的方式部署到 Ubuntu 服务器。

### 前置要求
- **操作系统**：Ubuntu
- **环境依赖**：Node.js, PM2, Nginx
  - 安装 PM2: `npm install -g pm2`

### 首次部署

1. **本地构建与准备**
   项目提供了一键构建脚本，会自动完成构建并整理部署文件（包含 `standalone`、`static` 和 `public` 资源）：
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

2. **上传文件**
   将生成的 `.next/standalone/` 文件夹中的所有内容上传到服务器的目标目录（例如 `/var/www/remote-file-preview`）：
   ```bash
   # 示例命令（请替换为实际 IP 和路径，使用 . 代表目录下的所有文件包括隐藏文件）
   scp -r .next/standalone/. user@your-server-ip:/var/www/remote-file-preview/
   
   # 或者使用 rsync (推荐)：
   # rsync -avz --delete .next/standalone/ user@your-server-ip:/var/www/remote-file-preview/
   ```

3. **启动服务 (服务器端)**
   登录服务器，进入部署目录并使用 PM2 启动：
   ```bash
   cd /var/www/remote-file-preview
   pm2 start ecosystem.config.js
   
   # 设置开机自启
   pm2 save
   pm2 startup
   ```

4. **配置 Nginx**
   配置 Nginx 反向代理指向 `http://localhost:3000`。
   > **注意**：确保移除了 Nginx 的默认配置 (`/etc/nginx/sites-enabled/default`)，否则新配置可能不生效。

### 发布新版本 (更新)

当代码有变更需要发布时，执行以下步骤即可实现**零停机更新**：

1. **本地执行构建脚本**
   ```bash
   ./deploy.sh
   ```

2. **上传新文件**
   覆盖服务器上的旧文件：
   ```bash
   scp -r .next/standalone/. user@your-server-ip:/var/www/remote-file-preview/
   ```

3. **重载服务 (服务器端)**
   使用 `reload` 命令平滑重启进程，用户无感知：
   ```bash
   pm2 reload remote-file-preview
   ```

## License

MIT
