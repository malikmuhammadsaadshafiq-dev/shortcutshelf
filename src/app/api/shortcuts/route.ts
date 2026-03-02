import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const shortcutSchema = z.object({
  url: z.string().regex(/^https:\/\/www\.icloud\.com\/shortcuts\/[a-f0-9-]{36}$/i, 'Invalid iCloud Shortcuts URL format'),
  title: z.string().min(1).max(200),
  minIosVersion: z.number().int().min(14).max(18),
  maxIosVersion: z.number().int().min(14).max(18).optional(),
  tags: z.array(z.string().min(1).max(50)).max(20),
  curatorId: z.string().uuid()
}).refine((data) => !data.maxIosVersion || data.maxIosVersion >= data.minIosVersion, {
  message: 'maxIosVersion must be greater than or equal to minIosVersion',
  path: ['maxIosVersion']
});

// TODO: Replace with real database connection
const inMemoryShortcuts: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = shortcutSchema.parse(body);
    
    const now = new Date().toISOString();
    const shortcut = {
      id: `sc_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      url: validated.url,
      title: validated.title,
      description: '',
      minIosVersion: validated.minIosVersion,
      maxIosVersion: validated.maxIosVersion || 18,
      status: 'unknown' as const,
      lastVerifiedAt: now,
      httpStatusCode: 0,
      curatorId: validated.curatorId,
      tags: validated.tags.map(t => t.toLowerCase().trim()),
      sourceText: '',
      createdAt: now,
      updatedAt: now
    };
    
    // TODO: Replace with actual database insert
    inMemoryShortcuts.push(shortcut);
    
    return NextResponse.json({ shortcut }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issue = error.issues[0];
      return NextResponse.json(
        { error: issue.message, code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create shortcut', code: 'INTERNAL_ERROR' },
      { status: 500 }
    );
  }
}