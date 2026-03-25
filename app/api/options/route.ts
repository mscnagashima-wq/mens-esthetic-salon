import { NextRequest, NextResponse } from 'next/server';
import { getOptions, saveOptions } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  return NextResponse.json(getOptions());
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const options = getOptions();
  const body = await request.json();
  options.push({ ...body, id: String(Date.now()) });
  saveOptions(options);
  return NextResponse.json({ success: true });
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  let options = getOptions();
  options = options.map((o: any) => o.id === body.id ? { ...o, ...body } : o);
  saveOptions(options);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  let options = getOptions();
  options = options.filter((o: any) => o.id !== id);
  saveOptions(options);
  return NextResponse.json({ success: true });
}
