import { z } from "zod";

const skemaEnv = z.object({
  DATABASE_URL: z
    .string()
    .regex(/^postgres(ql)?:\/\//, "DATABASE_URL harus URL PostgreSQL")
    .optional(),
});

const hasil = skemaEnv.safeParse({
  DATABASE_URL: process.env.DATABASE_URL?.trim() || undefined,
});

if (!hasil.success) {
  throw new Error(
    `Konfigurasi lingkungan tidak sah: ${hasil.error.issues.map((i) => i.message).join(", ")}`,
  );
}

export const urlBasisData = hasil.data.DATABASE_URL;
