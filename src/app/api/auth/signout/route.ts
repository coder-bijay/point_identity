import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    cookies().delete('access_token');
    cookies().delete('refresh_token');
    cookies().delete('id');
    cookies().delete('role');
    const response = NextResponse.json({ message: 'Logout Successful', status: 200 });
    return response;
  } catch (error) {
    return NextResponse.json((error as Error).message);
  }
}
