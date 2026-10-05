/**
 * Digital Twin Slack Component
 * Simulates Slack incoming webhooks, message formatting, and alert payloads.
 */

export function validateSlackWebhookPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return { ok: false, reason: "invalid_payload_object" };
  }
  if (!payload.text && (!payload.blocks || !Array.isArray(payload.blocks))) {
    return { ok: false, reason: "missing_text_or_blocks" };
  }
  return {
    ok: true,
    hasText: Boolean(payload.text),
    blockCount: payload.blocks ? payload.blocks.length : 0,
    status: "delivered_to_mock"
  };
}

export function runSlackSmokeTest() {
  console.log("[twin-slack] Running Slack Digital Twin smoke test...");
  const sample = validateSlackWebhookPayload({ text: "Alert powiadomienia subactor: PLF-1556 completed" });
  console.log(`[twin-slack] Webhook Payload Check: ${sample.ok ? "PASS" : "FAIL"}`);
  return { ok: sample.ok, sample };
}

if (process.argv.includes("--test") || process.argv.includes("--smoke")) {
  const res = runSlackSmokeTest();
  process.exit(res.ok ? 0 : 1);
}
