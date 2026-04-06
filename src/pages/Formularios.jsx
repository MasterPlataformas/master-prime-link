import { Link } from "react-router-dom";
import { Building2, User, ExternalLink, Copy, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { toast } from "sonner";

const forms = [
  {
    admin: "Porto Seguro",
    color: "bg-blue-600",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
    bgLight: "bg-blue-50",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Porto_Seguro_logo.svg/320px-Porto_Seguro_logo.svg.png",
    contacts: [
      { label: "Central", value: "3366-3006" },
      { label: "Elite", value: "0800 727 2747" },
    ],
    links: [
      { label: "Porto Elite", url: "https://prime.altubots.com/chats/portoconsorcio/7c96b76f7322ab5d65b7d15182b53d9a/index.html" },
      { label: "Corretor Online", url: "https://corretor.portoseguro.com.br/corretoronline" },
    ],
    items: [
      { label: "Pessoa Física", path: "/form/porto-pf", icon: User },
      { label: "Pessoa Jurídica", path: "/form/porto-pj", icon: Building2 },
    ],
  },
  {
    admin: "Itaú",
    color: "bg-orange-500",
    textColor: "text-orange-500",
    borderColor: "border-orange-200",
    bgLight: "bg-orange-50",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banco_Ita%C3%BA_logo.svg/320px-Banco_Ita%C3%BA_logo.svg.png",
    contacts: [
      { label: "Central", value: "11 4004-4828" },
      { label: "Central", value: "0800 970 4828" },
      { label: "Corretor", value: "11 4090-1152" },
      { label: "Crédito Imobiliário", value: "(11) 4084-6190" },
    ],
    links: [
      { label: "Crediline", url: "https://credlineconsorcio.itau.com.br/qn-consorcio-web/Login/SignIn?ReturnUrl=%2fqn-consorcio-web%2f" },
      { label: "iParceiros", url: "https://canal360i.cloud.itau.com.br/login/iparceiros/" },
    ],
    items: [
      { label: "Pessoa Física", path: "/form/itau-pf", icon: User },
      { label: "Pessoa Jurídica", path: "/form/itau-pj", icon: Building2 },
    ],
  },
  {
    admin: "Bradesco",
    color: "bg-red-600",
    textColor: "text-red-600",
    borderColor: "border-red-200",
    bgLight: "bg-red-50",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bradesco_logo.svg/320px-Bradesco_logo.svg.png",
    contacts: [
      { label: "Parceiro", value: "4084-6170" },
      { label: "Faturamento Auto", value: "3508-4790" },
      { label: "Faturamento Imóvel", value: "3508-3043" },
      { label: "Consorciado", value: "4004-4436" },
      { label: "Consorciado", value: "0800 722 4436" },
    ],
    links: [
      { label: "Portal Bradesco", url: "https://consorcioparceiro.bradesco.com.br/frmCorCCCnsLogin.aspx?applicationKey=f6ElJpAymULn0OwHhlS+nPOx+cZAz6a7FR2Kf8vN2w72CWen7z/hsGI6R8/9MN+PLGNDTZbQQRqgFQcZbBoWXw==" },
    ],
    items: [
      { label: "Pessoa Física", path: "/form/bradesco-pf", icon: User },
      { label: "Pessoa Jurídica", path: "/form/bradesco-pj", icon: Building2 },
    ],
  },
];

export default function Formularios() {
  const baseUrl = window.location.origin;

  const copyLink = (path) => {
    navigator.clipboard.writeText(`${baseUrl}${path}`);
    toast.success("Link copiado!");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="font-playfair text-3xl font-bold mb-2">Formulários</h1>
        <div className="w-16 h-1 bg-secondary rounded-full mb-4" />
        <p className="text-muted-foreground">
          Copie o link do formulário e envie para o cliente preencher os dados.
        </p>
      </div>

      <div className="grid gap-6">
        {forms.map((group, gi) => (
          <motion.div
            key={group.admin}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.1 }}
            className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Bank Header */}
            <div className={`px-6 py-5 border-b border-border flex items-center gap-5 ${group.bgLight}`}>
              <div className={`w-1 h-12 rounded-full ${group.color} flex-shrink-0`} />
              <img
                src={group.logo}
                alt={group.admin}
                className="h-12 w-auto object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <h2 className={`font-bold text-xl ${group.textColor}`}>{group.admin}</h2>
            </div>

            {/* Contacts & Links */}
            {(group.contacts?.length > 0 || group.links?.length > 0) && (
              <div className="px-6 py-3 bg-muted/40 border-b border-border flex flex-wrap gap-4 items-center">
                {group.contacts?.map((c) => (
                  <div key={c.label} className="flex items-center gap-1.5 text-sm">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-muted-foreground">{c.label}:</span>
                    <a href={`tel:${c.value.replace(/\D/g, "")}`} className={`font-semibold ${group.textColor} hover:underline`}>{c.value}</a>
                  </div>
                ))}
                {group.links?.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 text-sm font-semibold ${group.textColor} hover:underline`}>
                    <Globe className="h-3.5 w-3.5" />
                    {l.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}

            {/* Form Items */}
            <div className="divide-y divide-border">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.path} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${group.bgLight} flex items-center justify-center`}>
                        <Icon className={`h-4 w-4 ${group.textColor}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-xs">
                          {baseUrl}{item.path}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyLink(item.path)}
                        className="gap-2"
                      >
                        <Copy className="h-3 w-3" />
                        Copiar Link
                      </Button>
                      <Link to={item.path}>
                        <Button size="sm" className={`gap-2 ${group.color} text-white hover:opacity-90 border-0`}>
                          <ExternalLink className="h-3 w-3" />
                          Abrir
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}