const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // 1. Seed Admin
  const adminEmail = 'admin@theexecutionacademy.com';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('adminpassword123', 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        name: 'TEA Admin',
        role: 'ADMIN'
      }
    });
    console.log('Admin user seeded: admin@theexecutionacademy.com / adminpassword123');
  }

  // 2. Seed Mentors
  const existingMentors = await prisma.mentor.findMany();
  if (existingMentors.length === 0) {
    await prisma.mentor.createMany({
      data: [
        {
          name: 'Rahul Kumar',
          role: 'Senior QA Architect',
          experience: '12 Years',
          currentCompany: 'Wipro',
          previousCompanies: 'TCS, Infosys, Cognizant, Accenture',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
          linkedinUrl: 'https://linkedin.com'
        },
        {
          name: 'Priya Sharma',
          role: 'Lead Architect & Tech Lead',
          experience: '10 Years',
          currentCompany: 'Microsoft',
          previousCompanies: 'Google, Amazon, Cognizant',
          image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
          linkedinUrl: 'https://linkedin.com'
        }
      ]
    });
    console.log('Mentors seeded.');
  }

  // 3. Seed Batches
  const existingBatches = await prisma.batch.findMany();
  if (existingBatches.length === 0) {
    await prisma.batch.createMany({
      data: [
        {
          name: 'Full Stack Web Dev (July 2026)',
          course: 'FULL_STACK',
          startDate: 'July 15, 2026',
          seatLimit: 30,
          seatsAvailable: 12,
          isActive: true
        },
        {
          name: 'QA Automation Track (July 2026)',
          course: 'QA_AUTOMATION',
          startDate: 'July 20, 2026',
          seatLimit: 25,
          seatsAvailable: 7,
          isActive: true
        }
      ]
    });
    console.log('Batches seeded.');
  }

  // 4. Seed recordings and assignments for mock portal
  const existingRecordings = await prisma.classRecording.findMany();
  if (existingRecordings.length === 0) {
    await prisma.classRecording.createMany({
      data: [
        {
          title: 'Introduction to Web Architecture & HTML5',
          url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          date: '2026-06-20',
          course: 'FULL_STACK'
        },
        {
          title: 'Mastering TypeScript & Advanced Types',
          url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          date: '2026-06-22',
          course: 'FULL_STACK'
        },
        {
          title: 'Selenium WebDriver Setup & Page Object Model',
          url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          date: '2026-06-21',
          course: 'QA_AUTOMATION'
        }
      ]
    });
    console.log('Recordings seeded.');
  }

  const existingAssignments = await prisma.assignment.findMany();
  if (existingAssignments.length === 0) {
    await prisma.assignment.createMany({
      data: [
        {
          title: 'HTML & CSS Responsive Layout Challenge',
          description: 'Build a premium responsive landing page using HTML and raw CSS. Include flexbox/grid and glassmorphic card elements.',
          dueDate: '2026-06-30',
          course: 'FULL_STACK'
        },
        {
          title: 'Write Automation Scripts for Login Forms',
          description: 'Using Selenium or Playwright, write automated test cases to verify valid/invalid login combinations for a demo site.',
          dueDate: '2026-07-02',
          course: 'QA_AUTOMATION'
        }
      ]
    });
    console.log('Assignments seeded.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });