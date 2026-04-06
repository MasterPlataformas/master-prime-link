import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import FileUploadField from "../../components/FileUploadField";
import { toast } from "sonner";

const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)"];
const tiposCessionario = ["Pessoa Física", "Pessoa Jurídica"];

export default function PortoTransferencia() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.PortoTransferencia.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  const cedenteEhCasado = data.cedente_estado_civil === "Casado(a)";
  const cessionarioPF = data.cessionario_tipo === "Pessoa Física";
  const cessionarioPJ = data.cessionario_tipo === "Pessoa Jurídica";
  const cessionarioEhCasado = data.cessionario_estado_civil === "Casado(a)";

  return (
    <FormWrapper
      title="Transferência Porto Seguro — Consórcio"
      subtitle="Preencha os dados do cedente e do cessionário e anexe os documentos."
      adminColor="bg-blue-500"
      adminBg="bg-white"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/2944fa767_WhatsAppImage2026-04-03at105534.jpg"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      {/* Identificação da Cota */}
      <FormSection title="Identificação da Cota">
        <FormField label="Grupo" name="grupo" value={data.grupo} onChange={set} placeholder="Ex: 00123" />
        <FormField label="Cota" name="cota" value={data.cota} onChange={set} placeholder="Ex: 001" />
      </FormSection>

      {/* Cedente */}
      <FormSection title="Dados do Cedente (quem cede a cota)">
        <FormField label="Nome Completo" name="cedente_nome" value={data.cedente_nome} onChange={set} />
        <FormField label="E-mail" name="cedente_email" value={data.cedente_email} onChange={set} type="email" />
        <FormField label="Telefone" name="cedente_telefone" value={data.cedente_telefone} onChange={set} placeholder="(00) 00000-0000" />
        <FormField label="Estado Civil" name="cedente_estado_civil" value={data.cedente_estado_civil} onChange={set} options={estadosCivis} />
        <FileUploadField label="⭐ CNH ou RG do Cedente" name="cedente_doc_url" value={data.cedente_doc_url} onChange={set} />
        <FileUploadField label="⭐ Certidão de Nascimento ou Casamento" name="cedente_certidao_url" value={data.cedente_certidao_url} onChange={set} />
        {cedenteEhCasado && (
          <FileUploadField label="⭐ CNH ou RG do Cônjuge do Cedente" name="cedente_conjuge_doc_url" value={data.cedente_conjuge_doc_url} onChange={set} />
        )}
      </FormSection>

      {/* Cessionário */}
      <FormSection title="Dados do Cessionário (quem assumirá a cota)">
        <FormField label="Tipo" name="cessionario_tipo" value={data.cessionario_tipo} onChange={set} options={tiposCessionario} />
        <FormField label="Nome / Razão Social" name="cessionario_nome" value={data.cessionario_nome} onChange={set} />
        <FormField label="E-mail" name="cessionario_email" value={data.cessionario_email} onChange={set} type="email" />
        <FormField label="Telefone" name="cessionario_telefone" value={data.cessionario_telefone} onChange={set} placeholder="(00) 00000-0000" />
      </FormSection>

      {/* Cessionário PF */}
      {cessionarioPF && (
        <FormSection title="Documentos do Cessionário (Pessoa Física)">
          <FormField label="Renda" name="cessionario_renda" value={data.cessionario_renda} onChange={set} placeholder="R$ 0,00" />
          <FormField label="Estado Civil" name="cessionario_estado_civil" value={data.cessionario_estado_civil} onChange={set} options={estadosCivis} />
          <FileUploadField label="⭐ CNH ou RG do Cessionário" name="cessionario_doc_url" value={data.cessionario_doc_url} onChange={set} />
          <FileUploadField label="⭐ Certidão de Nascimento ou Casamento" name="cessionario_certidao_url" value={data.cessionario_certidao_url} onChange={set} />
          {cessionarioEhCasado && (
            <FileUploadField label="⭐ CNH ou RG do Cônjuge do Cessionário" name="cessionario_conjuge_doc_url" value={data.cessionario_conjuge_doc_url} onChange={set} />
          )}
        </FormSection>
      )}

      {/* Cessionário PJ */}
      {cessionarioPJ && (
        <FormSection title="Documentos do Cessionário (Pessoa Jurídica)">
          <FileUploadField label="⭐ Contrato Social (PDF)" name="cessionario_contrato_social_url" value={data.cessionario_contrato_social_url} onChange={set} />
          <FileUploadField label="⭐ Comprovante de Endereço da Empresa" name="cessionario_comp_endereco_url" value={data.cessionario_comp_endereco_url} onChange={set} />
          <FormField label="Nome do Sócio" name="cessionario_socio_nome" value={data.cessionario_socio_nome} onChange={set} />
          <FormField label="E-mail do Sócio" name="cessionario_socio_email" value={data.cessionario_socio_email} onChange={set} type="email" />
          <FormField label="Telefone do Sócio" name="cessionario_socio_telefone" value={data.cessionario_socio_telefone} onChange={set} placeholder="(00) 00000-0000" />
          <FormField label="Renda do Sócio" name="cessionario_socio_renda" value={data.cessionario_socio_renda} onChange={set} placeholder="R$ 0,00" />
          <FileUploadField label="⭐ RG do Sócio" name="cessionario_socio_rg_url" value={data.cessionario_socio_rg_url} onChange={set} />
        </FormSection>
      )}
    </FormWrapper>
  );
}