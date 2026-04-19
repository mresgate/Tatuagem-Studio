import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  getSocialDemoProfile,
  getSavedCredentials,
  normalizeEmail,
  resolveLoginCredentials,
  saveCredentials,
  signInUser,
  type DemoSocialProvider,
} from "@/lib/demo-auth";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const resetRecoveryForm = (nextEmail = "") => {
    setResetEmail(nextEmail);
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const handleForgotPasswordChange = (open: boolean) => {
    setIsForgotPasswordOpen(open);

    if (open) {
      const savedCredentials = getSavedCredentials();
      resetRecoveryForm(email.trim() || savedCredentials.email);
      return;
    }

    resetRecoveryForm();
  };

  const handleLogin = () => {
    // Validação básica
    if (!email || !password) {
      toast({
        title: "Preencha os campos",
        description: "Introduza o email e a senha para entrar.",
        variant: "destructive",
      });
      return;
    }

    // Autenticação simples (hardcoded para demonstração)
    // Em produção, isso deveria chamar uma API
    const matchedCredentials = resolveLoginCredentials(email, password);

    if (matchedCredentials) {
      // Armazenar estado de autenticação
      signInUser(matchedCredentials.email, {
        name: matchedCredentials.name,
        provider: "password",
      });
      setEmail(matchedCredentials.email);

      // Redirecionar para o dashboard
      navigate("/dashboard");
    } else {
      toast({
        title: "Nao foi possivel entrar",
        description:
          "Verifique o email e a senha. Na conta demo pode usar admin@tattoo.com e admin123.",
        variant: "destructive",
      });
    }
  };

  const handlePasswordReset = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const savedCredentials = getSavedCredentials();
    const normalizedResetEmail = normalizeEmail(resetEmail);

    if (!normalizedResetEmail) {
      toast({
        title: "Preencha o email",
        description: "Indique o email da conta para redefinir a senha.",
        variant: "destructive",
      });
      return;
    }

    if (normalizedResetEmail !== normalizeEmail(savedCredentials.email)) {
      toast({
        title: "Email não encontrado",
        description: "Use o email associado à conta de acesso da aplicação.",
        variant: "destructive",
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: "Senha demasiado curta",
        description: "A nova senha deve ter pelo menos 6 caracteres.",
        variant: "destructive",
      });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      toast({
        title: "As senhas não coincidem",
        description: "Confirme a nova senha com o mesmo valor nos dois campos.",
        variant: "destructive",
      });
      return;
    }

    saveCredentials({
      ...savedCredentials,
      password: newPassword,
    });
    setEmail(savedCredentials.email);
    setPassword("");
    handleForgotPasswordChange(false);

    toast({
      title: "Senha atualizada",
      description: "Já pode entrar com a nova senha.",
    });
  };

  const handleSocialLogin = (provider: DemoSocialProvider) => {
    const socialProfile = getSocialDemoProfile(provider);
    const providerLabel = provider === "google" ? "Google" : "Facebook";

    signInUser(socialProfile.email, {
      name: socialProfile.name,
      provider,
    });

    toast({
      title: `SessÃ£o iniciada com ${providerLabel}`,
      description:
        "Este acesso social estÃ¡ ativo em modo demonstraÃ§Ã£o local nesta aplicaÃ§Ã£o.",
    });

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen-safe bg-background flex flex-col lg:flex-row">
      {/* Left side - Image */}
      <div className="relative hidden lg:flex lg:min-h-screen-safe lg:w-1/2">
        <img
          src="/imagem%20login.png"
          alt="Arte de tatuagem"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Login Form */}
      <div className="pb-safe pt-safe flex w-full flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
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
              Bem-vindo(a) de volta
            </h2>
            <p className="text-muted-foreground">
              Acesse sua conta para gerenciar seus agendamentos
            </p>
          </div>

          {/* Login Form */}
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="username email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-border bg-input accent-primary"
                />
                <Label
                  htmlFor="remember"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  Lembrar-me
                </Label>
              </div>
              <Dialog
                open={isForgotPasswordOpen}
                onOpenChange={handleForgotPasswordChange}
              >
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    variant="link"
                    className="text-primary p-0 h-auto"
                  >
                    Esqueceu a senha?
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Recuperar acesso</DialogTitle>
                    <DialogDescription>
                      Defina uma nova senha para voltar a entrar na conta de
                      demonstração.
                    </DialogDescription>
                  </DialogHeader>

                  <form className="space-y-4" onSubmit={handlePasswordReset}>
                    <div className="space-y-2">
                      <Label htmlFor="reset-email">Email da conta</Label>
                      <Input
                        id="reset-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="admin@tattoo.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="new-password">Nova senha</Label>
                      <Input
                        id="new-password"
                        type="password"
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Mínimo de 6 caracteres"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-new-password">
                        Confirmar nova senha
                      </Label>
                      <Input
                        id="confirm-new-password"
                        type="password"
                        autoComplete="new-password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Repita a nova senha"
                      />
                    </div>

                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Cancelar
                        </Button>
                      </DialogClose>
                      <Button type="submit">Atualizar senha</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Entrar
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                ou continue com
              </span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant="outline"
              className="border-border text-foreground hover:bg-muted"
              onClick={() => handleSocialLogin("google")}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="border-border text-foreground hover:bg-muted"
              onClick={() => handleSocialLogin("facebook")}
            >
              <svg
                className="mr-2 h-4 w-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </Button>
          </div>

          {/* Footer Links */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Não tem uma conta?{" "}
              <Link to="/signup" className="text-primary hover:underline">
                Cadastre-se
              </Link>
            </p>
            <Link to="/" className="block text-sm text-primary hover:underline">
              Voltar para a página inicial
            </Link>
          </div>
        </div>

        {/* Credit Link */}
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
