import { Timestamp } from "firebase-admin/firestore";

export function serializeFirestore(obj: any): any {
  if (obj instanceof Timestamp) {
    return obj.toDate().toISOString();
  } else if (Array.isArray(obj)) {
    return obj.map(serializeFirestore);
  } else if (obj !== null && typeof obj === "object") {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, serializeFirestore(v)])
    );
  }
  return obj;
}