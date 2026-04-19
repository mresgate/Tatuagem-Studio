import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ShieldCheck, Lock, Eye, Database } from "lucide-react";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "Compromisso de Privacidade",
      content: "No Tatuagem Studio Lisbon, levamos a sua privacidade muito a sério. Esta política descreve como recolhemos, utilizamos e protegemos as suas informações pessoais.",
      icon: <ShieldCheck className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Dados que Recolhemos",
      subsections: [
        { name: "Dados Pessoais", desc: "Nome, email, número de telefone e informações de contacto fornecidas aquando do agendamento." },
        { name: "Dados de Agendamento", desc: "Datas, horários, tipo de tatuagem e detalhes da sessão agendada." },
        { name: "Dados de Pagamento", desc: "Informações necessárias para processar pagamentos (processadas de forma segura)." }
      ],
      icon: <Database className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Como Protegemos os seus Dados",
      content: "Implementamos medidas de segurança robustas, incluindo encriptação SSL, firewalls e acesso restrito aos dados. Nunca partilhamos os seus dados com terceiros sem o seu consentimento explícito.",
      icon: <Lock className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Os Seus Direitos",
      subsections: [
        { name: "Acesso", desc: "Pode solicitar uma cópia de todos os dados que temos sobre si." },
        { name: "Correção", desc: "Pode solicitar a correção de dados incorretos ou incompletos." },
        { name: "Eliminação", desc: "Pode solicitar a eliminação dos seus dados pessoais, sujeito a obrigações legais." },
        { name: "Portabilidade", desc: "Pode solicitar a transferência dos seus dados para outro serviço." }
      ],
      icon: <Eye className="h-6 w-6 text-yellow-500" />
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
            Política de Privacidade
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
            Para exercer os seus direitos ou para qualquer dúvida sobre privacidade, contacte-nos através do nosso formulário de contacto.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
