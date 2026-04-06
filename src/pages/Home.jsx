import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, TrendingUp, Users, Award, Car, Home as HomeIcon, Heart, ChevronLeft, ChevronRight, MapPin, CheckCircle2, Star } from "lucide-react";

const slides = [
  {
    img: "https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/54792451c_WhatsAppImage2026-04-03at1027361.jpg",
    title: "Confiança",
    subtitle: "que conecta você aos seus objetivos",
  },
  {
    img: "https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/a5fa89ab8_WhatsAppImage2026-04-03at102736.jpg",
    title: "Comece com estratégia.",
    subtitle: "Avance com a Master Prime.",
  },
  {
    img: "https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/5c32b5665_WhatsAppImage2026-04-03at1027351.jpg",
    title: "Invista com inteligência.",
    subtitle: "Cresça com a Master Prime.",
  },
  {
    img: "https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/1c1e71ae4_WhatsAppImage2026-04-03at102735.jpg",
    title: "Quem tem consórcio",
    subtitle: "dorme tranquilo. 😴",
  },
];

const testimonials = [
  { name: "Arnaldo Costa", text: "Fiz um consórcio de carro, ofertei o lance e fui contemplado no primeiro mês. Profissionais competentes, com um trabalho 100% consultivo que superou minhas expectativas." },
  { name: "Danilo Gobbo", text: "Fui contemplado no consórcio automotivo e a Master apresentou as melhores propostas, respeitou meu tempo para analisar e me programar. Fiquei muito satisfeito com o profissionalismo." },
  { name: "Paulo González", text: "Não foi sorte, foi planejamento! Fiquei satisfeito com a rapidez e a confiabilidade em todo o processo." },
  { name: "Gabriel Cestari", text: "Sempre fui muito bem atendido. Já tenho vários seguros com a corretora e recomendo pelo ótimo atendimento." },
  { name: "Túlio Zozolotto", text: "O atendimento foi excelente. Tinha urgência na renovação e resolveram tudo em menos de 24 horas." },
];

const services = [
  {
    icon: Car,
    title: "Seguros",
    color: "bg-blue-100 text-blue-700",
    items: ["Seguro de automóvel", "Seguro de vida", "Seguro empresarial", "Assistência 24h"],
  },
  {
    icon: HomeIcon,
    title: "Consórcios",
    color: "bg-yellow-100 text-yellow-700",
    items: ["Consórcio de imóveis", "Consórcio de veículos"],
  },
  {
    icon: Heart,
    title: "Planos de Saúde",
    color: "bg-green-100 text-green-700",
    items: ["Individual", "Familiar", "Empresarial"],
  },
];

const values = ["Transparência", "Comprometimento", "Ética profissional", "Atendimento humanizado", "Foco no cliente"];

const differentials = [
  "Atendimento consultivo e personalizado",
  "Parcerias com grandes instituições do mercado",
  "Agilidade na contratação e suporte",
  "Soluções sob medida para cada cliente",
  "Foco em relacionamento e confiança",
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="min-h-screen bg-background">

      {/* HERO + CARROSSEL — bloco unificado azul escuro */}
      <section style={{ background: "linear-gradient(180deg, #1a3352 0%, #1e3a5f 50%, #0f1e30 100%)" }}>

        {/* Logo e frase */}
        <div className="relative text-white pt-12 pb-8 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <img
                src="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/021ce9210_Vertical-1.png"
                alt="Master Prime"
                className="h-36 w-auto mx-auto mb-6"
              />
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed italic">
                "Mais do que vender soluções, a Master Prime entrega{" "}
                <span className="text-yellow-400 font-semibold not-italic">segurança, planejamento</span> e{" "}
                <span className="text-yellow-400 font-semibold not-italic">tranquilidade</span> para o seu futuro."
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-white/50 text-sm">
                <MapPin className="h-4 w-4" />
                São Caetano do Sul – SP · Desde 2017
              </div>
            </motion.div>
          </div>
        </div>

        {/* Carrossel */}
        <div className="relative w-full overflow-hidden" style={{ height: 520 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-full"
            >
              <img
                src={slides[current].img}
                alt={slides[current].title}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 transition">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 transition">
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-yellow-400 w-6" : "bg-white/50"}`} />
            ))}
          </div>
        </div>

      </section>

      {/* QUEM SOMOS */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-playfair text-3xl font-bold mb-2">Quem Somos</h2>
          <div className="w-16 h-1 bg-yellow-400 rounded-full mb-6" />
          <p className="text-muted-foreground leading-relaxed text-lg max-w-3xl">
            A <strong className="text-foreground">Master Prime Corretora</strong> é uma empresa especializada em soluções financeiras,
            com atuação no mercado de seguros, consórcios e proteção patrimonial. Fundada em <strong className="text-foreground">2017</strong>,
            está localizada em <strong className="text-foreground">São Caetano do Sul (SP)</strong> e atua como intermediadora entre
            clientes e as melhores instituições do mercado. Com uma equipe qualificada e em constante atualização,
            tem como foco oferecer atendimento personalizado, segurança e planejamento financeiro inteligente para
            pessoas físicas e empresas.
          </p>
        </motion.div>
      </section>

      {/* MISSÃO, VISÃO, VALORES */}
      <section className="py-12 px-6" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2d4a7a 100%)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "🎯", title: "Missão", text: "Proporcionar tranquilidade e segurança aos clientes, oferecendo soluções financeiras completas e adequadas a cada perfil." },
            { icon: "👁️", title: "Visão", text: "Ser referência no mercado de corretagem, destacando-se pela excelência no atendimento e pelos resultados entregues." },
            { icon: "💎", title: "Valores", isValues: true },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
              {item.isValues ? (
                <ul className="space-y-1">
                  {values.map((v) => (
                    <li key={v} className="text-white/80 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                      {v}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-white/80 text-sm leading-relaxed">{item.text}</p>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h2 className="font-playfair text-3xl font-bold mb-2">Principais Serviços</h2>
          <div className="w-16 h-1 bg-yellow-400 rounded-full" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${svc.color} flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-3">{svc.title}</h3>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="bg-muted/50 py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
            <h2 className="font-playfair text-3xl font-bold mb-2">Nossos Diferenciais</h2>
            <div className="w-16 h-1 bg-yellow-400 rounded-full" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {differentials.map((d, i) => (
              <motion.div
                key={d}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 bg-card rounded-xl p-4 border border-border"
              >
                <Star className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium">{d}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
            <h2 className="font-playfair text-3xl font-bold mb-2">O que dizem nossos clientes</h2>
            <div className="w-16 h-1 bg-yellow-400 rounded-full mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col gap-4"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: "linear-gradient(135deg, #1e3a5f, #2d4a7a)" }}>
                    {t.name.charAt(0)}
                  </div>
                  <span className="font-semibold text-sm">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FRASE FINAL */}
      <section className="py-16 px-6" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2d4a7a 100%)" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-2xl md:text-3xl text-white font-playfair italic leading-relaxed">
            "Mais do que oferecer soluções, a Master Prime transforma{" "}
            <span className="text-yellow-400">planejamento em segurança</span> e{" "}
            <span className="text-yellow-400">objetivos em conquistas reais.</span>"
          </p>
          <div className="mt-8 flex items-center justify-center gap-2 text-white/50 text-sm">
            <MapPin className="h-4 w-4" />
            São Caetano do Sul – SP · Fundada em 2017
          </div>
        </motion.div>
      </section>

    </div>
  );
}