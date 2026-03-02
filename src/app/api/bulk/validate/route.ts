import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  shortcutIds: z.array(z.string().min(1)).min(1, 'At least one shortcut ID required')
});

// TODO: replace with real DB
const shortcuts = [
  { id: 'sc-001', url: 'https://icloud.com/shortcuts/abc', status: 'active' },
  { id: 'sc-002', url: 'https://icloud.com/shortcuts/def', status: 'unknown' },
  { id: 'sc-003', url: 'https://icloud.com/shortcuts/ghi', status: 'broken' }
];
const bulkOperations: Array<Record<string, any>> = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = requestSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json({ error: validation.error.errors[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });
    }
    
    const { shortcutIds } = validation.data;
    const missingIds = shortcutIds.filter(id => !shortcuts.some(s => s.id === id));
    
    if (missingIds.length > 0) {
      return NextResponse.json({ error: `Invalid shortcut IDs: ${missingIds.join(', ')}`, code: 'INVALID_INPUT' }, { status: 400 });
    }
    
    const jobId = `bulk-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    const timestamp = new Date().toISOString();
    
    // TODO: replace with real DB write
    bulkOperations.push({
      id: jobId,
      type: 'validate',
      status: 'processing',
      inputData: { shortcutIds, totalRequested: shortcutIds.length },
      resultData: {},
      startedAt: timestamp,
      completedAt: '',
      curatorId: 'curator-demo-001'
    });
    
    return NextResponse.json({ jobId, status: 'processing' });
  } catch {
    return NextResponse.json({ error: 'Invalid request body', code: 'PARSE_ERROR' }, { status: 400 });
  }
}