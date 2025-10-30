"use server";

import { errorMessage, resumeKey } from "@/constants";
import { currUser } from "./auth";
import { adminDB } from "@/firebase/firebaseAdmin";
import { revalidatePath } from "next/cache";
import { extractAllowedKeys } from "@/utils/extractAllowedKeys";
import { ResumeType } from "@/sections/resume/formSchema";
import { _sampleResume } from "@/_dummyData/_sampleResume";
import { Timestamp } from "firebase-admin/firestore";
import { serializeFirestore } from "@/firebase/serializeFirebase";



export async function createNewResumeFromTemplate() {
  try {
    // Get current user
    const { data: user, message, success } = await currUser();

    if (!success || !user?.uid) {
      throw new Error(message || "Unauthorized request");
    }

    const resumeRef = adminDB.collection(resumeKey);

    // Ensure only allowed keys are extracted from sample resume
    const allowedKeys = Object.keys(_sampleResume) as Array<keyof ResumeType>;
    const data = extractAllowedKeys<ResumeType>(_sampleResume, allowedKeys);

    const newResumeRef = resumeRef.doc();

    // Create resume payload
    const resumeData: ResumeType & {
      createdAt: Date;
      userId: string;
    } = {
      ...data,
      createdAt: new Date(),
      userId: user.uid,
    };

    // Add resume with user info injected into contact
    await newResumeRef.set({
      ...resumeData,
      contact: {
        ...resumeData.contact,
        name: user.displayName ?? "",
        email: user.email ?? "",
        photoUrl: user.picture ?? "",
      },
    });

    return {
      success: true,
      message: "New resume created successfully",
      data: {
        id: newResumeRef.id,
        ...resumeData,
      },
    };
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "An unknown error occurred";
    return errorMessage(errorMsg);
  } finally {
    try {
      // Revalidate cache for new resume page
      revalidatePath("/resume/new");
    } catch (e) {
      console.warn("Failed to revalidate path:", e);
    }
  }
}


export async function getResumeById(resumeId: string) {
  try {
    const resumeRef = adminDB.collection(resumeKey).doc(resumeId);
    const resumeSnapshot = await resumeRef.get();

    if (!resumeSnapshot.exists) {
      throw new Error("Resume not found");
    }

    const resumeData = resumeSnapshot.data();
    if (!resumeData) {
      throw new Error("Resume data is empty");
    }

    return {
      success: true,
      data: { id: resumeId, ...serializeFirestore(resumeData) },
      message: "Resume fetched successfully",
    };
  } catch (err: any) {
    return errorMessage(err?.message || "Failed to fetch resume");
  }
}

export async function updateResumeById(
  resumeId: string,
  payload: Partial<ResumeType>
) {
  try {
    if (!resumeId || typeof resumeId !== "string") {
      throw new Error("Invalid resume ID");
    }

    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) {
      throw new Error(message || "Unauthorized request");
    }

    const resumeRef = adminDB.collection(resumeKey).doc(resumeId);
    const resumeSnap = await resumeRef.get();

    if (!resumeSnap.exists) {
      throw new Error("Resume not found");
    }

    const existingResume = resumeSnap.data();
    if (!existingResume) {
      throw new Error("Resume data is empty");
    }

    if (existingResume?.userId !== user.uid) {
      throw new Error("Unauthorized to update this resume");
    }

    // 🔹 Only allow keys defined in ResumeType
    const allowedKeys = Object.keys(_sampleResume) as Array<keyof ResumeType>;
    const data = extractAllowedKeys<Partial<ResumeType>>(payload, allowedKeys);

    await resumeRef.update({
      ...data,
      updatedAt: new Date(),
    });

    return {
      success: true,
      message: "Resume updated successfully",
      data: { id: resumeId, ...serializeFirestore(data) },
    };
  } catch (err: any) {
    return errorMessage(err?.message || "Failed to update resume");
  }
}


export async function getAllUserResume() {
  try {
    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) {
      throw new Error(message || "Unauthorized request");
    }

    const resumeRef = adminDB
      .collection(resumeKey)
      .where("userId", "==", user.uid)
      .orderBy("createdAt", "desc");

    const querySnapshot = await resumeRef.get();

    if (querySnapshot.empty) {
      return { success: false, message: "No resumes found" };
    }

    const resumes = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...serializeFirestore(doc.data()),
    }));

    return { success: true, data: resumes };
  } catch (err: any) {
    return errorMessage(err.message);
  }
}

