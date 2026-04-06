import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import { toast } from "sonner";
import { autoFillByCPF, autoFillByCEP } from "../../hooks/useAutoFill";

const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)", "Outros"];
const documentos = ["RG", "CNH"];
const pagamentos = ["Boleto", "Cartão de Crédito", "Cartão Porto"];
const seguros = ["Sim", "Não"];

export default function PortoPF() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));

  const handleCpfBlur = () => autoFillByCPF(data.cpf?.replace(/\D/g, ""), setData, setSearching);
  const handleCepBlur = () => autoFillByCEP(data.cep, setData, setSearchingCep, { logradouro: "endereco", bairro: "bairro", cidade: "cidade", estado: "estado" });

  const needsConjuge = data.estado_civil === "Casado(a)";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.PortoFormPF.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Formulário Porto Seguro — Pessoa Física"
      subtitle="Preencha todos os campos obrigatórios para prosseguir."
      adminColor="bg-blue-500"
      adminBg="bg-white"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/2944fa767_WhatsAppImage2026-04-03at105534.jpg"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Dados Pessoais">
        <FormField label="CPF" name="cpf" value={data.cpf} onChange={set} placeholder="000.000.000-00" onBlur={handleCpfBlur} loading={searching} />
        <FormField label="Nome Completo" name="nome_completo" value={data.nome_completo} onChange={set} />
        <FormField label="Data de Nascimento" name="data_nascimento" value={data.data_nascimento} onChange={set} type="date" />
        <FormField label="Estado Civil" name="estado_civil" value={data.estado_civil} onChange={set} options={estadosCivis} />
        {needsConjuge && (
          <>
            <FormField label="CPF do Cônjuge" name="cpf_conjuge" value={data.cpf_conjuge} onChange={set} />
            <FormField label="Nome do Cônjuge" name="nome_conjuge" value={data.nome_conjuge} onChange={set} />
          </>
        )}
        <FormField label="E-mail" name="email" value={data.email} onChange={set} type="email" />
        <FormField label="Telefone Celular" name="telefone_celular" value={data.telefone_celular} onChange={set} placeholder="(00) 00000-0000" />
      </FormSection>

      <FormSection title="Documento de Identificação">
        <FormField label="Tipo de Documento" name="tipo_documento" value={data.tipo_documento} onChange={set} options={documentos} />
        <FormField label="Número do Documento" name="numero_documento" value={data.numero_documento} onChange={set} />
        <FormField label="Órgão Emissor" name="orgao_emissor" value={data.orgao_emissor} onChange={set} />
        <FormField label="Data de Emissão" name="data_emissao" value={data.data_emissao} onChange={set} type="date" />
      </FormSection>

      <FormSection title="Informações Adicionais">
        <FormField label="Nacionalidade" name="nacionalidade" value={data.nacionalidade} onChange={set} placeholder="Brasileira" />
        <FormField label="Cidade de Nascimento" name="cidade_nascimento" value={data.cidade_nascimento} onChange={set} />
        <FormField label="Nome da Mãe" name="nome_mae" value={data.nome_mae} onChange={set} />
        <FormField label="Remuneração" name="remuneracao" value={data.remuneracao} onChange={set} placeholder="R$ 0,00" />
        <FormField label="Profissão" name="profissao" value={data.profissao} onChange={set} />
      </FormSection>

      <FormSection title="Endereço">
        <FormField label="CEP" name="cep" value={data.cep} onChange={set} placeholder="00000-000" onBlur={handleCepBlur} loading={searchingCep} />
        <FormField label="Tipo de Logradouro" name="tipo_logradouro" value={data.tipo_logradouro} onChange={set} placeholder="Rua, Avenida, etc." />
        <FormField label="Endereço" name="endereco" value={data.endereco} onChange={set} />
        <FormField label="Número" name="numero" value={data.numero} onChange={set} />
        <FormField label="Complemento" name="complemento" value={data.complemento} onChange={set} required={false} />
        <FormField label="Bairro" name="bairro" value={data.bairro} onChange={set} />
        <FormField label="Cidade" name="cidade" value={data.cidade} onChange={set} />
        <FormField label="Estado" name="estado" value={data.estado} onChange={set} />
      </FormSection>

      <FormSection title="Pagamento">
        <FormField label="Forma de Pagamento" name="forma_pagamento" value={data.forma_pagamento} onChange={set} options={pagamentos} />
        <FormField label="Nome do Banco" name="nome_banco" value={data.nome_banco} onChange={set} />
        <FormField label="Agência" name="agencia" value={data.agencia} onChange={set} />
        <FormField label="Conta Corrente" name="conta_corrente" value={data.conta_corrente} onChange={set} />
        <FormField label="Dígito da Conta" name="digito_conta" value={data.digito_conta} onChange={set} />
      </FormSection>

      <FormSection title="Seguro">
        <FormField label="Deseja Seguro?" name="deseja_seguro" value={data.deseja_seguro} onChange={set} options={seguros} />
      </FormSection>
    </FormWrapper>
  );
}