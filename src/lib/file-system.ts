import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';

function resolveDocsRoot(): string {
  const envRoot = process.env.DOCS_ROOT?.trim();
  if (envRoot) return path.resolve(envRoot);

  const docsDir = path.join(process.cwd(), 'docs');
  if (fsSync.existsSync(docsDir) && fsSync.statSync(docsDir).isDirectory()) {
    return docsDir;
  }

  return process.cwd();
}

const DOCS_ROOT = resolveDocsRoot();
const IGNORED_NAMES = new Set(['node_modules']);

export interface FileInfo {
  name: string;
  type: 'file' | 'directory';
  size: number;
  modifiedAt: string;
  path: string;
}

/**
 * Normalize and validate the path to ensure it's within the allowed root.
 * @param relativePath The path requested by the user (relative to DOCS_ROOT)
 * @returns The absolute path if valid, or null if invalid.
 */
export function getSafePath(relativePath: string): string | null {
  const decodedPath = decodeURIComponent(relativePath ?? '');

  if (decodedPath.includes('\0')) return null;

  const normalizedRelative = decodedPath.replace(/^\/+/, '');
  const absolutePath = path.resolve(DOCS_ROOT, normalizedRelative);
  const relativeToRoot = path.relative(DOCS_ROOT, absolutePath);

  if (relativeToRoot.startsWith('..') || path.isAbsolute(relativeToRoot)) {
    return null;
  }

  return absolutePath;
}

/**
 * Get list of files in a directory.
 */
export async function getFiles(relativePath: string): Promise<FileInfo[]> {
  const safePath = getSafePath(relativePath);
  
  if (!safePath) {
    throw new Error('Invalid path');
  }
  
  try {
    const stats = await fs.stat(safePath);
    
    if (!stats.isDirectory()) {
      throw new Error('Path is not a directory');
    }
    
    const dirents = await fs.readdir(safePath, { withFileTypes: true });
    
    const files: FileInfo[] = [];
    
    for (const dirent of dirents) {
      // Skip hidden files/directories
      if (dirent.name.startsWith('.')) continue;
      if (IGNORED_NAMES.has(dirent.name)) continue;
      
      const filePath = path.join(safePath, dirent.name);
      const fileStats = await fs.stat(filePath);
      
      files.push({
        name: dirent.name,
        type: dirent.isDirectory() ? 'directory' : 'file',
        size: fileStats.size,
        modifiedAt: fileStats.mtime.toISOString(),
        path: path.relative(DOCS_ROOT, filePath),
      });
    }
    
    // Sort directories first, then files
    return files.sort((a, b) => {
      if (a.type === b.type) {
        return a.name.localeCompare(b.name);
      }
      return a.type === 'directory' ? -1 : 1;
    });
    
  } catch (error) {
    throw error;
  }
}

/**
 * Read file content.
 */
export async function getFileContent(relativePath: string): Promise<string> {
  const safePath = getSafePath(relativePath);
  
  if (!safePath) {
    throw new Error('Invalid path');
  }
  
  try {
    const stats = await fs.stat(safePath);
    
    if (!stats.isFile()) {
      throw new Error('Path is not a file');
    }
    
    // Only allow markdown files for reading content, or text files?
    // Requirement says "read .md files".
    if (!safePath.endsWith('.md')) {
      throw new Error('Only .md files are supported');
    }
    
    return await fs.readFile(safePath, 'utf-8');
  } catch (error) {
    throw error;
  }
}
