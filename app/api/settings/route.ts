import { NextRequest, NextResponse } from 'next/server';
import { getSiteSettings, saveSiteSettings } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  return NextResponse.json(getSiteSettings());
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  saveSiteSettings(body);
  return NextResponse.json({ success: true });
}
