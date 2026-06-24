import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function PUT(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, seatsAvailable } = await request.json();
    if (!id || seatsAvailable === undefined) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const updated = await db.batch.update({
      where: { id },
      data: { seatsAvailable: parseInt(seatsAvailable) }
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}