import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import FileUploadField from "../../components/FileUploadField";
import { toast } from "sonner";

const tiposVeiculo = ["Novo", "Usado"];

export default function BradescoAutomovel() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.FaturamentoForm.create({ ...data, banco: "Bradesco", tipo: "Automóvel" });
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Faturamento Bradesco — Automóvel"
      subtitle="Preencha os dados e anexe os documentos necessários."
      adminColor="bg-red-500"
      adminBg="bg-red-600"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/0d3f796b7_WhatsAppImage2026-04-03at1055342.jpeg"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Identificação da Cota">
        <FormField label="Grupo" name="grupo" value={data.grupo} onChange={set} placeholder="Ex: 00123" />
        <FormField label="Cota" name="cota" value={data.cota} onChange={set} placeholder="Ex: 001" />
        <FormField label="E-mail do Cliente" name="cliente_email" value={data.cliente_email} onChange={set} type="email" required={false} />
        <FormField label="Telefone do Cliente" name="cliente_telefone" value={data.cliente_telefone} onChange={set} placeholder="(00) 00000-0000" required={false} />
        <FileUploadField label="⭐ CNH ou RG do Cliente" name="doc_identificacao_url" value={data.doc_identificacao_url} onChange={set} />
      </FormSection>

      <FormSection title="Dados do Veículo">
        <FormField label="Veículo Novo ou Usado?" name="veiculo_tipo" value={data.veiculo_tipo} onChange={set} options={tiposVeiculo} />
        <FormField label="Marca" name="veiculo_marca" value={data.veiculo_marca} onChange={set} required={false} />
        <FormField label="Modelo" name="veiculo_modelo" value={data.veiculo_modelo} onChange={set} required={false} />
        <FormField label="Versão" name="veiculo_versao" value={data.veiculo_versao} onChange={set} required={false} />
        <FormField label="Ano Fabricação" name="veiculo_ano_fab" value={data.veiculo_ano_fab} onChange={set} required={false} />
        <FormField label="Ano Modelo" name="veiculo_ano_mod" value={data.veiculo_ano_mod} onChange={set} required={false} />
        <FormField label="Cor" name="veiculo_cor" value={data.veiculo_cor} onChange={set} required={false} />
        <FormField label="Chassi" name="veiculo_chassi" value={data.veiculo_chassi} onChange={set} required={false} />
        <FormField label="Placa" name="veiculo_placa" value={data.veiculo_placa} onChange={set} required={false} />
        <FormField label="Renavam" name="veiculo_renavam" value={data.veiculo_renavam} onChange={set} required={false} />
        <FormField label="UF Licenciamento" name="veiculo_uf_licenciamento" value={data.veiculo_uf_licenciamento} onChange={set} required={false} />
        <FormField label="Valor de Venda (R$)" name="veiculo_valor_venda" value={data.veiculo_valor_venda} onChange={set} placeholder="R$ 0,00" required={false} />
        {data.veiculo_tipo === "Usado" && (
          <FileUploadField label="⭐ CRLV do Veículo" name="doc_crlv_url" value={data.doc_crlv_url} onChange={set} />
        )}
        {data.veiculo_tipo === "Novo" && (
          <FileUploadField label="⭐ Nota Fiscal do Veículo" name="doc_crlv_url" value={data.doc_crlv_url} onChange={set} />
        )}
      </FormSection>

      <FormSection title="Dados do Vendedor">
        <FormField label="Nome / Razão Social" name="vendedor_nome" value={data.vendedor_nome} onChange={set} required={false} />
        <FormField label="CPF/CNPJ" name="vendedor_cpf_cnpj" value={data.vendedor_cpf_cnpj} onChange={set} required={false} />
        <FormField label="Banco" name="vendedor_banco" value={data.vendedor_banco} onChange={set} required={false} />
        <FormField label="Agência e Conta" name="vendedor_agencia_conta" value={data.vendedor_agencia_conta} onChange={set} required={false} />
        <FormField label="Tipo de Conta" name="vendedor_tipo_conta" value={data.vendedor_tipo_conta} onChange={set} required={false} placeholder="Corrente ou Poupança" />
        <FormField label="E-mail do Vendedor" name="vendedor_email" value={data.vendedor_email} onChange={set} type="email" required={false} />
        <FormField label="Telefone do Vendedor" name="vendedor_telefone" value={data.vendedor_telefone} onChange={set} required={false} />
        <FileUploadField label="CNH ou RG do Vendedor" name="doc_vendedor_pf_rg_url" value={data.doc_vendedor_pf_rg_url} onChange={set} />
      </FormSection>

      <FormSection title="Outros Documentos">
        <FileUploadField label="⭐ Comprovante de Residência" name="doc_consorciado_residencia_url" value={data.doc_consorciado_residencia_url} onChange={set} />
        <FileUploadField label="⭐ Comprovante de Renda" name="doc_consorciado_renda_url" value={data.doc_consorciado_renda_url} onChange={set} />
      </FormSection>
    </FormWrapper>
  );
}