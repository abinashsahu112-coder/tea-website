import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { subject, body, target } = await request.json();
    if (!subject || !body || !target) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    // Query recipient list based on target
    const filter = target === 'ALL' ? {} : { course: target };
    const students = await db.registration.findMany({
      where: filter,
      select: { email: true }
    });

    if (students.length === 0) {
      return NextResponse.json({ success: true, count: 0 });
    }

    // Send emails concurrently
    const emailPromises = students.map((student) => 
      sendEmail({
        to: student.email,
        subject: subject,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #D4AF37;">The Execution Academy (TEA)</h2>
            <div style="margin-top: 20px; line-height: 1.6; color: #333;">
              ${body.replace(/\n/g, '<br/>')}
            </div>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />
            <p style="font-size: 11px; color: #666; text-align: center;">
              You received this official notification as an enrolled student of The Execution Academy (TEA).<br/>
              Bhubaneswar, Odisha, India.
            </p>
          </div>
        `
      })
    );

    await Promise.all(emailPromises);

    return NextResponse.json({ success: true, count: students.length });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}