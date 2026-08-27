const DEFAULT_AUDIT_REQUEST_ENDPOINT = "/api/audit-requests";

export class AuditRequestError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "AuditRequestError";
    this.status = status;
  }
}

async function readResponseBody(response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json().catch(() => null);
  }

  return response.text().catch(() => "");
}

export async function submitAuditRequest(payload, { signal } = {}) {
  const configuredEndpoint = import.meta.env.VITE_AUDIT_REQUEST_ENDPOINT?.trim();
  const endpoint = configuredEndpoint || DEFAULT_AUDIT_REQUEST_ENDPOINT;

  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal,
  });

  const responseBody = await readResponseBody(response);

  if (!response.ok) {
    const serverMessage =
      typeof responseBody === "object" && responseBody?.message
        ? responseBody.message
        : "The audit request could not be submitted.";

    throw new AuditRequestError(serverMessage, response.status);
  }

  return responseBody || { ok: true };
}
