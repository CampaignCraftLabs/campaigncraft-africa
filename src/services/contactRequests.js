const DEFAULT_ERROR_MESSAGE =
  "We could not submit your enquiry. Please review your connection and try again.";

function getEndpoint() {
  const endpoint = import.meta.env.VITE_CONTACT_REQUEST_ENDPOINT?.trim();

  if (!endpoint) {
    throw new Error(
      "The contact form is not connected to a receiving endpoint yet. Please try again after the website administrator completes the submission setup.",
    );
  }

  return endpoint;
}

async function readResponse(response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function submitContactRequest(payload, { signal } = {}) {
  const endpoint = getEndpoint();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
    body: JSON.stringify({
      ...payload,
      source: "campaigncraft-africa-contact-page",
      submittedAt: new Date().toISOString(),
      pageUrl: window.location.href,
    }),
    signal,
  });

  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(data?.message || DEFAULT_ERROR_MESSAGE);
  }

  return data ?? { message: "Your enquiry has been received." };
}
