import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { normalizeEmail, saveCredentials, signInUser } from "@/lib/demo-auth";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignup = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const normalizedEmail = normalizeEmail(email);

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      toast({
        title: "Preencha todos os campos",
        description: "Complete o nome, email, senha e confirmação.",
        variant: "destructive",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      toast({
        title: "Email inválido",
        description: "Introduza um email válido para criar a conta.",
        variant: "destructive",
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: "Senha demasiado curta",
        description: "A senha deve ter pelo menos 6 caracteres.",
        variant: "destructive",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast({
        title: "As senhas não coincidem",
        description: "Confirme a senha com o mesmo valor nos dois campos.",
        variant: "destructive",
      });
      return;
    }

    saveCredentials({
      name: trimmedName,
      email: trimmedEmail,
      password,
    });
    signInUser(trimmedEmail, {
      name: trimmedName,
      provider: "password",
    });

    toast({
      title: "Conta criada",
      description: "O registo local ficou ativo neste navegador.",
    });

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen-safe bg-background flex flex-col lg:flex-row">
      <div className="relative hidden lg:flex lg:min-h-screen-safe lg:w-1/2">
        <img
          src="/imagem%20login.png"
          alt="Arte de tatuagem"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="pb-safe pt-safe flex w-full flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="text-center mb-6 flex flex-col items-center">
              <span
                className="block text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                style={{
                  fontFamily: "Lobster, cursive",
                  background:
                    "linear-gradient(90deg, #a86c3d 0%, #c79256 40%, #c0532d 70%, #1e3a48 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "2px 2px 2px rgba(0,0,0,0.5)",
                  textAlign: "center",
                }}
              >
                TATTOO ARTIST
              </span>
              <span
                className="block text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-0"
                style={{
                  fontFamily: "Lobster, cursive",
                  background:
                    "linear-gradient(90deg, #a86c3d 0%, #c79256 40%, #c0532d 70%, #1e3a48 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "2px 2px 2px rgba(0,0,0,0.5)",
                  textAlign: "center",
                }}
              >
                AGENDOR
              </span>
            </div>

            <h2 className="text-2xl font-semibold text-foreground">
              Criar conta
            </h2>
            <p className="text-muted-foreground">
              Registe o seu acesso local para gerir clientes e agendamentos.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSignup} noValidate>
            <div className="space-y-2">
              <Label htmlFor="signup-name" className="text-foreground">
                Nome
              </Label>
              <Input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="O seu nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-email" className="text-foreground">
                Email
              </Label>
              <Input
                id="signup-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-password" className="text-foreground">
                Senha
              </Label>
              <Input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                placeholder="Mínimo de 6 caracteres"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="signup-confirm-password"
                className="text-foreground"
              >
                Confirmar senha
              </Label>
              <Input
                id="signup-confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="Repita a senha"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Criar conta
            </Button>
          </form>

          <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
            O registo desta versão funciona localmente neste navegador. Pode
            alterar o acesso depois em "Esqueceu a senha?" no ecrã de login.
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link to="/login" className="text-primary hover:underline">
                Entrar
              </Link>
            </p>
            <Link to="/" className="block text-sm text-primary hover:underline">
              Voltar para a página inicial
            </Link>
          </div>
        </div>

        <div className="w-full text-center mt-6 pb-4">
          <a
            href="https://precodexsolutions.pt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium tracking-[0.2em] uppercase transition-all hover:opacity-80 opacity-60"
          >
            <span className="text-muted-foreground">Desenvolvido por </span>
            <span className="precodex-gradient font-bold">Precodex</span>
          </a>
        </div>
      </div>
    </div>
  );
}
