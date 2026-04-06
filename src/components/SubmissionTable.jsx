import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Eye, X } from "lucide-react";
import moment from "moment";
import SubmissionDetail from "./SubmissionDetail";

export default function SubmissionTable({ records, onRefresh }) {
  const [selected, setSelected] = useState(null);

  if (!records || records.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-10 text-center">
        <p className="text-muted-foreground">Nenhum formulário preenchido ainda.</p>
        <Button variant="outline" size="sm" className="mt-4 gap-2" onClick={onRefresh}>
          <RefreshCw className="h-3 w-3" />
          Atualizar
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button variant="outline" size="sm" className="gap-2" onClick={onRefresh}>
          <RefreshCw className="h-3 w-3" />
          Atualizar
        </Button>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-card p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">Detalhes do Formulário</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelected(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <SubmissionDetail record={selected} />
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 font-medium">Nome</th>
                <th className="text-left px-4 py-3 font-medium">CPF/CNPJ</th>
                <th className="text-left px-4 py-3 font-medium">Data/Hora</th>
                <th className="text-left px-4 py-3 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">
                    {record.nome_completo || record.razao_social || record.socio_nome || "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {record.cpf || record.cnpj || "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {moment(record.created_date).format("DD/MM/YYYY HH:mm")}
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" className="gap-2" onClick={() => setSelected(record)}>
                      <Eye className="h-3 w-3" />
                      Ver
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}