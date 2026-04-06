import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function FormField({ label, name, value, onChange, required = true, type = "text", options, placeholder, hint, onBlur, loading }) {
  const fieldId = `field-${name}`;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={fieldId} className="text-sm font-medium">
        {label}
        {!required && <span className="text-muted-foreground ml-1 text-xs">(opcional)</span>}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {options ? (
        <Select value={value || ""} onValueChange={(val) => onChange(name, val)}>
          <SelectTrigger id={fieldId}>
            <SelectValue placeholder={placeholder || "Selecione..."} />
          </SelectTrigger>
          <SelectContent>
            {options.map((opt) => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Input
          id={fieldId}
          type={type === "date" ? "text" : type}
          value={value || ""}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={onBlur}
          placeholder={loading ? "Buscando dados..." : (type === "date" ? "DD/MM/AAAA" : placeholder)}
          required={required}
          disabled={loading}
        />
      )}
    </div>
  );
}