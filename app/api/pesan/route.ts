import { GalatApi, responsGalat } from "@/lib/pesan/galat";
import { terimaPesan } from "@/lib/pesan/servis";

async function bacaBody(request: Request): Promise<unknown> {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    throw new GalatApi("DITOLAK", "Isi permintaan harus berformat JSON.", 400);
  }
  try {
    return await request.json();
  } catch {
    throw new GalatApi("DITOLAK", "Isi permintaan bukan JSON yang sah.", 400);
  }
}

function kunciIp(request: Request) {
  const majuan = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return majuan || request.headers.get("x-real-ip") || "tanpa-alamat";
}

export async function POST(request: Request) {
  try {
    const pesan = await terimaPesan(await bacaBody(request), kunciIp(request));
    return Response.json(
      { success: true, data: { id: pesan.id, nama: pesan.nama, email: pesan.email, dibuat: pesan.dibuat } },
      { status: 201 },
    );
  } catch (error) {
    return responsGalat(error);
  }
}
