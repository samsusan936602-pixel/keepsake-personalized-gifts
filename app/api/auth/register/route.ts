import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { name, email, password } = await request.json();
  if (!name || !email || !password) return NextResponse.json({ error: 'All fields required' }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
  const user = { id: `user-${Date.now()}`, email, name, createdAt: new Date().toISOString() };
  const token = `demo-token-${Date.now()}`;
  return NextResponse.json({ user, token });
}