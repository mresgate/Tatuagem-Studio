import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    console.log("CookieBanner - consent:", consent);
    if (!consent) {
      console.log("CookieBanner - showing banner");
      setIsVisible(true);
    } else {
      console.log("CookieBanner - consent already given, not showing");
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="fixed z-[100] left-4 right-4 md:left-auto md:max-w-md"
          style={{ bottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <div className="bg-secondary/40 backdrop-blur-xl border border-yellow-900/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            {/* Subtle background glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/15 transition-colors duration-500" />
            
            <div className="flex items-start gap-4">
              <div className="bg-yellow-600/20 p-3 rounded-xl border border-yellow-600/30">
                <Cookie className="h-6 w-6 text-yellow-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-yellow-100 text-lg">Cookies e Privacidade</h3>
                  <button 
                    onClick={() => setIsVisible(false)}
                    className="text-muted-foreground hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Utilizamos cookies para personalizar a sua experiência no nosso estúdio. Ao navegar, concorda com os nossos{" "}
                  <Link 
                    to="/legal" 
                    className="text-yellow-500 hover:underline inline-flex items-center gap-1 font-medium"
                    onClick={() => setIsVisible(false)}
                  >
                    termos legais <ExternalLink className="h-3 w-3" />
                  </Link>.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  <Button 
                    onClick={handleAccept} 
                    className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg px-6 flex-1"
                  >
                    Aceitar Tudo
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleDecline} 
                    className="bg-transparent border-yellow-900/50 hover:bg-yellow-900/20 text-yellow-100 rounded-lg px-6"
                  >
                    Recusar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
