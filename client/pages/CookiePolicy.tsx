import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Info, Settings, ShieldCheck } from "lucide-react";

const CookiePolicy = () => {
  const sections = [
    {
      title: "O que são Cookies?",
      content: "Cookies são pequenos ficheiros de texto que os websites colocam no seu computador ou dispositivo móvel quando os visita. Estes ficheiros ajudam-nos a proporcionar-lhe uma melhor experiência de navegação, lembrando as suas preferências e hábitos de utilização.",
      icon: <Info className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Como utilizamos os Cookies?",
      content: "No Tatuagem Studio Lisbon, utilizamos cookies para garantir que o site funciona corretamente, para analisar o tráfego e para personalizar o conteúdo apresentado. Nunca vendemos os seus dados a terceiros.",
      icon: <Settings className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Tipos de Cookies que utilizamos",
      subsections: [
        { name: "Essenciais", desc: "Necessários para o carregamento do site e funcionalidades básicas como o login e agendamentos." },
        { name: "Analíticos", desc: "Ajudam-nos a perceber como os visitantes interagem com o site, permitindo-nos melhorar a performance." },
        { name: "Funcionais", desc: "Guardam as suas preferências de idioma e personalização visual." }
      ],
      icon: <ShieldCheck className="h-6 w-6 text-yellow-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-background p-8 pt-12">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-4">
          <Link to="/legal">
            <Button variant="ghost" className="mb-4 text-muted-foreground hover:text-yellow-500 pl-0">
              <ChevronLeft className="mr-2 h-4 w-4" /> Voltar ao Centro Legal
            </Button>
          </Link>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold titulo-gradient"
          >
            Política de Cookies
          </motion.h1>
          <p className="text-muted-foreground">Última atualização: Abril de 2026</p>
        </header>

        <div className="space-y-12">
          {sections.map((section, idx) => (
            <motion.section 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-12 border-l-2 border-yellow-900/30"
            >
              <div className="absolute left-[-13px] top-0 bg-background p-1 border-2 border-yellow-900/30 rounded-full">
                {section.icon}
              </div>
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">{section.title}</h2>
              {section.content && <p className="text-muted-foreground leading-relaxed">{section.content}</p>}
              {section.subsections && (
                <div className="grid gap-4 mt-6">
                  {section.subsections.map(sub => (
                    <div key={sub.name} className="bg-secondary/30 p-4 rounded-lg border border-sidebar-border">
                      <h3 className="text-yellow-500 font-medium mb-1">{sub.name}</h3>
                      <p className="text-sm text-muted-foreground">{sub.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>

        <footer className="pt-12 border-t border-sidebar-border text-center">
          <p className="text-sm text-muted-foreground">
            Poderá alterar as suas preferências de cookies a qualquer momento limpando os dados do navegador ou utilizando as opções no banner de privacidade.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CookiePolicy;
