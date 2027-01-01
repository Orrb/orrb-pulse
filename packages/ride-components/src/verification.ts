import type { Tone } from "@orrb/pulse";
export type VerificationState =
  "verified" | "pending" | "unverified" | "expired" | "rejected";
const messages = {
  verified: ["Verified", "सत्यापित"],
  pending: ["Verification pending", "सत्यापन लंबित"],
  unverified: ["Not verified", "असत्यापित"],
  expired: ["Verification expired", "सत्यापन समाप्त"],
  rejected: ["Verification unsuccessful", "सत्यापन असफल"],
} as const;
export function verificationPresentation(
  status: VerificationState,
  hi: boolean,
) {
  const actual = Object.prototype.hasOwnProperty.call(messages, status)
    ? status
    : "unverified";
  const tone: Tone =
    actual === "verified"
      ? "success"
      : actual === "pending" || actual === "expired"
        ? "warning"
        : actual === "rejected"
          ? "error"
          : "neutral";
  return { label: messages[actual][hi ? 1 : 0], tone };
}
