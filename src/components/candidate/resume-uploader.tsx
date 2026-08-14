"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FileText, UploadCloud, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadFileAction } from "@/actions/upload";
import { updateCandidateResumeAction } from "@/actions/profile";

export function ResumeUploader({ resumeUrl }: { resumeUrl: string | null }) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);

    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadFileAction("resumes", fd);
    if (!result.success) {
      setUploading(false);
      setError(result.error);
      return;
    }

    const saveResult = await updateCandidateResumeAction(result.data.url);
    setUploading(false);
    if (!saveResult.success) {
      setError(saveResult.error);
      return;
    }
    toast.success("Resume updated.");
    router.refresh();
  }

  return (
    <div className="surface-card flex flex-col items-center gap-md p-2xl text-center">
      {error && (
        <p className="w-full rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
          {error}
        </p>
      )}

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-low">
        <FileText className="h-8 w-8 text-on-surface-variant" />
      </div>

      {resumeUrl ? (
        <div className="flex flex-col gap-xs">
          <p className="text-body-md font-medium">Resume on file</p>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="text-body-sm text-secondary hover:underline">
            View current resume
          </a>
        </div>
      ) : (
        <p className="text-body-md text-on-surface-variant">No resume uploaded yet.</p>
      )}

      <Button asChild variant="secondary" disabled={uploading}>
        <label className="cursor-pointer">
          {uploading ? (
            <>
              <Loader2 className="mr-xs h-4 w-4 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <UploadCloud className="mr-xs h-4 w-4" /> {resumeUrl ? "Replace resume" : "Upload resume"}
            </>
          )}
          <input type="file" accept="application/pdf" className="hidden" onChange={handleChange} disabled={uploading} />
        </label>
      </Button>
      <p className="text-label-sm text-on-surface-variant">PDF only, max 5MB.</p>
    </div>
  );
}
