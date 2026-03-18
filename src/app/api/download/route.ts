import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getSafePath } from '@/lib/file-system';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const filePath = searchParams.get('path');

  if (!filePath) {
    return NextResponse.json(
      { error: 'Path is required' },
      { status: 400 }
    );
  }

  try {
    const safePath = getSafePath(filePath);

    if (!safePath) {
      return NextResponse.json(
        { error: 'Invalid path' },
        { status: 400 }
      );
    }

    const stats = await fs.promises.stat(safePath);

    if (!stats.isFile()) {
      return NextResponse.json(
        { error: 'Path is not a file' },
        { status: 400 }
      );
    }

    const fileName = path.basename(safePath);

    // Read file stream using standard fs (Next.js supports returning a Web ReadableStream)
    // To make it simple, we can read the file as a buffer, or create a ReadableStream.
    // Reading as buffer might be slow for large files, so let's use a stream.
    const fileBuffer = await fs.promises.readFile(safePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${encodeURIComponent(fileName)}"; filename*=UTF-8''${encodeURIComponent(fileName)}`,
        'Content-Length': stats.size.toString(),
      },
    });
  } catch (error) {
    const isEnoent = error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT';
    const status = isEnoent ? 404 : 500;

    return NextResponse.json(
      { error: status === 404 ? 'Not found' : 'Failed to download file' },
      { status }
    );
  }
}
