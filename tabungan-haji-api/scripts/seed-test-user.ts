import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma";

async function main() {
  const email = "testlogin@example.com";
  const plainPassword = "Password123";

  const hashed = await bcrypt.hash(plainPassword, 10);

  const nasabah = await prisma.nasabah.upsert({
    where: { email },
    update: { password: hashed },
    create: {
      nik: "3201010101010101",
      nama: "Test Login",
      email,
      nomorHp: "081234567890",
      password: hashed,
    },
  });

  console.log("User uji siap dipakai untuk login:");
  console.log("  id   :", nasabah.id);
  console.log("  email:", email);
  console.log("  pass :", plainPassword);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
