import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sendEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName, gender, dob, mobile, whatsapp, email,
      address, city, state, qualification, collegeName,
      graduationYear, percentage, careerGap, currentStatus,
      preferredCourse, whyJoin
    } = body;

    // Validate fields
    if (!fullName || !email || !mobile || !preferredCourse) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Insert into database
    const admission = await db.admission.create({
      data: {
        fullName,
        gender,
        dob,
        mobile,
        whatsapp,
        email,
        address,
        city,
        state,
        qualification,
        collegeName,
        graduationYear: graduationYear.toString(),
        percentage,
        careerGap,
        currentStatus,
        preferredCourse,
        whyJoin,
        status: 'PENDING'
      }
    });

    // Send notifications
    await sendEmail({
      to: email,
      subject: 'Admission Application Received | The Execution Academy (TEA)',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #D4AF37;">The Execution Academy (TEA)</h2>
          <p>Dear ${fullName},</p>
          <p>Thank you for submitting your admission application. We have received your details for the <strong>${preferredCourse === 'FULL_STACK' ? 'Full Stack Web Development' : 'QA Test Automation'} Track</strong>.</p>
          <p>Your Application Reference ID is: <strong>${admission.id}</strong></p>
          <p>Our academic admissions panel will review your application and get in touch with you shortly to schedule an interview or counseling call.</p>
          <p>If you want to secure your seat immediately, you can proceed to pay the seat reservation registration fee online at: <a href="https://theexecutionacademy.com/register">https://theexecutionacademy.com/register</a></p>
          <br/>
          <p>Best regards,</p>
          <p><strong>Admissions Team</strong><br/>The Execution Academy (TEA)<br/>Bhubaneswar, Odisha</p>
        </div>
      `
    });

    // Mock WhatsApp notification log
    console.log(`[MOCK WHATSAPP NOTIFICATION SENT] To ${whatsapp}: Hi ${fullName}, your application for TEA ${preferredCourse} has been received. ID: ${admission.id}`);

    return NextResponse.json({ success: true, id: admission.id });

  } catch (error: any) {
    console.error('Error in admission api:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
