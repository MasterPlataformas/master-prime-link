import { base44 } from "@/api/base44Client";
import { toast } from "sonner";

const PF_ENTITIES = ["PortoFormPF", "ItauFormPF", "BradescoFormPF"];
const PJ_ENTITIES = ["PortoFormPJ", "ItauFormPJ", "BradescoFormPJ"];

const SKIP_FIELDS = ["id", "created_date", "updated_date", "created_by", "status"];

export async function autoFillByCPF(cpf, setData, setSearching) {
  if (!cpf || cpf.length < 11) return;
  setSearching(true);
  try {
    for (const entity of PF_ENTITIES) {
      const results = await base44.entities[entity].filter({ cpf });
      if (results.length > 0) {
        const record = results[0];
        const filled = {};
        for (const [k, v] of Object.entries(record)) {
          if (!SKIP_FIELDS.includes(k) && v) filled[k] = v;
        }
        setData((prev) => ({ ...filled, ...prev, cpf }));
        toast.success("Dados encontrados e preenchidos automaticamente!");
        return;
      }
    }
    // CPF not found - no toast, just let user fill
  } finally {
    setSearching(false);
  }
}

export async function autoFillByCNPJ(cnpj, setData, setSearching) {
  if (!cnpj || cnpj.length < 14) return;
  setSearching(true);
  try {
    for (const entity of PJ_ENTITIES) {
      const results = await base44.entities[entity].filter({ cnpj });
      if (results.length > 0) {
        const record = results[0];
        const filled = {};
        for (const [k, v] of Object.entries(record)) {
          if (!SKIP_FIELDS.includes(k) && v) filled[k] = v;
        }
        setData((prev) => ({ ...filled, ...prev, cnpj }));
        toast.success("Dados encontrados e preenchidos automaticamente!");
        return;
      }
    }
  } finally {
    setSearching(false);
  }
}

export async function autoFillByCEP(cep, setData, setSearching, fieldMapping) {
  const clean = cep?.replace(/\D/g, "");
  if (!clean || clean.length < 8) return;
  setSearching(true);
  try {
    const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`);
    const json = await res.json();
    if (json.erro) { toast.error("CEP não encontrado."); return; }
    const filled = {};
    if (fieldMapping.logradouro && json.logradouro) filled[fieldMapping.logradouro] = json.logradouro;
    if (fieldMapping.bairro && json.bairro) filled[fieldMapping.bairro] = json.bairro;
    if (fieldMapping.cidade && json.localidade) filled[fieldMapping.cidade] = json.localidade;
    if (fieldMapping.estado && json.uf) filled[fieldMapping.estado] = json.uf;
    setData((prev) => ({ ...prev, ...filled }));
    toast.success("Endereço preenchido automaticamente!");
  } catch {
    toast.error("Erro ao buscar CEP.");
  } finally {
    setSearching(false);
  }
}

export async function autoFillSocioByCPF(cpf, setData, setSearching) {
  if (!cpf || cpf.length < 11) return;
  setSearching(true);
  try {
    for (const entity of PJ_ENTITIES) {
      const results = await base44.entities[entity].filter({ socio_cpf: cpf });
      if (results.length > 0) {
        const record = results[0];
        const filled = {};
        for (const [k, v] of Object.entries(record)) {
          if (!SKIP_FIELDS.includes(k) && k.startsWith("socio_") && v) filled[k] = v;
        }
        setData((prev) => ({ ...prev, ...filled, socio_cpf: cpf }));
        toast.success("Dados do sócio encontrados e preenchidos!");
        return;
      }
    }
    // Try PF entities for socio personal data
    for (const entity of PF_ENTITIES) {
      const results = await base44.entities[entity].filter({ cpf });
      if (results.length > 0) {
        const r = results[0];
        const mapping = {
          socio_nome: r.nome_completo, socio_data_nascimento: r.data_nascimento,
          socio_email: r.email, socio_celular: r.telefone_celular,
          socio_nacionalidade: r.nacionalidade, socio_cidade_nascimento: r.cidade_nascimento,
          socio_nome_mae: r.nome_mae, socio_remuneracao: r.remuneracao,
          socio_profissao: r.profissao, socio_estado_civil: r.estado_civil,
          socio_tipo_documento: r.tipo_documento, socio_numero_documento: r.numero_documento,
          socio_orgao_emissor: r.orgao_emissor, socio_data_emissao: r.data_emissao,
          socio_cep: r.cep, socio_endereco: r.endereco, socio_numero: r.numero,
          socio_bairro: r.bairro, socio_cidade: r.cidade, socio_estado: r.estado,
          socio_tipo_logradouro: r.tipo_logradouro,
        };
        const filled = {};
        for (const [k, v] of Object.entries(mapping)) { if (v) filled[k] = v; }
        setData((prev) => ({ ...prev, ...filled, socio_cpf: cpf }));
        toast.success("Dados do sócio encontrados e preenchidos!");
        return;
      }
    }
  } finally {
    setSearching(false);
  }
}