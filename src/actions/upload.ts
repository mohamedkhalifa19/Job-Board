"use server";

import { createClient, createServiceClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import type { ActionResult } from "@/types";

const BUCKET_CONFIG = {
  resumes: { maxBytes: 5 * 1024 * 1024, types: ["application/pdf"], public: false },
  avatars: { maxBytes: 2 * 1024 * 1024, types: ["image/png", "image/jpeg", "image/webp"], public: true },
  "company-logos": { maxBytes: 2 * 1024 * 1024, types: ["image/png", "image/jpeg", "image/webp", "image/svg+xml"], public: true },
} as const;

type Bucket = keyof typeof BUCKET_CONFIG;

export async function uploadFileAction(bucket: Bucket, formData: FormData): Promise<ActionResult<{ path: string; url: string }>> {
  const user = await getCurrentUser();
  if (!user) return { success: false, error: "You must be signed in to upload files." };

  const file = formData.get("file");
  if (!(file instanceof File)) return { success: false, error: "No file provided." };

  const config = BUCKET_CONFIG[bucket];
  if (!config.types.includes(file.type as never)) {
    return { success: false, error: `Unsupported file type. Allowed: ${config.types.join(", ")}` };
  }
  if (file.size > config.maxBytes) {
    return { success: false, error: `File is too large. Max size is ${Math.round(config.maxBytes / 1024 / 1024)}MB.` };
  }

  const supabase = await createClient();
  const ext = file.name.split(".").pop();
  const path = `${user.id}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    upsert: true,
  });

  if (error) return { success: false, error: "Upload failed. Please try again." };

  if (config.public) {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return { success: true, data: { path, url: data.publicUrl } };
  }

  // Private bucket (resumes): return a long-lived signed URL via the
  // service-role client so recruiters can view what candidates submitted.
  const service = await createServiceClient();
  const { data, error: signError } = await service.storage
    .from(bucket)
    .createSignedUrl(path, 60 * 60 * 24 * 365);

  if (signError || !data) return { success: false, error: "Could not generate a secure link." };

  return { success: true, data: { path, url: data.signedUrl } };
}
