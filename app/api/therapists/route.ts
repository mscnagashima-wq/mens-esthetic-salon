import { NextRequest, NextResponse } from 'next/server';
import { getTherapists, saveTherapists } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const therapists = getTherapists();
  return NextResponse.json(therapists);
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const therapists = getTherapists();
  const body = await request.json();
  const newTherapist = {
    ...body,
    id: String(Date.now()),
    createdAt: new Date().toISOString().split('T')[0],
  };
  therapists.push(newTherapist);
  saveTherapists(therapists);
  return NextResponse.json(newTherapist);
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  let therapists = getTherapists();
  therapists = therapists.map((t: any) => t.id === body.id ? { ...t, ...body } : t);
  saveTherapists(therapists);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  let therapists = getTherapists();
  therapists = therapists.filter((t: any) => t.id !== id);
  saveTherapists(therapists);
  return NextResponse.json({ success: true });
}
