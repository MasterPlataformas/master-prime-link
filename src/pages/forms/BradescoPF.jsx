import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import { toast } from "sonner";
import { autoFillByCPF, autoFillByCEP } from "../../hooks/useAutoFill";

const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)", "Outros"];
const seguros = ["Sim", "Não"];

export default function BradescoPF() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));
  const handleCpfBlur = () => autoFillByCPF(data.cpf?.replace(/\D/g, ""), setData, setSearching);
  const handleCepBlur = () => autoFillByCEP(data.cep, setData, setSearchingCep, { logradouro: "logradouro", bairro: "bairro", cidade: "cidade", estado: "estado" });

  const needsConjuge = data.estado_civil === "Casado(a)";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.BradescoFormPF.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Formulário Bradesco — Pessoa Física"
      adminBg="bg-red-600"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/0d3f796b7_WhatsAppImage2026-04-03at1055342.jpeg"
      subtitle="Preencha todos os campos obrigatórios para prosseguir."
      adminColor="bg-red-500"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Dados Pessoais">
        <FormField label="CPF" name="cpf" value={data.cpf} onChange={set} placeholder="000.000.000-00" onBlur={handleCpfBlur} loading={searching} />
        <FormField label="Nome Completo" name="nome_completo" value={data.nome_completo} onChange={set} />
        <FormField label="Data de Nascimento" name="data_nascimento" value={data.data_nascimento} onChange={set} type="date" />
        <FormField label="Nacionalidade" name="nacionalidade" value={data.nacionalidade} onChange={set} placeholder="Brasileira" />
        <FormField label="Nome do Pai" name="nome_pai" value={data.nome_pai} onChange={set} hint="Se ausente, informar 'Ausente'" />
        <FormField label="Nome da Mãe" name="nome_mae" value={data.nome_mae} onChange={set} />
        <FormField label="Estado Civil" name="estado_civil" value={data.estado_civil} onChange={set} options={estadosCivis} />
        {needsConjuge && (
          <>
            <FormField label="Nome do Cônjuge" name="nome_conjuge" value={data.nome_conjuge} onChange={set} />
            <FormField label="CPF do Cônjuge" name="cpf_conjuge" value={data.cpf_conjuge} onChange={set} />
            <FormField label="Data de Nascimento do Cônjuge" name="data_nascimento_conjuge" value={data.data_nascimento_conjuge} onChange={set} type="date" />
          </>
        )}
      </FormSection>

      <FormSection title="Profissional">
        <FormField label="Nome da Empresa onde Trabalha" name="nome_empresa" value={data.nome_empresa} onChange={set} />
        <FormField label="Data de Admissão" name="data_admissao" value={data.data_admissao} onChange={set} type="date" />
        <FormField label="Renda Mensal" name="renda_mensal" value={data.renda_mensal} onChange={set} placeholder="R$ 0,00" />
      </FormSection>

      <FormSection title="Endereço">
        <FormField label="CEP" name="cep" value={data.cep} onChange={set} placeholder="00000-000" onBlur={handleCepBlur} loading={searchingCep} />
        <FormField label="Logradouro" name="logradouro" value={data.logradouro} onChange={set} />
        <FormField label="Número" name="numero" value={data.numero} onChange={set} />
        <FormField label="Complemento" name="complemento" value={data.complemento} onChange={set} required={false} />
        <FormField label="Bairro" name="bairro" value={data.bairro} onChange={set} />
        <FormField label="Cidade" name="cidade" value={data.cidade} onChange={set} />
        <FormField label="Estado" name="estado" value={data.estado} onChange={set} />
        <FormField label="Tempo de Residência" name="tempo_residencia" value={data.tempo_residencia} onChange={set} placeholder="Ex: 3 anos" />
      </FormSection>

      <FormSection title="Contato e Pagamento">
        <FormField label="E-mail" name="email" value={data.email} onChange={set} type="email" />
        <FormField label="Celular" name="celular" value={data.celular} onChange={set} placeholder="(00) 00000-0000" />
        <FormField label="Forma de Pagamento" name="forma_pagamento" value={data.forma_pagamento} onChange={set} />
        <FormField label="Deseja Seguro?" name="deseja_seguro" value={data.deseja_seguro} onChange={set} options={seguros} />
      </FormSection>
    </FormWrapper>
  );
}