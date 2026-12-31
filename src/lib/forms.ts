export type DeliveryResult =
  | { status: "sent"; message: string }
  | { status: "handoff"; message: string }
  | { status: "draft"; message: string; draftId: string };

export type SubmissionPayload = Record<string, string>;

export function makeDraft(payload: SubmissionPayload, kind: string) {
  const draftId = `VX-${Date.now().toString(36).toUpperCase()}`;
  const record = { draftId, kind, createdAt: new Date().toISOString(), payload };
  try {
    const existing = JSON.parse(localStorage.getItem("vertex-enquiry-drafts") || "[]");
    const drafts = Array.isArray(existing) ? existing.slice(-4) : [];
    localStorage.setItem("vertex-enquiry-drafts", JSON.stringify([...drafts, record]));
  } catch {
    // Storage may be disabled. The downloadable copy still works.
  }
  return draftId;
}

export function downloadDraft(payload: SubmissionPayload, kind: string, draftId: string) {
  const lines = [
    `VERTEX GROUP — ${kind.toUpperCase()}`,
    `Draft reference: ${draftId}`,
    `Created: ${new Date().toLocaleString("en-IN")}`,
    "",
    ...Object.entries(payload).map(([key, value]) => `${key}: ${value}`),
    "",
    "This is a locally prepared draft. It has not been transmitted to Vertex Group.",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${draftId.toLowerCase()}-vertex-${kind}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function deliverSubmission(
  payload: SubmissionPayload,
  kind: "project enquiry" | "general application",
  endpoint: string,
  recipient: string,
): Promise<DeliveryResult> {
  if (endpoint) {
    let url: URL;
    try {
      url = new URL(endpoint);
      if (url.protocol !== "https:" && url.hostname !== "localhost") throw new Error(" insecure");
    } catch {
      throw new Error("The configured form endpoint is invalid. Your details have not been sent.");
    }
    const body = new FormData();
    Object.entries(payload).forEach(([key, value]) => body.append(key, value));
    body.append("_subject", `Vertex Group — ${kind}`);
    body.append("form_type", kind);
    body.append("name", payload["Full name"] || "");
    body.append("email", payload["Work email"] || payload["Email"] || "");
    body.append("source", window.location.href);
    const response = await fetch(url, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      let detail = "";
      try {
        const data = await response.json();
        detail = data?.errors?.map((error: { message?: string }) => error.message).filter(Boolean).join(" ") || "";
      } catch {
        // Keep the useful generic error below.
      }
      throw new Error(detail || "The delivery service could not accept your submission. Please try again.");
    }
    return {
      status: "sent",
      message: kind === "project enquiry"
        ? "Your project enquiry has been sent. Our team will review the details and get in touch."
        : "Your application has been sent. It will be reviewed when a suitable opportunity is being considered.",
    };
  }

  if (recipient) {
    const subject = encodeURIComponent(`Vertex Group — ${kind}`);
    const text = encodeURIComponent(Object.entries(payload).map(([key, value]) => `${key}: ${value}`).join("\n\n"));
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${text}`;
    return {
      status: "handoff",
      message: "Your email app should now open with the details filled in. Review and send that email to complete your submission. If it does not open, return to the form and try the configured enquiry channel again.",
    };
  }

  const draftId = makeDraft(payload, kind);
  return {
    status: "draft",
    message: "Your details have been prepared as an unsent draft. Where browser storage is available, a copy is kept on this device; you can also download a copy below. Vertex’s delivery email or form endpoint still needs to be configured.",
    draftId,
  };
}
