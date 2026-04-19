import { Shield, Cookie, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const LegalCenter = () => {
  const legalLinks = [
    {
      title: "Política de Cookies",
      description: "Saiba como utilizamos cookies para melhorar a sua experiência no nosso estúdio digital.",
      icon: <Cookie className="h-8 w-8 text-yellow-500" />,
      path: "/cookie-policy",
    },
    {
      title: "Termos de Utilização",
      description: "As regras e condições para navegar no nosso site e utilizar os nossos serviços de agendamento.",
      icon: <FileText className="h-8 w-8 text-yellow-500" />,
      path: "/terms-of-use",
    },
    {
      title: "Privacidade e Segurança",
      description: "Como protegemos os seus dados e garantimos a segurança da sua informação pessoal.",
      icon: <Shield className="h-8 w-8 text-yellow-500" />,
      path: "/privacy-policy",
    },
  ];

  return (
    <div className="min-h-screen bg-background p-8 pt-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold titulo-gradient mb-4"
          >
            Centro Legal
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Transparência e confiança são pilares do nosso estúdio. Aqui encontrará toda a informação sobre como operamos.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {legalLinks.map((link, index) => (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Link to={link.path}>
                <Card className="h-full bg-secondary/50 border-sidebar-border hover:bg-secondary/80 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    {link.icon}
                  </div>
                  <CardHeader>
                    <div className="mb-2">{link.icon}</div>
                    <CardTitle className="text-2xl text-yellow-100 group-hover:text-yellow-500 transition-colors">
                      {link.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground pt-2">
                      {link.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center text-sm font-medium text-yellow-600/70 group-hover:text-yellow-500 mt-auto">
                    Explorar detalhes <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-sidebar border border-sidebar-border rounded-xl p-6 text-center"
        >
          <p className="text-sm text-muted-foreground italic">
            Dúvidas sobre os nossos termos? Entre em contacto direto connosco através do <span className="text-yellow-600 font-medium">apoio ao cliente</span>.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LegalCenter;
