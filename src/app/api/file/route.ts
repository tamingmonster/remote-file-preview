import { NextRequest, NextResponse } from 'next/server';
import { getFileContent } from '@/lib/file-system';

function toErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') return undefined;
  if (!('code' in error)) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const path = searchParams.get('path');

  if (!path) {
    return NextResponse.json(
      { error: 'Path is required' },
      { status: 400 }
    );
  }

  try {
    const content = await getFileContent(path);
    return NextResponse.json({ 
      content,
      path 
    });
  } catch (error) {
    const code = toErrorCode(error);
    const status =
      code === 'ENOENT' || code === 'EISDIR' || code === 'EACCES'
        ? 404
        : error instanceof Error &&
            (error.message === 'Invalid path' || error.message === 'Only .md files are supported')
          ? 404
          : 500;

    return NextResponse.json(
      { error: status === 404 ? 'Not found' : 'Failed to read file' },
      { status }
    );
  }
}
