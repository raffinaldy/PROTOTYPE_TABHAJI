-- AlterTable
ALTER TABLE "nasabah" ADD COLUMN     "password" VARCHAR(255);

-- CreateTable
CREATE TABLE "token_blocklist" (
    "id" TEXT NOT NULL,
    "jti" VARCHAR(64) NOT NULL,
    "nasabah_id" TEXT,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "token_blocklist_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "idempotency_keys" (
    "id" TEXT NOT NULL,
    "key" VARCHAR(100) NOT NULL,
    "endpoint" VARCHAR(200) NOT NULL,
    "status_code" INTEGER NOT NULL,
    "response" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "idempotency_keys_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "token_blocklist_jti_key" ON "token_blocklist"("jti");

-- CreateIndex
CREATE INDEX "token_blocklist_expires_at_idx" ON "token_blocklist"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "idempotency_keys_key_endpoint_key" ON "idempotency_keys"("key", "endpoint");

-- AddForeignKey
ALTER TABLE "token_blocklist" ADD CONSTRAINT "token_blocklist_nasabah_id_fkey" FOREIGN KEY ("nasabah_id") REFERENCES "nasabah"("id") ON DELETE SET NULL ON UPDATE CASCADE;
