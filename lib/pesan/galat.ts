export type KodeGalat =
  | "VALIDASI_GAGAL"
  | "DITOLAK"
  | "TERLALU_SERING"
  | "TIDAK_DIKENAL";

export class GalatApi extends Error {
  constructor(
    readonly kode: KodeGalat,
    pesan: string,
    readonly status: number,
    readonly rincian?: unknown,
  ) {
    super(pesan);
    this.name = "GalatApi";
  }
}

export function responsGalat(galat: unknown) {
  if (galat instanceof GalatApi) {
    return Response.json(
      {
        success: false,
        error: { code: galat.kode, message: galat.message, details: galat.rincian ?? null },
      },
      { status: galat.status },
    );
  }
  console.error("[pesan] galat tidak terduga", galat);
  return Response.json(
    {
      success: false,
      error: { code: "TIDAK_DIKENAL", message: "Pesan gagal diproses.", details: null },
    },
    { status: 500 },
  );
}
