"use server";

import { errorMessage } from "@/constants";
import jwt from "jsonwebtoken";
import axios from "axios";
import { cookies } from "next/headers";
import { currUser } from "./auth";

interface GeneratePdfArgs {
  font: string;
  textColor: string;
  bgColor: string;
  url: string;
}

export async function downloadPdf ({
  font,
  textColor,
  bgColor,
  url,
}: GeneratePdfArgs) {
  try {
    // ✅ Auth
    const {success, message, data: user} = await currUser();
    if (!success) throw new Error(message)
        // 
    const id = user?.uid || "guest";
    const token = jwt.sign({ id }, process.env.TOKEN_SECRET!, {
      expiresIn: "5m",
    });

    // ✅ Extract qweek-page-settings cookie
    const cookieStore = cookies();
    const qweekPageSettings = await (await cookieStore).get("qweek-page-settings")?.value || "";

    // ✅ Build target URL
    const baseUrl =
      process.env.NODE_ENV === "development"
        ? `http://localhost:3000/${url}`
        : `https://www.qweek-resume.com.ng/${url}`;
    const fullUrl = `${baseUrl}?qweekPageSettings=${encodeURIComponent(
      qweekPageSettings
    )}`;

    const payload = { url: fullUrl, selectedFont: font, textColor, bgColor };

    const serverLink =
      process.env.NODE_ENV === "development"
        ? "http://localhost:4000/resume"
        : "https://make-pdf.onrender.com/resume";

    // ✅ Retry logic
    const MAX_RETRIES = 3;
    let attempt = 0;
    let buffer: Buffer | undefined;

    while (attempt < MAX_RETRIES) {
      try {
        const { data: response } = await axios.post(serverLink, payload, {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
          responseType: "arraybuffer", // ✅ Ensure we get raw buffer
        });

        if (!response.success) {
          throw new Error(response.message || "Failed to generate PDF.");
        }

        buffer = Buffer.from(response.data);
        break;
      } catch (err: any) {
        if (err.response?.status >= 500) {
          attempt++;
          if (attempt >= MAX_RETRIES) {
            throw new Error("Server error. Maximum retry attempts reached.");
          }
        } else {
          throw err;
        }
      }
    }

    if (!buffer) {
      throw new Error("Failed to generate PDF after multiple attempts.");
    }

    return new Response(new Uint8Array(buffer), {
        status: 200,
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": "attachment; filename=resume.pdf",
            "Content-Length": buffer.length.toString(),
        },
        });
  } catch (err: any) {
    return errorMessage(err.message || "An unexpected error occurred.");
  }
}
