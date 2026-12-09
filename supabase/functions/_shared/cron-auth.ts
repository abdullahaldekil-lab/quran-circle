export interface CronAuthorization {
  expectedSecret?: string;
  managedSecret?: string;
  isActiveManager: (token: string) => Promise<boolean>;
}

/** Constant-time string comparison using fixed-length SHA-256 digests. */
async function timingSafeEqualStrings(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

/** Scheduled jobs require their configured secret; manual runs require a verified manager. */
export async function authorizeCronCall(
  request: Request,
  { expectedSecret, managedSecret, isActiveManager }: CronAuthorization,
): Promise<boolean> {
  const providedSecret = request.headers.get("x-cron-secret");
  if (expectedSecret && providedSecret && await timingSafeEqualStrings(providedSecret, expectedSecret)) {
    return true;
  }

  const token = /^Bearer\s+(\S+)$/i.exec(request.headers.get("Authorization") || "")?.[1];
  if (!token) return false;

  // Lovable's managed scheduler sends its private credential as a bearer token.
  // Its prefix alone never authorizes a call, and an unset secret fails closed.
  if (managedSecret && await timingSafeEqualStrings(token, managedSecret)) return true;

  try {
    return await isActiveManager(token) === true;
  } catch {
    return false;
  }
}
