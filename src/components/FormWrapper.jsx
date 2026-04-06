import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function FormWrapper({ title, subtitle, adminColor, adminBg, logo, children, onSubmit, loading, success }) {
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card rounded-2xl border border-border p-10 text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="font-playfair text-2xl font-bold mb-3">Dados Enviados!</h2>
          <p className="text-muted-foreground">
            Obrigado! Seus dados foram enviados com sucesso. Nossa equipe entrará em contato em breve.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-8">
          <img src="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/c33582fce_Vertical-1jpg.jpg" alt="Master Prime" className="h-28 w-auto rounded-xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          <div className={`h-1.5 ${adminColor}`} />
          {logo && (
            <div className={`px-6 py-5 flex items-center justify-center border-b border-border ${adminBg || ''}`}>
              <img src={logo} alt={title} className="h-16 w-auto object-contain max-w-xs" />
            </div>
          )}
          <div className="p-6 border-b border-border">
            <h2 className="font-semibold text-xl">{title}</h2>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>

          <form onSubmit={onSubmit} className="p-6 space-y-8">
            {children}

            <Button type="submit" disabled={loading} className="w-full h-12 text-base bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar Dados"
              )}
            </Button>
          </form>
        </motion.div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Todos os campos marcados são obrigatórios. Seus dados estão protegidos.
        </p>
      </div>
    </div>
  );
}