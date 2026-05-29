import "dotenv/config";
import { prisma } from "../src/lib/prisma";

async function main() {
  const nasabahId = "09c7e740-a232-41f5-b7f5-79f1e2b4ccb9";

  const list = await prisma.tabunganHaji.findMany({
    where: { nasabahId },
    select: {
      id: true,
      nomorRekening: true,
      saldo: true,
      status: true,
      nasabahId: true,
    },
  });

  if (list.length === 0) {
    console.log("Belum ada tabungan haji untuk nasabah", nasabahId);
    console.log("Buka rekening dulu: POST /api/v1/tabungan-haji");
    return;
  }

  console.log("Tabungan haji milik nasabah", nasabahId, ":");
  for (const t of list) {
    console.log(
      `  id rekening : ${t.id} | ${t.nomorRekening} | saldo ${t.saldo} | ${t.status}`
    );
  }
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(() => prisma.$disconnect());
