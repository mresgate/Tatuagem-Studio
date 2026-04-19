import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Scale, Clock, UserCheck, AlertCircle } from "lucide-react";

const TermsOfUse = () => {
  const terms = [
    {
      title: "1. Aceitação dos Termos",
      content: "Ao aceder ao site do Tatuagem Studio Lisbon, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis. Se não concordar com algum destes termos, está proibido de usar ou aceder a este site.",
      icon: <Scale className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "2. Agendamentos e Depósitos",
      content: "Os agendamentos realizados através da nossa plataforma digital carecem de confirmação por parte do estúdio. Reservamo-nos o direito de solicitar um depósito para garantir a sua marcação, o qual poderá não ser reembolsável em caso de falta de comparência.",
      icon: <Clock className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "3. Conduta e Responsabilidade",
      content: "O utilizador compromete-se a fornecer informações verdadeiras e atualizadas. O estúdio não se responsabiliza por reações alérgicas ou complicações resultantes da omissão de informações médicas relevantes durante o processo de agendamento ou consulta.",
      icon: <UserCheck className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "4. Propriedade Intelectual",
      content: "Todos os desenhos, fotos de tatuagens e conteúdos editoriais presentes neste site pertencem ao Tatuagem Studio Lisbon e aos seus respetivos artistas. A reprodução sem autorização é estritamente proibida.",
      icon: <AlertCircle className="h-6 w-6 text-yellow-500" />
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
            Termos de Utilização
          </motion.h1>
          <p className="text-muted-foreground">Última atualização: Abril de 2026</p>
        </header>

        <div className="space-y-10">
          {terms.map((term, idx) => (
            <motion.section 
              key={term.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary/20 p-6 rounded-xl border border-sidebar-border"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-background p-2 rounded-lg border border-yellow-900/30">
                  {term.icon}
                </div>
                <h2 className="text-xl font-semibold text-yellow-100">{term.title}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-14">
                {term.content}
              </p>
            </motion.section>
          ))}
        </div>

        <footer className="pt-12 text-center text-sm text-muted-foreground">
          <p>Tatuagem Studio Lisbon © 2026 - Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default TermsOfUse;
