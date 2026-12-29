import crypto from "node:crypto";

export interface SignedPlaybackResult {
  playbackUrl: string;
  expiresAt: string;
  provider: "cloudflare-stream" | "sandbox-preview";
  ttlSeconds: number;
}

/**
 * Generates a short-lived signed playback URL for entitled users.
 * Never expose raw video_provider_id to public API responses.
 */
export function issueSignedPlaybackUrl(params: {
  videoProviderId?: string | null;
  moduleTitle: string;
  ttlSeconds?: number;
}): SignedPlaybackResult {
  const ttl = Math.min(params.ttlSeconds ?? 3600, 3600);
  const exp = Math.floor(Date.now() / 1000) + ttl;
  const expiresAt = new Date(exp * 1000).toISOString();

  const accountId = process.env.CLOUDFLARE_STREAM_ACCOUNT_ID;
  const keyId = process.env.CLOUDFLARE_STREAM_SIGNING_KEY_ID;
  const keyPem = process.env.CLOUDFLARE_STREAM_SIGNING_KEY_PEM;

  if (accountId && keyId && keyPem && params.videoProviderId) {
    const header = Buffer.from(
      JSON.stringify({ alg: "RS256", kid: keyId })
    ).toString("base64url");
    const payload = Buffer.from(
      JSON.stringify({
        sub: params.videoProviderId,
        kid: keyId,
        exp,
        downloadable: false,
      })
    ).toString("base64url");
    const signingInput = `${header}.${payload}`;
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(signingInput);
    const sig = signer
      .sign(keyPem.replace(/\\n/g, "\n"))
      .toString("base64url");
    const token = `${signingInput}.${sig}`;
    return {
      playbackUrl: `https://customer-${accountId}.cloudflarestream.com/${token}/manifest/video.m3u8`,
      expiresAt,
      provider: "cloudflare-stream",
      ttlSeconds: ttl,
    };
  }

  // Safe local preview placeholder token (no real private media exposed)
  const previewToken = crypto
    .createHash("sha256")
    .update(`${params.moduleTitle}:${exp}`)
    .digest("hex")
    .slice(0, 16);

  return {
    playbackUrl: `/api/video/preview-stream?token=${previewToken}&exp=${exp}`,
    expiresAt,
    provider: "sandbox-preview",
    ttlSeconds: ttl,
  };
}
