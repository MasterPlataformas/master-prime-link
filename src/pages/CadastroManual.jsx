import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, CheckCircle2, Wand2, Save, FileUp, Paperclip } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const formTypes = [
  { label: "Porto Seguro — Pessoa Física", entity: "PortoFormPF" },
  { label: "Porto Seguro — Pessoa Jurídica", entity: "PortoFormPJ" },
  { label: "Itaú — Pessoa Física", entity: "ItauFormPF" },
  { label: "Itaú — Pessoa Jurídica", entity: "ItauFormPJ" },
  { label: "Bradesco — Pessoa Física", entity: "BradescoFormPF" },
  { label: "Bradesco — Pessoa Jurídica", entity: "BradescoFormPJ" },
  { label: "Faturamento", entity: "FaturamentoForm" },
  { label: "Transferência Porto Seguro", entity: "PortoTransferencia" },
];

export default function CadastroManual() {
  const [selectedType, setSelectedType] = useState("");
  const [text, setText] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfName, setPdfName] = useState("");
  const [extractedData, setExtractedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleExtractFromText = async () => {
    if (!text.trim()) {
      toast.error("Cole o texto com os dados do cliente.");
      return;
    }
    if (!selectedType) {
      toast.error("Selecione o tipo de formulário antes de extrair.");
      return;
    }
    setLoading(true);
    setExtractedData(null);
    setSaved(false);

    const raw = await base44.integrations.Core.InvokeLLM({
      prompt: `Você é um assistente que extrai dados de clientes de um texto livre e os mapeia para um JSON estruturado.

Texto com dados do cliente:
---
${text}
---

Schema esperado (use EXATAMENTE esses nomes de campos):
${selectedType ? `Tipo: ${selectedType}` : 'Extraia todos os dados visíveis'}

Extraia todos os dados que conseguir encontrar no texto e retorne SOMENTE um JSON válido com os campos do schema preenchidos. Não invente dados. Não adicione explicações, retorne apenas o JSON.`,
    });

    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      setExtractedData(jsonMatch ? JSON.parse(jsonMatch[0]) : {});
    } catch {
      toast.error("Não foi possível extrair os dados. Tente reformatar o texto.");
    }
    setLoading(false);
  };

  const handleExtractFromPDF = async () => {
    if (!pdfFile) {
      toast.error("Anexe um arquivo PDF.");
      return;
    }
    setLoading(true);
    setExtractedData(null);
    setSaved(false);

    const { file_url } = await base44.integrations.Core.UploadFile({ file: pdfFile });

    const schemaContext = selectedType ? `\n\nO tipo de formulário é: ${selectedType}. Use os nomes de campos em português snake_case compatíveis com esse tipo de cadastro.` : "";

    const raw = await base44.integrations.Core.InvokeLLM({
      prompt: `Você é um assistente que extrai dados de clientes de uma ficha cadastral em PDF e os mapeia para um JSON estruturado.${selectedType ? ` O tipo de formulário é: ${selectedType}.` : ""}${schemaContext}

Extraia todos os dados visíveis no formulário PDF e retorne SOMENTE um JSON válido com os campos preenchidos. Não invente dados. Não adicione explicações, retorne apenas o JSON.`,
      file_urls: [file_url],
      model: "claude_sonnet_4_6",
    });

    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      setExtractedData(jsonMatch ? JSON.parse(jsonMatch[0]) : {});
    } catch {
      toast.error("Não foi possível extrair os dados do PDF.");
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!extractedData) return;
    if (!selectedType) {
      toast.error("Selecione o tipo de formulário antes de salvar.");
      return;
    }
    setSaving(true);
    await base44.entities[selectedType].create(extractedData);
    setSaved(true);
    setSaving(false);
    toast.success("Dados salvos com sucesso!");
  };

  const updateField = (key, value) => {
    setExtractedData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl font-bold mb-2">Cadastro Manual</h1>
        <div className="w-16 h-1 bg-secondary rounded-full mb-4" />
        <p className="text-muted-foreground">
          Cole os dados do cliente em texto livre e o sistema extrai e salva automaticamente no banco de dados.
        </p>
      </div>

      <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
        {/* Step 1: Select type */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold">1. Selecione o tipo de formulário</Label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              {formTypes.map((f) => (
                <SelectItem key={f.entity} value={f.entity}>{f.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Step 2: Input method */}
        <Tabs defaultValue="texto">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">2. Escolha como inserir os dados</Label>
            <TabsList className="w-full">
              <TabsTrigger value="texto" className="flex-1">Colar Texto</TabsTrigger>
              <TabsTrigger value="pdf" className="flex-1">Anexar PDF</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="texto" className="space-y-3 mt-3">
            <p className="text-xs text-muted-foreground">Pode colar em qualquer formato: lista numerada, texto corrido, WhatsApp, etc.</p>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Exemplo:\n1 - Nome: Jo\u00e3o da Silva\n2 - CPF: 123.456.789-00\n3 - Data de nascimento: 01/01/1990\n...`}
              className="min-h-[200px] font-mono text-sm"
            />
            <Button onClick={handleExtractFromText} disabled={loading || !text.trim()} className="w-full gap-2">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Extraindo dados...</> : <><Wand2 className="h-4 w-4" /> Extrair Dados do Texto</>}
            </Button>
          </TabsContent>

          <TabsContent value="pdf" className="space-y-3 mt-3">
            <p className="text-xs text-muted-foreground">Anexe a ficha cadastral em PDF (ex: formulários da Ololu) e a IA extrai os dados automaticamente.</p>
            <label className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl px-4 py-8 cursor-pointer transition-colors ${
              pdfFile ? "border-green-400 bg-green-50 text-green-700" : "border-input bg-background hover:bg-muted/50 text-muted-foreground"
            }`}>
              {pdfFile ? (
                <><CheckCircle2 className="h-6 w-6 text-green-600" /><span className="font-medium text-sm">{pdfName}</span><span className="text-xs">Arquivo pronto para processar</span></>
              ) : (
                <><FileUp className="h-6 w-6" /><span className="font-medium text-sm">Clique para anexar PDF</span><span className="text-xs">Fichas da Ololu, Porto, Itaú, Bradesco, etc.</span></>
              )}
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => {
                const f = e.target.files[0];
                if (f) { setPdfFile(f); setPdfName(f.name); setExtractedData(null); setSaved(false); }
              }} />
            </label>
            {!selectedType && pdfFile && (
              <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                ⚠️ Selecione o tipo de formulário acima para melhor extração. Você pode extrair mesmo assim.
              </p>
            )}
            <Button onClick={handleExtractFromPDF} disabled={loading || !pdfFile} className="w-full gap-2">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Processando PDF...</> : <><Wand2 className="h-4 w-4" /> Extrair Dados do PDF</>}
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      {/* Extracted Data Preview */}
      {extractedData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-card rounded-2xl border border-border p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">3. Revise os dados extraídos</h2>
            <span className="text-xs text-muted-foreground">{Object.keys(extractedData).length} campos encontrados</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(extractedData).map(([key, value]) => (
              <div key={key} className="space-y-1">
                <Label className="text-xs text-muted-foreground">{key}</Label>
                <input
                  className="w-full border border-input rounded-md px-3 py-1.5 text-sm bg-background"
                  value={value || ""}
                  onChange={(e) => updateField(key, e.target.value)}
                />
              </div>
            ))}
          </div>

          <Button
            onClick={handleSave}
            disabled={saving || saved}
            className="w-full gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            {saved ? (
              <><CheckCircle2 className="h-4 w-4" /> Salvo com sucesso!</>
            ) : saving ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Salvando...</>
            ) : (
              <><Save className="h-4 w-4" /> Salvar no Banco de Dados</>
            )}
          </Button>
        </motion.div>
      )}
    </div>
  );
}