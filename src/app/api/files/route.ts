import { NextRequest, NextResponse } from 'next/server';
import { getFiles } from '@/lib/file-system';

function toErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') return undefined;
  if (!('code' in error)) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const path = searchParams.get('path') || '';

  try {
    const files = await getFiles(path);
    return NextResponse.json({ 
      files,
      currentPath: path,
      // Calculate parent path
      parentPath: path ? path.split('/').slice(0, -1).join('/') : null
    });
  } catch (error) {
    const code = toErrorCode(error);
    const status =
      code === 'ENOENT' || code === 'ENOTDIR' || code === 'EACCES'
        ? 404
        : error instanceof Error &&
            (error.message === 'Invalid path' || error.message === 'Path is not a directory')
          ? 404
          : 500;

    return NextResponse.json(
      { error: status === 404 ? 'Not found' : 'Failed to fetch files' },
      { status }
    );
  }
}
