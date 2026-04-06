import { useState } from "react";
import { base44 } from "@/api/base44Client";
import FormWrapper from "../../components/FormWrapper";
import FormSection from "../../components/FormSection";
import FormField from "../../components/FormField";
import { toast } from "sonner";
import { autoFillByCNPJ, autoFillSocioByCPF, autoFillByCEP } from "../../hooks/useAutoFill";

const pagamentos = ["Boleto", "Débito em Conta"];
const simNao = ["Sim", "Não"];

export default function ItauPJ() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchingSocio, setSearchingSocio] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);

  const set = (name, value) => setData((prev) => ({ ...prev, [name]: value }));
  const handleCnpjBlur = () => autoFillByCNPJ(data.cnpj?.replace(/\D/g, ""), setData, setSearching);
  const handleSocioBlur = () => autoFillSocioByCPF(data.socio_cpf?.replace(/\D/g, ""), setData, setSearchingSocio);
  const handleCepBlur = () => autoFillByCEP(data.cep, setData, setSearchingCep, { logradouro: "logradouro", bairro: "bairro", cidade: "cidade", estado: "estado" });

  const isDebito = data.forma_pagamento === "Débito em Conta";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.ItauFormPJ.create(data);
    setSuccess(true);
    setLoading(false);
    toast.success("Dados enviados com sucesso!");
  };

  return (
    <FormWrapper
      title="Formulário Itaú — Pessoa Jurídica"
      adminBg="bg-orange-500"
      logo="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/ad9915c4b_WhatsAppImage2026-04-03at1055341.jpg"
      subtitle="Preencha todos os campos obrigatórios para prosseguir."
      adminColor="bg-orange-500"
      onSubmit={handleSubmit}
      loading={loading}
      success={success}
    >
      <FormSection title="Dados da Empresa">
        <FormField label="CNPJ" name="cnpj" value={data.cnpj} onChange={set} placeholder="00.000.000/0000-00" onBlur={handleCnpjBlur} loading={searching} />
        <FormField label="Data de Constituição" name="data_constituicao" value={data.data_constituicao} onChange={set} type="date" />
        <FormField label="Ramo de Atividade" name="ramo_atividade" value={data.ramo_atividade} onChange={set} />
        <FormField label="Razão Social" name="razao_social" value={data.razao_social} onChange={set} />
        <FormField label="Faturamento Mensal (últimos 12 meses)" name="faturamento_mensal_12m" value={data.faturamento_mensal_12m} onChange={set} placeholder="R$ 0,00" />
        <FormField label="Valor Capital" name="valor_capital" value={data.valor_capital} onChange={set} placeholder="R$ 0,00" />
        <FormField label="Atividade Principal (CNAE)" name="atividade_principal_cnae" value={data.atividade_principal_cnae} onChange={set} />
        <FormField label="Natureza Jurídica" name="natureza_juridica" value={data.natureza_juridica} onChange={set} />
      </FormSection>

      <FormSection title="Dados do Sócio">
        <FormField label="Nome do Sócio" name="socio_nome" value={data.socio_nome} onChange={set} />
        <FormField label="CPF do Sócio" name="socio_cpf" value={data.socio_cpf} onChange={set} onBlur={handleSocioBlur} loading={searchingSocio} />
        <FormField label="RG do Sócio" name="socio_rg" value={data.socio_rg} onChange={set} />
        <FormField label="Data de Emissão do RG" name="socio_data_emissao_rg" value={data.socio_data_emissao_rg} onChange={set} type="date" />
        <FormField label="Órgão Expedidor" name="socio_orgao_expedidor" value={data.socio_orgao_expedidor} onChange={set} />
        <FormField label="Data de Nascimento do Sócio" name="socio_data_nascimento" value={data.socio_data_nascimento} onChange={set} type="date" />
        <FormField label="Nome do Pai" name="socio_nome_pai" value={data.socio_nome_pai} onChange={set} hint="Se ausente, informar 'Ausente'" />
        <FormField label="Nome da Mãe" name="socio_nome_mae" value={data.socio_nome_mae} onChange={set} />
        <FormField label="Data de Entrada como Sócio" name="socio_data_entrada" value={data.socio_data_entrada} onChange={set} type="date" />
        <FormField label="Participação do Sócio (%)" name="socio_participacao" value={data.socio_participacao} onChange={set} placeholder="Ex: 50%" />
      </FormSection>

      <FormSection title="Endereço">
        <FormField label="CEP" name="cep" value={data.cep} onChange={set} placeholder="00000-000" onBlur={handleCepBlur} loading={searchingCep} />
        <FormField label="Logradouro" name="logradouro" value={data.logradouro} onChange={set} />
        <FormField label="Número" name="numero" value={data.numero} onChange={set} />
        <FormField label="Complemento" name="complemento" value={data.complemento} onChange={set} required={false} />
        <FormField label="Bairro" name="bairro" value={data.bairro} onChange={set} />
        <FormField label="Estado" name="estado" value={data.estado} onChange={set} />
        <FormField label="Cidade" name="cidade" value={data.cidade} onChange={set} />
        <FormField label="Endereço fiscal no exterior?" name="possui_endereco_fiscal_exterior" value={data.possui_endereco_fiscal_exterior} onChange={set} options={simNao} />
      </FormSection>

      <FormSection title="Contato e Pagamento">
        <FormField label="Celular com DDD" name="celular" value={data.celular} onChange={set} placeholder="(00) 00000-0000" />
        <FormField label="E-mail" name="email" value={data.email} onChange={set} type="email" />
        <FormField label="Forma de Pagamento" name="forma_pagamento" value={data.forma_pagamento} onChange={set} options={pagamentos} hint="Débito em conta só funciona se tiver conta no Itaú." />
        {isDebito && (
          <>
            <FormField label="Agência" name="agencia" value={data.agencia} onChange={set} />
            <FormField label="Conta Corrente" name="conta_corrente" value={data.conta_corrente} onChange={set} />
            <FormField label="Dígito da Conta" name="digito_conta" value={data.digito_conta} onChange={set} />
          </>
        )}
      </FormSection>
    </FormWrapper>
  );
}