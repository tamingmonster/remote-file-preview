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

## License

MIT
