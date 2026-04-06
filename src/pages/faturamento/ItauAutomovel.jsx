import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import FileUploadField from "../../components/FileUploadField";
import { toast } from "sonner";

const tiposVeiculo = ["Novo", "Usado"];
const estadosCivis = ["Solteiro(a)", "Casado(a)", "Divorciado(a)", "Viúvo(a)", "Outros"];

export default function ItauAutomovel() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.FaturamentoForm.create({ ...data, banco: "Itaú", tipo: "Automóvel" });
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Faturamento Itaú — Automóvel"
      subtitle="Preencha os dados e anexe os documentos necessários."
      adminColor="bg-orange-500"
      adminBg="bg-orange-500"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/ad9915c4b_WhatsAppImage2026-04-03at1055341.jpg"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Identificação da Cota">
        <FormField label="Grupo" name="grupo" value={data.grupo} onChange={set} placeholder="Ex: 00123" />
        <FormField label="Cota" name="cota" value={data.cota} onChange={set} placeholder="Ex: 001" />
      </FormSection>

      <FormSection title="Informações do Cliente">
        <FormField label="E-mail do Cliente" name="cliente_email" value={data.cliente_email} onChange={set} type="email" />
        <FormField label="Telefone do Cliente" name="cliente_telefone" value={data.cliente_telefone} onChange={set} placeholder="(00) 00000-0000" />
        <FormField label="Estado Civil" name="consorciado_estado_civil" value={data.consorciado_estado_civil} onChange={set} options={estadosCivis} />
        <FormField label="Profissão" name="consorciado_cargo" value={data.consorciado_cargo} onChange={set} />
        <FormField label="Renda Mensal" name="consorciado_valor_renda" value={data.consorciado_valor_renda} onChange={set} placeholder="R$ 0,00" />
        <FileUploadField label="⭐ CNH ou RG do Cliente" name="doc_identificacao_url" value={data.doc_identificacao_url} onChange={set} />
      </FormSection>

      <FormSection title="Dados do Veículo">
        <FormField label="Veículo Novo ou Usado?" name="veiculo_tipo" value={data.veiculo_tipo} onChange={set} options={tiposVeiculo} />
        <FormField label="Marca" name="veiculo_marca" value={data.veiculo_marca} onChange={set} />
        <FormField label="Modelo" name="veiculo_modelo" value={data.veiculo_modelo} onChange={set} />
        <FormField label="Versão" name="veiculo_versao" value={data.veiculo_versao} onChange={set} />
        <FormField label="Ano Fabricação/Modelo" name="veiculo_ano_mod" value={data.veiculo_ano_mod} onChange={set} />
        <FormField label="Cor" name="veiculo_cor" value={data.veiculo_cor} onChange={set} />
        <FormField label="Chassi (se disponível)" name="veiculo_chassi" value={data.veiculo_chassi} onChange={set} required={false} />
        <FormField label="Valor de Venda (R$)" name="veiculo_valor_venda" value={data.veiculo_valor_venda} onChange={set} placeholder="R$ 0,00" />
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
        <FileUploadField label="CNH ou RG do Vendedor" name="doc_vendedor_pf_rg_url" value={data.doc_vendedor_pf_rg_url} onChange={set} />
      </FormSection>

      <FormSection title="Outros Documentos">
        <FileUploadField label="Comprovante de Residência Atualizado" name="doc_consorciado_residencia_url" value={data.doc_consorciado_residencia_url} onChange={set} />
        <FileUploadField label="Comprovante de Renda (quando solicitado)" name="doc_consorciado_renda_url" value={data.doc_consorciado_renda_url} onChange={set} />
      </FormSection>
    </FormWrapper>
  );
}