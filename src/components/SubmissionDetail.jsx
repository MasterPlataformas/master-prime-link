import moment from "moment";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button onClick={handleCopy} className="ml-2 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
      {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

const hiddenFields = ["id", "created_by", "updated_date", "status"];

const fieldLabels = {
  cpf: "CPF", cnpj: "CNPJ", nome_completo: "Nome Completo", razao_social: "Razão Social",
  nome_fantasia: "Nome Fantasia", data_nascimento: "Data de Nascimento", estado_civil: "Estado Civil",
  email: "E-mail", email_empresa: "E-mail da Empresa", confirmar_email_empresa: "Confirmar E-mail",
  telefone_celular: "Telefone Celular", telefone_comercial: "Telefone Comercial",
  telefone_celular_empresa: "Celular da Empresa", celular: "Celular",
  tipo_documento: "Tipo de Documento", numero_documento: "Número do Documento",
  orgao_emissor: "Órgão Emissor", orgao_expedidor: "Órgão Expedidor", data_emissao: "Data de Emissão",
  nacionalidade: "Nacionalidade", cidade_nascimento: "Cidade de Nascimento",
  nome_mae: "Nome da Mãe", nome_pai: "Nome do Pai", sexo: "Sexo",
  remuneracao: "Remuneração", renda_mensal: "Renda Mensal", profissao: "Profissão",
  patrimonio: "Patrimônio", nome_empresa: "Empresa onde Trabalha", data_admissao: "Data de Admissão",
  tempo_residencia: "Tempo de Residência", tipo_residencia: "Tipo de Residência",
  cep: "CEP", endereco: "Endereço", logradouro: "Logradouro", tipo_logradouro: "Tipo de Logradouro",
  numero: "Número", complemento: "Complemento", bairro: "Bairro", cidade: "Cidade", estado: "Estado",
  cep_empresa: "CEP", endereco_empresa: "Endereço", tipo_logradouro_empresa: "Tipo de Logradouro",
  numero_empresa: "Número", complemento_empresa: "Complemento", bairro_empresa: "Bairro",
  cidade_empresa: "Cidade", estado_empresa: "Estado",
  forma_pagamento: "Forma de Pagamento", nome_banco: "Banco", agencia: "Agência",
  conta_corrente: "Conta Corrente", digito_conta: "Dígito da Conta", deseja_seguro: "Deseja Seguro?",
  ramo_atividade: "Ramo de Atividade", receita_mensal: "Receita Mensal",
  inscricao_estadual: "Inscrição Estadual", data_constituicao: "Data de Constituição",
  faturamento_mensal_12m: "Faturamento Mensal (12m)", valor_capital: "Valor Capital",
  atividade_principal_cnae: "CNAE", natureza_juridica: "Natureza Jurídica",
  nome_conjuge: "Nome do Cônjuge", cpf_conjuge: "CPF do Cônjuge",
  data_nascimento_conjuge: "Nasc. do Cônjuge",
  socio_nome: "Nome", socio_cpf: "CPF", socio_rg: "RG", socio_data_emissao_rg: "Emissão do RG",
  socio_orgao_expedidor: "Órgão Expedidor", socio_data_nascimento: "Data de Nascimento",
  socio_nome_pai: "Nome do Pai", socio_nome_mae: "Nome da Mãe",
  socio_data_entrada: "Data de Entrada", socio_participacao: "Participação (%)",
  socio_percentual_empresa: "Percentual na Empresa", socio_tipo_documento: "Tipo de Documento",
  socio_numero_documento: "Número do Documento", socio_estado_civil: "Estado Civil",
  socio_nome_conjuge: "Cônjuge", socio_cpf_conjuge: "CPF do Cônjuge",
  socio_email: "E-mail", socio_celular: "Celular", socio_orgao_emissor: "Órgão Emissor",
  socio_data_emissao: "Data de Emissão", socio_nacionalidade: "Nacionalidade",
  socio_cidade_nascimento: "Cidade de Nascimento", socio_remuneracao: "Remuneração",
  socio_profissao: "Profissão", socio_cep: "CEP", socio_tipo_logradouro: "Tipo de Logradouro",
  socio_endereco: "Endereço", socio_numero: "Número", socio_complemento: "Complemento",
  socio_bairro: "Bairro", socio_cidade: "Cidade", socio_estado: "Estado",
  possui_endereco_fiscal_exterior: "Endereço fiscal no exterior?",
  created_date: "Data de Envio",
};

const sections = [
  {
    title: "Dados Pessoais",
    keys: ["cpf", "nome_completo", "data_nascimento", "sexo", "estado_civil", "nacionalidade",
      "cidade_nascimento", "nome_mae", "nome_pai", "nome_conjuge", "cpf_conjuge", "data_nascimento_conjuge",
      "profissao", "remuneracao", "renda_mensal", "patrimonio",
      "nome_empresa", "data_admissao", "tempo_residencia", "tipo_residencia"],
  },
  {
    title: "Documento",
    keys: ["tipo_documento", "numero_documento", "orgao_emissor", "orgao_expedidor", "data_emissao"],
  },
  {
    title: "Contato",
    keys: ["email", "telefone_celular", "celular", "telefone_comercial"],
  },
  {
    title: "Endereço",
    keys: ["cep", "tipo_logradouro", "logradouro", "endereco", "numero", "complemento", "bairro", "cidade", "estado"],
  },
  {
    title: "Dados da Empresa",
    keys: ["cnpj", "razao_social", "nome_fantasia", "inscricao_estadual", "data_constituicao",
      "ramo_atividade", "receita_mensal", "faturamento_mensal_12m", "valor_capital",
      "atividade_principal_cnae", "natureza_juridica",
      "email_empresa", "confirmar_email_empresa", "telefone_celular_empresa"],
  },
  {
    title: "Endereço da Empresa",
    keys: ["cep_empresa", "tipo_logradouro_empresa", "endereco_empresa", "numero_empresa",
      "complemento_empresa", "bairro_empresa", "cidade_empresa", "estado_empresa",
      "possui_endereco_fiscal_exterior"],
  },
  {
    title: "Dados do Sócio",
    keys: ["socio_nome", "socio_cpf", "socio_rg", "socio_data_nascimento", "socio_tipo_documento",
      "socio_numero_documento", "socio_orgao_expedidor", "socio_orgao_emissor",
      "socio_data_emissao_rg", "socio_data_emissao", "socio_estado_civil",
      "socio_nome_conjuge", "socio_cpf_conjuge", "socio_nome_pai", "socio_nome_mae",
      "socio_data_entrada", "socio_participacao", "socio_percentual_empresa",
      "socio_nacionalidade", "socio_cidade_nascimento", "socio_remuneracao", "socio_profissao",
      "socio_email", "socio_celular"],
  },
  {
    title: "Endereço do Sócio",
    keys: ["socio_cep", "socio_tipo_logradouro", "socio_endereco", "socio_numero",
      "socio_complemento", "socio_bairro", "socio_cidade", "socio_estado"],
  },
  {
    title: "Pagamento",
    keys: ["forma_pagamento", "nome_banco", "agencia", "conta_corrente", "digito_conta", "deseja_seguro"],
  },
  {
    title: "Envio",
    keys: ["created_date"],
  },
];

function formatValue(key, value) {
  if (key === "created_date") return moment(value).local().format("DD/MM/YYYY HH:mm:ss");
  // Convert YYYY-MM-DD dates to Brazilian format
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split("-");
    return `${d}/${m}/${y}`;
  }
  return String(value);
}

export default function SubmissionDetail({ record }) {
  return (
    <div className="p-6 space-y-6">
      {sections.map((section) => {
        const entries = section.keys
          .filter((key) => record[key] !== null && record[key] !== undefined && record[key] !== "")
          .map((key) => [key, record[key]]);

        if (entries.length === 0) return null;

        return (
          <div key={section.title}>
            <div className="flex items-center gap-3 mb-3">
              <h4 className="font-semibold text-sm text-foreground">{section.title}</h4>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-1 gap-1">
              {entries.map(([key, value]) => (
                <div key={key} className="flex justify-between items-start py-1.5 border-b border-border/50 last:border-0">
                  <span className="text-xs text-muted-foreground w-1/2">
                    {fieldLabels[key] || key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </span>
                  <div className="flex items-center justify-end w-1/2">
                    <span className="text-xs font-medium text-right break-words">
                      {formatValue(key, value)}
                    </span>
                    <CopyButton value={formatValue(key, value)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}