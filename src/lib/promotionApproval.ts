import {
  createPrivateKey,
  randomUUID,
  sign,
  timingSafeEqual,
} from "node:crypto";

export const APPROVAL_SCHEMA = "scrappy-promotion-approval.v0.3" as const;
export const SIGNATURE_ALGORITHM = "ed25519" as const;

export type ApprovalDecision = "approved" | "rejected";

export interface SignedPromotionApproval {
  approval_schema: typeof APPROVAL_SCHEMA;
  manifest_sha256: string;
  approver_actor_id: string;
  actor_kind: "human";
  decision: ApprovalDecision;
  approved_at: string;
  nonce: string;
  key_id: string;
  signature_algorithm: typeof SIGNATURE_ALGORITHM;
  signature_base64: string;
}

function requireSha256(value: string): string {
  const normalized = value.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(normalized)) {
    throw new Error("manifest_sha256 must be a 64-character lowercase hex digest");
  }
  return normalized;
}

function requireSingleLine(value: string, field: string): string {
  const normalized = value.trim();
  if (!normalized || /[\r\n]/.test(normalized)) {
    throw new Error(`${field} must be a non-empty single-line value`);
  }
  return normalized;
}

export function approvalSigningBytes(input: {
  manifestSha256: string;
  approverActorId: string;
  decision: ApprovalDecision;
  approvedAt: string;
  nonce: string;
  keyId: string;
}): Buffer {
  const manifestSha256 = requireSha256(input.manifestSha256);
  const approverActorId = requireSingleLine(input.approverActorId, "approver_actor_id");
  const approvedAt = requireSingleLine(input.approvedAt, "approved_at");
  const nonce = requireSingleLine(input.nonce, "nonce");
  const keyId = requireSingleLine(input.keyId, "key_id");

  return Buffer.from(
    [
      APPROVAL_SCHEMA,
      `manifest_sha256=${manifestSha256}`,
      `approver_actor_id=${approverActorId}`,
      "actor_kind=human",
      `decision=${input.decision}`,
      `approved_at=${approvedAt}`,
      `nonce=${nonce}`,
      `key_id=${keyId}`,
      `signature_algorithm=${SIGNATURE_ALGORITHM}`,
    ].join("\n"),
    "utf8",
  );
}

export function verifyOperatorToken(authorizationHeader: string | null): boolean {
  const expected = process.env.KCC_APPROVAL_TOKEN;
  if (!expected) return false;
  if (!authorizationHeader?.startsWith("Bearer ")) return false;

  const supplied = authorizationHeader.slice("Bearer ".length);
  const suppliedBytes = Buffer.from(supplied, "utf8");
  const expectedBytes = Buffer.from(expected, "utf8");
  if (suppliedBytes.length !== expectedBytes.length) return false;
  return timingSafeEqual(suppliedBytes, expectedBytes);
}

export function signPromotionApproval(input: {
  manifestSha256: string;
  decision: ApprovalDecision;
}): SignedPromotionApproval {
  const approverActorId = requireSingleLine(
    process.env.KCC_APPROVER_ACTOR_ID ?? "",
    "KCC_APPROVER_ACTOR_ID",
  );
  const keyId = requireSingleLine(process.env.KCC_APPROVAL_KEY_ID ?? "", "KCC_APPROVAL_KEY_ID");
  const privateKeyPem = process.env.KCC_APPROVAL_ED25519_PRIVATE_KEY_PEM;
  if (!privateKeyPem) {
    throw new Error("KCC_APPROVAL_ED25519_PRIVATE_KEY_PEM is not configured");
  }

  const approvedAt = new Date().toISOString();
  const nonce = randomUUID();
  const manifestSha256 = requireSha256(input.manifestSha256);
  const payload = approvalSigningBytes({
    manifestSha256,
    approverActorId,
    decision: input.decision,
    approvedAt,
    nonce,
    keyId,
  });
  const privateKey = createPrivateKey(privateKeyPem.replace(/\\n/g, "\n"));
  if (privateKey.asymmetricKeyType !== "ed25519") {
    throw new Error("configured approval signing key must be Ed25519");
  }
  const signature = sign(null, payload, privateKey).toString("base64");

  return {
    approval_schema: APPROVAL_SCHEMA,
    manifest_sha256: manifestSha256,
    approver_actor_id: approverActorId,
    actor_kind: "human",
    decision: input.decision,
    approved_at: approvedAt,
    nonce,
    key_id: keyId,
    signature_algorithm: SIGNATURE_ALGORITHM,
    signature_base64: signature,
  };
}
