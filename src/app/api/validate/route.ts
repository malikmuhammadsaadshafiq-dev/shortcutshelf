import { NextResponse } from 'next/server';
import { z } from 'zod';

const validateSchema = z.object({
  urls: z.array(z.string().url()).min(1).max(100)
});

const SHORTCUTS_REGEX = /^https?:\/\/(www\.)?icloud\.com\/shortcuts\/[a-zA-Z0-9\-]+/i;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { urls } = validateSchema.parse(body);
    
    const results = urls.map(url => {
      const isValidFormat = SHORTCUTS_REGEX.test(url);
      if (!isValidFormat) {
        return { url, status: 'broken' as const, httpCode: 400, responseTime: 0 };
      }
      
      // TODO: Replace with real HEAD request to iCloud servers
      const hash = url.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0);
      const isActive = Math.abs(hash) % 10 !== 0;
      const httpCode = isActive ? 200 : 404;
      const responseTime = Math.floor(Math.random() * 300) + 50;
      
      return {
        url,
        status: isActive ? 'active' : 'broken' as const,
        httpCode,
        responseTime
      };
    });
    
    return NextResponse.json({ results });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input: ' + error.errors[0].message, code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error', code: 'INTERNAL_ERROR' },
      { status: 500 }
    );
  }
}