import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const hospital = await prisma.hospital.create({
    data: {
      name: "General Hospital",
      contact: "123-456-7890",
      location: "Main St",
      license: "LIC-001",
      accreditation: "ISO-9001",
      departments: { create: [{ name: "Outpatient" }, { name: "Inpatient" }, { name: "Radiology" }] }
    }
  });

  await prisma.staff.create({
    data: {
      name: "Dr. Smith",
      role: "Doctor",
      hospitalId: hospital.id
    }
  });

  await prisma.patient.create({
    data: {
      firstName: "John",
      lastName: "Doe",
      dob: new Date("1990-01-01"),
      hospitalId: hospital.id
    }
  });
}

main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
