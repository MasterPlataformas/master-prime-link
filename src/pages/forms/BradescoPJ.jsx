import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { autoFillByCEP } from "../../hooks/useAutoFill";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import { toast } from "sonner";

const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)", "Outros"];
const documentos = ["RG", "CNH"];
const seguros = ["Sim", "Não"];

export default function BradescoPJ() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));
  const handleCepBlur = () => autoFillByCEP(data.cep, setData, setSearchingCep, { logradouro: "logradouro", bairro: "bairro", cidade: "cidade", estado: "estado" });

  const needsConjuge = data.socio_estado_civil === "Casado(a)";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.BradescoFormPJ.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Formulário Bradesco — Pessoa Jurídica"
      adminBg="bg-red-600"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/0d3f796b7_WhatsAppImage2026-04-03at1055342.jpeg"
      subtitle="Preencha todos os campos obrigatórios para prosseguir."
      adminColor="bg-red-500"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Dados da Empresa">
        <FormField label="CNPJ" name="cnpj" value={data.cnpj} onChange={set} placeholder="00.000.000/0000-00" />
        <FormField label="Razão Social" name="razao_social" value={data.razao_social} onChange={set} />
        <FormField label="Nome Fantasia" name="nome_fantasia" value={data.nome_fantasia} onChange={set} />
        <FormField label="Ramo de Atividade / O que fazem" name="ramo_atividade" value={data.ramo_atividade} onChange={set} />
      </FormSection>

      <FormSection title="Dados do Sócio">
        <FormField label="Nome Completo do Sócio" name="socio_nome" value={data.socio_nome} onChange={set} />
        <FormField label="CPF do Sócio" name="socio_cpf" value={data.socio_cpf} onChange={set} />
        <FormField label="Data de Nascimento" name="socio_data_nascimento" value={data.socio_data_nascimento} onChange={set} type="date" />
        <FormField label="Tipo de Documento" name="socio_tipo_documento" value={data.socio_tipo_documento} onChange={set} options={documentos} />
        <FormField label="Número do Documento" name="socio_numero_documento" value={data.socio_numero_documento} onChange={set} />
        <FormField label="Percentual na Empresa (%)" name="socio_percentual_empresa" value={data.socio_percentual_empresa} onChange={set} placeholder="Ex: 100%" />
        <FormField label="Estado Civil do Sócio" name="socio_estado_civil" value={data.socio_estado_civil} onChange={set} options={estadosCivis} />
        {needsConjuge && (
          <>
            <FormField label="Nome do Cônjuge" name="socio_nome_conjuge" value={data.socio_nome_conjuge} onChange={set} />
            <FormField label="CPF do Cônjuge" name="socio_cpf_conjuge" value={data.socio_cpf_conjuge} onChange={set} />
          </>
        )}
      </FormSection>

      <FormSection title="Endereço">
        <FormField label="CEP" name="cep" value={data.cep} onChange={set} placeholder="00000-000" onBlur={handleCepBlur} loading={searchingCep} />
        <FormField label="Logradouro" name="logradouro" value={data.logradouro} onChange={set} />
        <FormField label="Número" name="numero" value={data.numero} onChange={set} />
        <FormField label="Complemento" name="complemento" value={data.complemento} onChange={set} required={false} />
        <FormField label="Bairro" name="bairro" value={data.bairro} onChange={set} />
        <FormField label="Cidade" name="cidade" value={data.cidade} onChange={set} />
        <FormField label="Estado" name="estado" value={data.estado} onChange={set} />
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