"use client";

import { useState } from "react";
import { PIISelectionForm, type PiiField } from "./PIISelectionForm";
import { FileUploader } from "./FileUploader";
import { ProcessTracker } from "./ProcessTracker";

export function AnonymizationConsole() {
  const [selectedFields, setSelectedFields] = useState<PiiField[]>([]);
  const [lastJobId, setLastJobId] = useState<string | undefined>(undefined);

  return (
    <section className="container" style={{ marginTop: "4rem" }}>
      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))"
        }}
      >
        <PIISelectionForm selected={selectedFields} setSelected={setSelectedFields} />
        <FileUploader selectedFields={selectedFields} onJobCreated={setLastJobId} />
        <ProcessTracker defaultJobId={lastJobId} />
      </div>
    </section>
  );
}
