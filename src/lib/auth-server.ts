import { auth } from "./auth";
import { headers } from "next/headers";

export async function getSession() {
  return auth.api.getSession({ headers: headers() });
}

export async function requireAdmin() {
  const s = await getSession();
  if (!s?.user) {
    return null;
  }
  return s;
}
