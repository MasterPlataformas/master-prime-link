import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Loader2, RefreshCw, Eye, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import moment from "moment";

const FIELDS_LABELS = {
  grupo: "Grupo",
  cota: "Cota",
  cedente_nome: "Nome do Cedente",
  cedente_email: "E-mail do Cedente",
  cedente_telefone: "Telefone do Cedente",
  cedente_estado_civil: "Estado Civil do Cedente",
  cessionario_tipo: "Tipo do Cessionário",
  cessionario_nome: "Nome / Razão Social",
  cessionario_email: "E-mail",
  cessionario_telefone: "Telefone",
  cessionario_renda: "Renda (PF)",
  cessionario_estado_civil: "Estado Civil (PF)",
  cessionario_socio_nome: "Nome do Sócio (PJ)",
  cessionario_socio_email: "E-mail do Sócio (PJ)",
  cessionario_socio_telefone: "Telefone do Sócio (PJ)",
  cessionario_socio_renda: "Renda do Sócio (PJ)",
  status: "Status",
};

const DOC_FIELDS = {
  cedente_doc_url: "Cedente - CNH/RG",
  cedente_certidao_url: "Cedente - Certidão",
  cedente_conjuge_doc_url: "Cedente - CNH/RG Cônjuge",
  cessionario_doc_url: "Cessionário PF - CNH/RG",
  cessionario_certidao_url: "Cessionário PF - Certidão",
  cessionario_conjuge_doc_url: "Cessionário PF - CNH/RG Cônjuge",
  cessionario_contrato_social_url: "Cessionário PJ - Contrato Social",
  cessionario_comp_endereco_url: "Cessionário PJ - Comp. Endereço",
  cessionario_socio_rg_url: "Cessionário PJ - RG do Sócio",
};

function RecordDetail({ record, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-card p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold">Transferência — {record.cedente_nome}</h3>
          <Button variant="ghost" size="icon" onClick={onClose}><X className="h-4 w-4" /></Button>
        </div>
        <div className="p-6 space-y-3">
          {Object.entries(FIELDS_LABELS).map(([key, label]) =>
            record[key] ? (
              <div key={key} className="flex gap-2 text-sm">
                <span className="font-medium text-muted-foreground w-44 shrink-0">{label}:</span>
                <span>{record[key]}</span>
              </div>
            ) : null
          )}
          <div className="pt-2 border-t border-border mt-4">
            <p className="font-semibold text-sm mb-2">Documentos Anexados:</p>
            {Object.entries(DOC_FIELDS).map(([key, label]) =>
              record[key] ? (
                <div key={key} className="flex gap-2 text-sm items-center">
                  <span className="text-muted-foreground w-44 shrink-0">{label}:</span>
                  <a href={record[key]} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">Ver documento</a>
                </div>
              ) : null
            )}
          </div>
          <div className="text-xs text-muted-foreground pt-2 border-t border-border">
            Enviado em: {moment(record.created_date).local().format("DD/MM/YYYY HH:mm")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortoTransferenciaDB() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.PortoTransferencia.list("-created_date", 200);
    setRecords(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = records.filter((r) => {
    const q = search.toLowerCase();
    return (
      (r.cedente_nome || "").toLowerCase().includes(q) ||
      (r.cessionario_nome || "").toLowerCase().includes(q) ||
      (r.grupo || "").toLowerCase().includes(q) ||
      (r.cota || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl font-bold mb-2">Banco de Dados — Transferências Porto</h1>
        <div className="w-16 h-1 bg-blue-500 rounded-full mb-4" />
        <p className="text-muted-foreground">Todas as transferências de consórcio Porto Seguro enviadas.</p>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Buscar por cedente, cessionário, grupo..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={load}>
          <RefreshCw className="h-3 w-3" />Atualizar
        </Button>
      </div>

      {selected && <RecordDetail record={selected} onClose={() => setSelected(null)} />}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-10 text-center">
          <p className="text-muted-foreground">{search ? "Nenhum resultado encontrado." : "Nenhuma transferência enviada ainda."}</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 font-medium">Cedente</th>
                  <th className="text-left px-4 py-3 font-medium">Cessionário</th>
                  <th className="text-left px-4 py-3 font-medium">Tipo</th>
                  <th className="text-left px-4 py-3 font-medium">Grupo / Cota</th>
                  <th className="text-left px-4 py-3 font-medium">Data/Hora</th>
                  <th className="text-left px-4 py-3 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{r.cedente_nome || "—"}</td>
                    <td className="px-4 py-3">{r.cessionario_nome || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${r.cessionario_tipo === "Pessoa Jurídica" ? "bg-purple-100 text-purple-700" : "bg-green-100 text-green-700"}`}>
                        {r.cessionario_tipo || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{r.grupo && r.cota ? `${r.grupo} / ${r.cota}` : "—"}</td>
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