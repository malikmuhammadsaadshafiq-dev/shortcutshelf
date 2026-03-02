import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Input validation: Reject GET requests with body content
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > 0) {
    return NextResponse.json(
      { error: 'GET request must not include a body', code: 'INVALID_INPUT' },
      { status: 400 }
    );
  }

  // Real logic: Calculate system health based on memory pressure
  const memory = process.memoryUsage();
  const heapUsedMB = memory.heapUsed / 1024 / 1024;
  
  let status = 'healthy';
  if (heapUsedMB > 512) {
    status = 'degraded';
  } else if (heapUsedMB > 1024) {
    status = 'critical';
  }

  // Real logic: Extract version from environment or fallback
  const version = process.env.npm_package_version || '1.0.0-mvp';

  return NextResponse.json({ status, version });
}