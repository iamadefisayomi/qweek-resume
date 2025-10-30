"use server";

import { auth_token, errorMessage } from "@/constants";
import { cookies } from "next/headers";
import { adminAuth } from "@/firebase/firebaseAdmin";
import { revalidatePath } from "next/cache";
import { extractAllowedKeys } from "@/utils/extractAllowedKeys";

export const currUser = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(auth_token)?.value;

    if (!token) {
      throw new Error("Unauthorized request: No session token found.");
    }

    // Verify session cookie
    const decodedClaims = await adminAuth.verifySessionCookie(token);

    // Fetch full user record to get displayName, photoURL, etc.
    const userRecord = await adminAuth.getUser(decodedClaims.uid);

    const user = {
      uid: userRecord.uid,
      email: userRecord.email,
      displayName: userRecord.displayName ?? "",
      picture: userRecord.photoURL ?? "",
      phoneNumber: userRecord.phoneNumber ?? "",
      emailVerified: userRecord.emailVerified,
      disabled: userRecord.disabled,
    };

    return {
      success: true,
      data: user,
      message: null,
    };
  } catch (error) {
    return errorMessage(
      error instanceof Error ? error.message : "An unknown error occurred"
    );
  }
};


export const setCustomUserClaims = async (claims: { accountType: "renter" | "agent" }) => {
  try {
    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) throw new Error(message || "Unauthorized request");

    const allowedClaims = extractAllowedKeys<typeof claims>(claims, ["accountType"]);
    await adminAuth.setCustomUserClaims(user.uid, allowedClaims);

    revalidatePath("/");
    return {
      success: true,
      message: "Claims set successfully.",
      data: null,
    };
  } catch (error) {
    return errorMessage(
      error instanceof Error ? error.message : "An unknown error occurred"
    );
  }
};

export const getCustomClaims = async () => {
  try {
    const { data: user, message, success } = await currUser();
    if (!success || !user?.uid) throw new Error(message || "Unauthorized request");

    const userRecord = await adminAuth.getUser(user.uid);
    return {
      success: true,
      message: "Custom claims retrieved successfully.",
      data: userRecord.customClaims || {},
    };
  } catch (error) {
    return errorMessage(
      error instanceof Error ? error.message : "An unknown error occurred"
    );
  }
};
