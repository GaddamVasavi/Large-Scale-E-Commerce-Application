import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Admin User
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ecommerce.com' },
    update: {},
    create: {
      firstName: 'Super',
      lastName: 'Admin',
      email: 'admin@ecommerce.com',
      password: adminPassword,
      role: UserRole.ADMIN,
      isEmailVerified: true,
    },
  });
  console.log(`Created admin user with id: ${admin.id}`);

  // 2. Customer Users with Addresses
  const customersData = [
    {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      addresses: [
        { label: 'home', street: '123 Main St', city: 'Mumbai', state: 'Maharashtra', zipCode: '400001', country: 'India', phone: '1234567890', isDefault: true },
      ],
    },
    {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      phone: '+1987654321',
      addresses: [
        { label: 'work', street: '456 Business Park', city: 'Bangalore', state: 'Karnataka', zipCode: '560001', country: 'India', phone: '1987654321', isDefault: true },
        { label: 'home', street: '789 Residential Way', city: 'Bangalore', state: 'Karnataka', zipCode: '560002', country: 'India', phone: '1987654321', isDefault: false },
      ],
    },
    {
      firstName: 'Alice',
      lastName: 'Johnson',
      email: 'alice.j@example.com',
      phone: '+1122334455',
      addresses: [
        { label: 'home', street: '321 Queen St', city: 'Delhi', state: 'Delhi', zipCode: '110001', country: 'India', phone: '1122334455', isDefault: true },
      ],
    },
    {
      firstName: 'Bob',
      lastName: 'Williams',
      email: 'bob.w@example.com',
      phone: '+1555666777',
      addresses: [
        { label: 'other', street: '654 King St', city: 'Chennai', state: 'Tamil Nadu', zipCode: '600001', country: 'India', phone: '1555666777', isDefault: true },
      ],
    },
    {
      firstName: 'Charlie',
      lastName: 'Brown',
      email: 'charlie.b@example.com',
      phone: '+1999888777',
      addresses: [
        { label: 'home', street: '987 Princess St', city: 'Kolkata', state: 'West Bengal', zipCode: '700001', country: 'India', phone: '1999888777', isDefault: true },
      ],
    },
  ];

  const commonPassword = await bcrypt.hash('Customer@123', 10);

  for (const cData of customersData) {
    const { addresses, ...userInfo } = cData;
    const user = await prisma.user.upsert({
      where: { email: userInfo.email },
      update: {},
      create: {
        ...userInfo,
        password: commonPassword,
        role: UserRole.CUSTOMER,
        isEmailVerified: true,
        addresses: {
          create: addresses,
        },
      },
    });
    console.log(`Created customer user with email: ${user.email}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
