-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "cai_dat" (
    "khoa" TEXT NOT NULL,
    "gia_tri" JSONB NOT NULL,
    "cap_nhat_luc" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cai_dat_pkey" PRIMARY KEY ("khoa")
);

