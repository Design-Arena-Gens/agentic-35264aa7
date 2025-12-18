import { NextResponse } from "next/server";
import { createJob } from "@/lib/jobStore";

const ACCEPTED_TYPES = [
  "text/csv",
  "application/json",
 "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/octet-stream",
  "application/parquet"
];

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");
  const fieldsRaw = formData.get("fields");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Geçerli bir dosya yüklenmedi." },
      { status: 400 }
    );
  }

  if (file.size === 0) {
    return NextResponse.json(
      { error: "Boş dosya yüklenemez." },
      { status: 400 }
    );
  }

  if (file.size > 100 * 1024 * 1024) {
    return NextResponse.json(
      { error: "Dosya boyutu 100MB sınırını aşıyor." },
      { status: 413 }
    );
  }

  if (file.type && !ACCEPTED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: `Desteklenmeyen dosya türü: ${file.type}` },
      { status: 415 }
    );
  }

  if (typeof fieldsRaw !== "string") {
    return NextResponse.json(
      { error: "PII alan listesi eksik." },
      { status: 400 }
    );
  }

  let fields: string[];
  try {
    const parsed = JSON.parse(fieldsRaw);
    if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== "string")) {
      throw new Error("PII alan listesi geçersiz.");
    }
    fields = parsed;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "PII alanları çözümlenemedi." },
      { status: 400 }
    );
  }

  if (fields.length === 0) {
    return NextResponse.json(
      { error: "En az bir PII alanı seçmelisiniz." },
      { status: 400 }
    );
  }

  const job = createJob({
    fileName: file.name,
    piiFields: fields
  });

  return NextResponse.json({
    jobId: job.jobId,
    status: job.status,
    piiFields: job.piiFields,
    received: job.createdAt
  });
}
