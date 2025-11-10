import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de base de datos...');

  // Verificar si el usuario ya existe
  const existingUser = await prisma.user.findUnique({
    where: { email: 'test@test.com' },
  });

  if (existingUser) {
    console.log('✅ Usuario test@test.com ya existe, omitiendo creación.');
    return;
  }

  // Hashear el password
  const hashedPassword = await bcrypt.hash('test', 10);

  // Crear usuario reclutador por defecto
  const user = await prisma.user.create({
    data: {
      email: 'test@test.com',
      name: 'test',
      password: hashedPassword,
      role: UserRole.RECRUITER,
    },
  });

  console.log('✅ Usuario reclutador creado exitosamente:');
  console.log(`   Email: ${user.email}`);
  console.log(`   Nombre: ${user.name}`);
  console.log(`   Rol: ${user.role}`);
  console.log('✅ Seed completado!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

