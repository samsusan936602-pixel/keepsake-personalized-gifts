import { NextResponse } from "next/server";
export async function POST(_request: Request) {
 void _request;
 return NextResponse.json({ error: "Accounts are temporarily unavailable. Please use guest checkout." }, { status: 503 });
}
