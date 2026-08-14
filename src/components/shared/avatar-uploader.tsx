"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadFileAction } from "@/actions/upload";
import { updateAvatarAction } from "@/actions/profile";

export function AvatarUploader() {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadFileAction("avatars", fd);
    if (!result.success) {
      setUploading(false);
      toast.error(result.error);
      return;
    }

    const saveResult = await updateAvatarAction(result.data.url);
    setUploading(false);
    if (!saveResult.success) {
      toast.error(saveResult.error);
      return;
    }
    toast.success("Avatar updated.");
    router.refresh();
  }

  return (
    <Button asChild variant="secondary" size="sm" disabled={uploading}>
      <label className="cursor-pointer">
        {uploading ? <Loader2 className="mr-xs h-4 w-4 animate-spin" /> : <Upload className="mr-xs h-4 w-4" />}
        {uploading ? "Uploading..." : "Change photo"}
        <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleChange} disabled={uploading} />
      </label>
    </Button>
  );
}
