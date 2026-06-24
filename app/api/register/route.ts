import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sendEmail } from '@/lib/email';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentName, email, mobile, course, amount, paymentId, method } = body;

    // Validate fields
    if (!studentName || !email || !mobile || !course || !paymentId) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // 1. Generate Registration ID
    const regNum = Math.floor(1000 + Math.random() * 9000);
    const registrationId = `TEA-2026-${regNum}`;

    // 2. Create Student portal account if it doesn't exist
    const defaultPassword = 'studentpassword123';
    let user = await db.user.findUnique({ where: { email } });
    
    if (!user) {
      const hashedPassword = await bcrypt.hash(defaultPassword, 10);
      user = await db.user.create({
        data: {
          email,
          password: hashedPassword,
          name: studentName,
          role: 'STUDENT'
        }
      });
    }

    // 3. Create Registration transaction
    const registration = await db.registration.create({
      data: {
        studentName,
        mobile,
        email,
        course,
        registrationId,
        paymentId,
        amount: parseFloat(amount)
      }
    });

    // 4. Update seat count in corresponding Batch
    const activeBatch = await db.batch.findFirst({
      where: { 
        course: course,
        isActive: true,
        seatsAvailable: { gt: 0 }
      }
    });

    if (activeBatch) {
      await db.batch.update({
        where: { id: activeBatch.id },
        data: { seatsAvailable: activeBatch.seatsAvailable - 1 }
      });
    }

    // 5. Send confirmation email
    await sendEmail({
      to: email,
      subject: 'Registration Confirmed & Student Portal Details | TEA',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #00E5A8;">Registration Successful!</h2>
          <p>Dear ${studentName},</p>
          <p>We are excited to confirm that your seat registration has been processed successfully. Welcome to <strong>The Execution Academy (TEA)</strong>!</p>
          
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 4px solid #D4AF37; margin: 20px 0;">
            <p style="margin: 4px 0;"><strong>Registration ID:</strong> ${registrationId}</p>
            <p style="margin: 4px 0;"><strong>Amount Paid:</strong> INR ${amount}.00</p>
            <p style="margin: 4px 0;"><strong>Track:</strong> ${course === 'FULL_STACK' ? 'Full Stack Web Development' : 'QA Test Automation'}</p>
          </div>

          <h3 style="color: #333;">Your Student Portal Access Details</h3>
          <p>You can now log in to the Student Portal to access class recordings, syllabus modules, assignments, and placement updates.</p>
          <div style="background-color: #f0fbf7; padding: 15px; border-radius: 6px; border: 1px solid #d0f5e7; margin: 20px 0;">
            <p style="margin: 4px 0;"><strong>Login URL:</strong> <a href="https://theexecutionacademy.com/login">https://theexecutionacademy.com/login</a></p>
            <p style="margin: 4px 0;"><strong>Username:</strong> ${email}</p>
            <p style="margin: 4px 0;"><strong>Default Password:</strong> ${defaultPassword}</p>
            <p style="margin: 4px 0; font-size: 11px; color: #666;"><em>(Please update your password after logging in)</em></p>
          </div>

          <p>If you have any questions or require assistance, please contact the coordinator or chat with us on WhatsApp.</p>
          <br/>
          <p>Best regards,</p>
          <p><strong>Administration Team</strong><br/>The Execution Academy (TEA)</p>
        </div>
      `
    });

    return NextResponse.json(registration);

  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Failed to process registration' }, { status: 500 });
  }
}
