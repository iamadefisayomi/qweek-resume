"use server";

import { errorMessage } from "@/constants";
import { currUser } from "./auth";
import { adminDB } from "@/firebase/firebaseAdmin";
import { revalidatePath } from "next/cache";
import { serializeFirestore } from "@/firebase/serializeFirebase";

// Firestore collection for resume settings
const resumeSettingsKey = "resumeSettings";

export interface ResumeSettings {
  selectedFont: string;
  pageSize: { label: string; width: number };
  resumeList: string[];
  docName: string;
  userId: string;   // ✅ explicitly add this since we always save it
  updatedAt?: Date; // ✅ optional, since it's auto-set on save
}

/**
 * ✅ Save settings by resumeId
 */
export async function saveResumeSettings(
  resumeId: string,
  settings: Partial<ResumeSettings>
) {
  try {
    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) {
      throw new Error(message || "Unauthorized request");
    }

    const ref = adminDB.collection(resumeSettingsKey).doc(resumeId);

    await ref.set(
      {
        ...settings,
        userId: user.uid, // ✅ always enforce ownership
        updatedAt: new Date(),
      },
      { merge: true } // ✅ merge prevents overwriting other fields
    );

    // Revalidate just this resume page
    revalidatePath(`/resume/${resumeId}`);

    return {
      success: true,
      message: "Resume settings saved",
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Unknown error";
    return errorMessage(errorMsg);
  }
}

/**
 * ✅ Load settings by resumeId
 */
export async function getResumeSettings(
  resumeId: string
): Promise<ResumeSettings | null> {
  try {
    // Get current user
    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) {
      throw new Error(message || "Unauthorized request");
    }

    // Fetch settings from Firestore
    const ref = adminDB.collection(resumeSettingsKey).doc(resumeId);
    const doc = await ref.get();

    if (!doc.exists) return null;

    const data = doc.data();

    // Security check: ensure only owner can access
    if (data?.userId !== user.uid) {
      throw new Error("Unauthorized access to resume settings");
    }

    // ✅ serialize to strip Firestore Timestamps into plain JS
    return serializeFirestore(data) as ResumeSettings;
  } catch (err: unknown) {
    console.error("Failed to load resume settings:", err);
    return null; // keep return type consistent
  }
}
