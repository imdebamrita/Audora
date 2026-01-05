async function fetchTranscriptText(
  textUrl?: string | null
): Promise<string | null> {
  if (!textUrl) return null;

  let fetchUrl = textUrl;

  // If running in Docker and url is relative, prepend the service URL
  // This handles server-side fetching where relative URLs (like /static/...) won't work
  if (textUrl.startsWith("/static/")) {
    fetchUrl = `${
      process.env.TTS_SERVICE_URL || "http://tts-service:8000"
    }${textUrl}`;
  }

  try {
    const res = await fetch(fetchUrl, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

export { fetchTranscriptText };
