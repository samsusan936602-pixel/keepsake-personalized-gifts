import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  const user = { id: `user-${Date.now()}`, email, name: email.split('@')[0], createdAt: new Date().toISOString() };
  const token = `demo-token-${Date.now()}`;
  return NextResponse.json({ user, token });
}