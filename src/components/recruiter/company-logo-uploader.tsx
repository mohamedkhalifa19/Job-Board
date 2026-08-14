"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Building2, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadFileAction } from "@/actions/upload";
import { updateCompanyLogoAction } from "@/actions/companies";

export function CompanyLogoUploader({ logoUrl }: { logoUrl: string | null }) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadFileAction("company-logos", fd);
    if (!result.success) {
      setUploading(false);
      toast.error(result.error);
      return;
    }
    const saveResult = await updateCompanyLogoAction(result.data.url);
    setUploading(false);
    if (!saveResult.success) {
      toast.error(saveResult.error);
      return;
    }
    toast.success("Logo updated.");
    router.refresh();
  }

  return (
    <div className="surface-card flex items-center gap-md p-lg">
      <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md bg-surface-container-low">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="Company logo" className="h-full w-full object-cover" />
        ) : (
          <Building2 className="h-7 w-7 text-on-surface-variant" />
        )}
      </div>
      <Button asChild variant="secondary" size="sm" disabled={uploading}>
        <label className="cursor-pointer">
          {uploading ? <Loader2 className="mr-xs h-4 w-4 animate-spin" /> : <Upload className="mr-xs h-4 w-4" />}
          {uploading ? "Uploading..." : "Upload logo"}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" onChange={handleChange} disabled={uploading} />
        </label>
      </Button>
    </div>
  );
}
