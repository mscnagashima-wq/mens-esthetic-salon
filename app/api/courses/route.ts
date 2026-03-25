import { NextRequest, NextResponse } from 'next/server';
import { getCourses, saveCourses } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  return NextResponse.json(getCourses());
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const courses = getCourses();
  const body = await request.json();
  courses.push({ ...body, id: String(Date.now()) });
  saveCourses(courses);
  return NextResponse.json({ success: true });
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  let courses = getCourses();
  courses = courses.map((c: any) => c.id === body.id ? { ...c, ...body } : c);
  saveCourses(courses);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  let courses = getCourses();
  courses = courses.filter((c: any) => c.id !== id);
  saveCourses(courses);
  return NextResponse.json({ success: true });
}
