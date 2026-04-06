import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import FileUploadField from "../../components/FileUploadField";
import { toast } from "sonner";

export default function BradescoImovel() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.FaturamentoForm.create({ ...data, banco: "Bradesco", tipo: "Imóvel" });
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Faturamento Bradesco — Imóvel"
      subtitle="Preencha os dados e anexe os documentos necessários."
      adminColor="bg-red-500"
      adminBg="bg-red-600"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/0d3f796b7_WhatsAppImage2026-04-03at1055342.jpeg"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Identificação do Processo">
        <FormField label="Nome do Consultor" name="consultor" value={data.consultor} onChange={set} placeholder="Nome do consultor responsável" />
        <FormField label="Grupo" name="grupo" value={data.grupo} onChange={set} placeholder="Ex: 00123" />
        <FormField label="Cota" name="cota" value={data.cota} onChange={set} placeholder="Ex: 001" />
        <FormField label="E-mail do Cliente" name="cliente_email" value={data.cliente_email} onChange={set} type="email" required={false} />
        <FormField label="Telefone do Cliente" name="cliente_telefone" value={data.cliente_telefone} onChange={set} required={false} />
      </FormSection>

      <FormSection title="Documentos do Comprador">
        <FileUploadField label="Documento com Foto (RG ou CNH)" name="doc_comprador_foto_url" value={data.doc_comprador_foto_url} onChange={set} />
        <FileUploadField label="CPF (se não constar no doc.)" name="doc_comprador_cpf_url" value={data.doc_comprador_cpf_url} onChange={set} />
        <FileUploadField label="Comprovante de Residência (até 90 dias)" name="doc_comprador_residencia_url" value={data.doc_comprador_residencia_url} onChange={set} />
        <FileUploadField label="Comprovante de Renda" name="doc_comprador_renda_url" value={data.doc_comprador_renda_url} onChange={set} />
        <FileUploadField label="Declaração de IR (se houver)" name="doc_comprador_ir_url" value={data.doc_comprador_ir_url} onChange={set} />
        <FileUploadField label="Certidão de Estado Civil" name="doc_comprador_estado_civil_url" value={data.doc_comprador_estado_civil_url} onChange={set} />
      </FormSection>

      <FormSection title="Documentos do Imóvel">
        <FileUploadField label="Matrícula Atualizada (até 30 dias)" name="doc_imovel_matricula_url" value={data.doc_imovel_matricula_url} onChange={set} />
        <FileUploadField label="Certidão de Ônus Reais" name="doc_imovel_certidao_url" value={data.doc_imovel_certidao_url} onChange={set} />
        <FileUploadField label="IPTU com Valor Venal" name="doc_imovel_iptu_url" value={data.doc_imovel_iptu_url} onChange={set} />
        <FileUploadField label="Escritura do Imóvel" name="doc_imovel_escritura_url" value={data.doc_imovel_escritura_url} onChange={set} />
        <FileUploadField label="Habite-se (se aplicável)" name="doc_imovel_habitese_url" value={data.doc_imovel_habitese_url} onChange={set} />
        <FileUploadField label="Planta / Projeto (se construção)" name="doc_imovel_projeto_url" value={data.doc_imovel_projeto_url} onChange={set} />
      </FormSection>

      <FormSection title="Documentos do Vendedor — Pessoa Física">
        <FileUploadField label="RG e CPF" name="doc_vendedor_pf_rg_url" value={data.doc_vendedor_pf_rg_url} onChange={set} />
        <FileUploadField label="Certidão de Estado Civil" name="doc_vendedor_pf_estado_civil_url" value={data.doc_vendedor_pf_estado_civil_url} onChange={set} />
        <FileUploadField label="Certidões Negativas" name="doc_vendedor_pf_certidoes_url" value={data.doc_vendedor_pf_certidoes_url} onChange={set} />
        <FileUploadField label="Dados Bancários" name="doc_vendedor_pf_dados_bancarios_url" value={data.doc_vendedor_pf_dados_bancarios_url} onChange={set} />
      </FormSection>

      <FormSection title="Documentos do Vendedor — Pessoa Jurídica">
        <FileUploadField label="Cartão CNPJ" name="doc_vendedor_pj_cnpj_url" value={data.doc_vendedor_pj_cnpj_url} onChange={set} />
        <FileUploadField label="Contrato Social Atualizado" name="doc_vendedor_pj_contrato_url" value={data.doc_vendedor_pj_contrato_url} onChange={set} />
        <FileUploadField label="Documentos dos Sócios (RG/CPF)" name="doc_vendedor_pj_socios_url" value={data.doc_vendedor_pj_socios_url} onChange={set} />
        <FileUploadField label="Dados Bancários da Empresa" name="doc_vendedor_pj_dados_bancarios_url" value={data.doc_vendedor_pj_dados_bancarios_url} onChange={set} />
      </FormSection>
    </FormWrapper>
  );
}