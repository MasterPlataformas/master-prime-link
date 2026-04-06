import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Label } from "@/components/ui/label";
import { Paperclip, CheckCircle2, Loader2 } from "lucide-react";

export default function FileUploadField({ label, name, value, onChange, required = false }) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange(name, file_url);
    setUploading(false);
  };

  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
        {!required && <span className="text-muted-foreground ml-1 text-xs">(opcional)</span>}
      </Label>
      <label className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer transition-colors text-sm ${value ? "border-green-400 bg-green-50 text-green-700" : "border-input bg-background hover:bg-muted/50 text-muted-foreground"}`}>
        {uploading ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Enviando...</>
        ) : value ? (
          <><CheckCircle2 className="h-4 w-4 text-green-600" /> Arquivo enviado ✓</>
        ) : (
          <><Paperclip className="h-4 w-4" /> Clique para anexar arquivo</>
        )}
        <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
      </label>
    </div>
  );
}