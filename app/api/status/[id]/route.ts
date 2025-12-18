import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobStore";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(_: Request, { params }: Params) {
  const jobId = params.id;
  const job = getJob(jobId);
  if (!job) {
    return NextResponse.json(
      { error: "İşlem bulunamadı. ID'yi kontrol edin." },
      { status: 404 }
    );
  }

  let completionEta: string | undefined;
  if (job.status !== "completed") {
    const eta = new Date(job.readyAt);
    completionEta = new Intl.RelativeTimeFormat("tr", { numeric: "auto" }).format(
      Math.ceil((eta.getTime() - Date.now()) / 60_000),
      "minutes"
    );
  }

  return NextResponse.json({
    jobId: job.jobId,
    status: job.status,
    piiFields: job.piiFields,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
    completionEta,
    anonymizedPreview: job.anonymizedPreview,
    message: job.message
  });
}
