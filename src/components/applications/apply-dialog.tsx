"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UploadCloud, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { uploadFileAction } from "@/actions/upload";
import { applyToJobAction } from "@/actions/applications";

export function ApplyDialog({
  jobId,
  jobTitle,
  trigger,
}: {
  jobId: string;
  jobTitle: string;
  trigger: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [resume, setResume] = useState<{ name: string; url: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function handleResumeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadFileAction("resumes", fd);
    setUploading(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setResume({ name: file.name, url: result.data.url });
  }

  function handleSubmit(formData: FormData) {
    setError(null);
    if (!resume) {
      setError("Please upload your resume.");
      return;
    }
    formData.set("jobId", jobId);
    formData.set("resumeUrl", resume.url);

    startTransition(async () => {
      const result = await applyToJobAction(formData);
      if (!result.success) {
        setError(result.error);
        return;
      }
      toast.success("Application submitted!");
      setOpen(false);
      router.push("/candidate/applications?applied=1");
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply to {jobTitle}</DialogTitle>
          <DialogDescription>Your profile details are shared with the recruiter along with this application.</DialogDescription>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-md">
          {error && (
            <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-xs">
            <Label>Resume (PDF, max 5MB)</Label>
            <label className="flex cursor-pointer items-center justify-center gap-sm rounded-md border border-dashed border-slate-200 bg-surface-container-low px-md py-lg text-body-sm text-on-surface-variant hover:bg-surface-container">
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
                </>
              ) : resume ? (
                <>
                  <FileText className="h-4 w-4 text-primary" /> {resume.name}
                </>
              ) : (
                <>
                  <UploadCloud className="h-4 w-4" /> Click to upload your resume
                </>
              )}
              <input type="file" accept="application/pdf" className="hidden" onChange={handleResumeChange} />
            </label>
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="coverLetter">Cover letter (optional)</Label>
            <Textarea id="coverLetter" name="coverLetter" rows={5} placeholder="Tell the recruiter why you're a great fit..." />
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="portfolio">Portfolio URL (optional)</Label>
            <Input id="portfolio" name="portfolio" type="url" placeholder="https://" />
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="linkedin">LinkedIn URL (optional)</Label>
            <Input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/in/..." />
          </div>

          <DialogFooter>
            <Button type="submit" size="lg" disabled={pending || uploading} className="w-full">
              {pending ? "Submitting..." : "Submit application"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
