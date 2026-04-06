import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import { toast } from "sonner";
import { autoFillByCNPJ, autoFillSocioByCPF, autoFillByCEP } from "../../hooks/useAutoFill";

const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)", "Outros"];
const documentos = ["RG", "CNH"];
const pagamentos = ["Boleto", "Cartão de Crédito", "Cartão Porto"];
const seguros = ["Sim", "Não"];

export default function PortoPJ() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchingSocio, setSearchingSocio] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);
  const [searchingCepSocio, setSearchingCepSocio] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));
  const handleCnpjBlur = () => autoFillByCNPJ(data.cnpj?.replace(/\D/g, ""), setData, setSearching);
  const handleSocioBlur = () => autoFillSocioByCPF(data.socio_cpf?.replace(/\D/g, ""), setData, setSearchingSocio);
  const handleCepEmpresaBlur = () => autoFillByCEP(data.cep_empresa, setData, setSearchingCep, { logradouro: "endereco_empresa", bairro: "bairro_empresa", cidade: "cidade_empresa", estado: "estado_empresa" });
  const handleCepSocioBlur = () => autoFillByCEP(data.socio_cep, setData, setSearchingCepSocio, { logradouro: "socio_endereco", bairro: "socio_bairro", cidade: "socio_cidade", estado: "socio_estado" });

  const needsConjuge = data.socio_estado_civil === "Casado(a)";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.email_empresa && data.email_empresa !== data.confirmar_email_empresa) {
      toast.error("Os e-mails da empresa não coincidem!");
      return;
    }
    if (data.email_empresa && data.socio_email && data.email_empresa === data.socio_email) {
      toast.error("O e-mail do sócio não pode ser igual ao da empresa!");
      return;
    }
    setLoading(true);
    await base44.entities.PortoFormPJ.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Formulário Porto Seguro — Pessoa Jurídica"
      adminBg="bg-white"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/2944fa767_WhatsAppImage2026-04-03at105534.jpg"
      subtitle="Preencha todos os campos. O e-mail do sócio deve ser diferente do e-mail da empresa."
      adminColor="bg-blue-500"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Dados da Empresa">
        <FormField label="CNPJ" name="cnpj" value={data.cnpj} onChange={set} placeholder="00.000.000/0000-00" onBlur={handleCnpjBlur} loading={searching} />
        <FormField label="Razão Social" name="razao_social" value={data.razao_social} onChange={set} />
        <FormField label="Inscrição Estadual" name="inscricao_estadual" value={data.inscricao_estadual} onChange={set} />
        <FormField label="Data de Constituição" name="data_constituicao" value={data.data_constituicao} onChange={set} type="date" />
        <FormField label="E-mail da Empresa" name="email_empresa" value={data.email_empresa} onChange={set} type="email" />
        <FormField label="Confirmar E-mail da Empresa" name="confirmar_email_empresa" value={data.confirmar_email_empresa} onChange={set} type="email" />
        <FormField label="Telefone Comercial" name="telefone_comercial" value={data.telefone_comercial} onChange={set} />
        <FormField label="Telefone Celular da Empresa" name="telefone_celular_empresa" value={data.telefone_celular_empresa} onChange={set} />
        <FormField label="Ramo de Atividade" name="ramo_atividade" value={data.ramo_atividade} onChange={set} />
        <FormField label="Receita Mensal" name="receita_mensal" value={data.receita_mensal} onChange={set} placeholder="R$ 0,00" />
      </FormSection>

      <FormSection title="Endereço da Empresa">
        <FormField label="CEP" name="cep_empresa" value={data.cep_empresa} onChange={set} placeholder="00000-000" onBlur={handleCepEmpresaBlur} loading={searchingCep} />
        <FormField label="Tipo de Logradouro" name="tipo_logradouro_empresa" value={data.tipo_logradouro_empresa} onChange={set} placeholder="Rua, Avenida, etc." />
        <FormField label="Endereço" name="endereco_empresa" value={data.endereco_empresa} onChange={set} />
        <FormField label="Número" name="numero_empresa" value={data.numero_empresa} onChange={set} />
        <FormField label="Complemento" name="complemento_empresa" value={data.complemento_empresa} onChange={set} required={false} />
        <FormField label="Bairro" name="bairro_empresa" value={data.bairro_empresa} onChange={set} />
        <FormField label="Cidade" name="cidade_empresa" value={data.cidade_empresa} onChange={set} />
        <FormField label="Estado" name="estado_empresa" value={data.estado_empresa} onChange={set} />
      </FormSection>

      <FormSection title="Dados do Sócio">
        <FormField label="CPF do Sócio" name="socio_cpf" value={data.socio_cpf} onChange={set} onBlur={handleSocioBlur} loading={searchingSocio} />
        <FormField label="Nome Completo do Sócio" name="socio_nome" value={data.socio_nome} onChange={set} />
        <FormField label="Data de Nascimento" name="socio_data_nascimento" value={data.socio_data_nascimento} onChange={set} type="date" />
        <FormField label="Estado Civil do Sócio" name="socio_estado_civil" value={data.socio_estado_civil} onChange={set} options={estadosCivis} />
        {needsConjuge && (
          <>
            <FormField label="CPF do Cônjuge do Sócio" name="socio_cpf_conjuge" value={data.socio_cpf_conjuge} onChange={set} />
            <FormField label="Nome do Cônjuge do Sócio" name="socio_nome_conjuge" value={data.socio_nome_conjuge} onChange={set} />
          </>
        )}
        <FormField label="E-mail do Sócio" name="socio_email" value={data.socio_email} onChange={set} type="email" hint="Deve ser diferente do e-mail da empresa" />
        <FormField label="Celular do Sócio" name="socio_celular" value={data.socio_celular} onChange={set} />
        <FormField label="Tipo de Documento" name="socio_tipo_documento" value={data.socio_tipo_documento} onChange={set} options={documentos} />
        <FormField label="Número do Documento" name="socio_numero_documento" value={data.socio_numero_documento} onChange={set} />
        <FormField label="Órgão Emissor" name="socio_orgao_emissor" value={data.socio_orgao_emissor} onChange={set} />
        <FormField label="Data de Emissão" name="socio_data_emissao" value={data.socio_data_emissao} onChange={set} type="date" />
        <FormField label="Nacionalidade" name="socio_nacionalidade" value={data.socio_nacionalidade} onChange={set} />
        <FormField label="Cidade de Nascimento" name="socio_cidade_nascimento" value={data.socio_cidade_nascimento} onChange={set} />
        <FormField label="Nome da Mãe" name="socio_nome_mae" value={data.socio_nome_mae} onChange={set} />
        <FormField label="Remuneração" name="socio_remuneracao" value={data.socio_remuneracao} onChange={set} placeholder="R$ 0,00" />
        <FormField label="Profissão" name="socio_profissao" value={data.socio_profissao} onChange={set} />
      </FormSection>

      <FormSection title="Endereço do Sócio">
        <FormField label="CEP" name="socio_cep" value={data.socio_cep} onChange={set} placeholder="00000-000" onBlur={handleCepSocioBlur} loading={searchingCepSocio} />
        <FormField label="Tipo de Logradouro" name="socio_tipo_logradouro" value={data.socio_tipo_logradouro} onChange={set} />
        <FormField label="Endereço" name="socio_endereco" value={data.socio_endereco} onChange={set} />
        <FormField label="Número" name="socio_numero" value={data.socio_numero} onChange={set} />
        <FormField label="Complemento" name="socio_complemento" value={data.socio_complemento} onChange={set} required={false} />
        <FormField label="Bairro" name="socio_bairro" value={data.socio_bairro} onChange={set} />
        <FormField label="Cidade" name="socio_cidade" value={data.socio_cidade} onChange={set} />
        <FormField label="Estado" name="socio_estado" value={data.socio_estado} onChange={set} />
      </FormSection>

      <FormSection title="Pagamento e Seguro">
        <FormField label="Forma de Pagamento" name="forma_pagamento" value={data.forma_pagamento} onChange={set} options={pagamentos} />
        <FormField label="Deseja Seguro?" name="deseja_seguro" value={data.deseja_seguro} onChange={set} options={seguros} />
      </FormSection>
    </FormWrapper>
  );
}