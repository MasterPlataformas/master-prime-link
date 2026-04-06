import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Loader2, RefreshCw, Eye, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import moment from "moment";
import SubmissionDetail from "../components/SubmissionDetail";

const ENTITIES = [
  { entity: "PortoFormPF", label: "Porto PF" },
  { entity: "PortoFormPJ", label: "Porto PJ" },
  { entity: "ItauFormPF", label: "Itaú PF" },
  { entity: "ItauFormPJ", label: "Itaú PJ" },
  { entity: "BradescoFormPF", label: "Bradesco PF" },
  { entity: "BradescoFormPJ", label: "Bradesco PJ" },
];

export default function Submissions() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    const results = await Promise.all(
      ENTITIES.map(async ({ entity, label }) => {
        const data = await base44.entities[entity].list("-created_date", 200);
        return data.map((r) => ({ ...r, _entityLabel: label }));
      })
    );
    const merged = results.flat().sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    setRecords(merged);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = records.filter((r) => {
    const q = search.toLowerCase();
    return (
      (r.nome_completo || "").toLowerCase().includes(q) ||
      (r.razao_social || "").toLowerCase().includes(q) ||
      (r.socio_nome || "").toLowerCase().includes(q) ||
      (r.cpf || "").includes(q) ||
      (r.cnpj || "").includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl font-bold mb-2">Banco de Dados</h1>
        <div className="w-16 h-1 bg-secondary rounded-full mb-4" />
        <p className="text-muted-foreground">Todos os formulários preenchidos pelos clientes.</p>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Buscar por nome, CPF ou CNPJ..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={load}>
          <RefreshCw className="h-3 w-3" />
          Atualizar
        </Button>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-card p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">Detalhes — {selected._entityLabel}</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelected(null)}><X className="h-4 w-4" /></Button>
            </div>
            <SubmissionDetail record={selected} />
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-10 text-center">
          <p className="text-muted-foreground">{search ? "Nenhum resultado encontrado." : "Nenhum formulário preenchido ainda."}</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 font-medium">Nome</th>
                  <th className="text-left px-4 py-3 font-medium">CPF/CNPJ</th>
                  <th className="text-left px-4 py-3 font-medium">Formulário</th>
                  <th className="text-left px-4 py-3 font-medium">Data/Hora</th>
                  <th className="text-left px-4 py-3 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id + r._entityLabel} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{r.nome_completo || r.razao_social || r.socio_nome || "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.cpf || r.cnpj || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold bg-muted px-2 py-1 rounded-full">{r._entityLabel}</span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{moment(r.created_date).local().format("DD/MM/YYYY HH:mm")}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="sm" className="gap-2" onClick={() => setSelected(r)}>
                        <Eye className="h-3 w-3" />Ver
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2 border-t border-border text-xs text-muted-foreground">
            {filtered.length} registro(s) encontrado(s)
          </div>
        </div>
      )}
    </div>
  );
}