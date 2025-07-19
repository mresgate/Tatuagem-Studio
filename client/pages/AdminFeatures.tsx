import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  Plus,
  Settings,
  Users,
  Shield,
  Database,
  BarChart3,
  Bell,
  Lock,
  Eye,
  Edit,
  Trash,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

const systemStats = {
  totalUsers: 1247,
  activeArtists: 12,
  monthlyRevenue: "R$ 89.450",
  systemUptime: "99.9%",
  totalSessions: 3421,
  pendingApprovals: 8,
};

const recentActivity = [
  {
    id: 1,
    action: "Novo usuário registrado",
    user: "Ana Costa",
    timestamp: "2 min atrás",
    type: "user",
  },
  {
    id: 2,
    action: "Sessão concluída",
    user: "Carlos Silva",
    timestamp: "15 min atrás",
    type: "session",
  },
  {
    id: 3,
    action: "Backup automático realizado",
    user: "Sistema",
    timestamp: "1 hora atrás",
    type: "system",
  },
  {
    id: 4,
    action: "Novo artista solicitou aprovação",
    user: "Marina Santos",
    timestamp: "2 horas atrás",
    type: "approval",
  },
];

const users = [
  {
    id: 1,
    name: "Carlos Silva",
    email: "carlos@email.com",
    role: "Artista",
    status: "Ativo",
    lastLogin: "Hoje",
    avatar: "/placeholder.svg",
  },
  {
    id: 2,
    name: "Ana Paula",
    email: "ana@email.com",
    role: "Artista",
    status: "Ativo",
    lastLogin: "Ontem",
    avatar: "/placeholder.svg",
  },
  {
    id: 3,
    name: "João Silva",
    email: "joao@email.com",
    role: "Cliente",
    status: "Ativo",
    lastLogin: "Hoje",
    avatar: "/placeholder.svg",
  },
  {
    id: 4,
    name: "Maria Santos",
    email: "maria@email.com",
    role: "Cliente",
    status: "Inativo",
    lastLogin: "7 dias atrás",
    avatar: "/placeholder.svg",
  },
];

const systemSettings = [
  {
    category: "Segurança",
    settings: [
      { name: "Autenticação 2FA", enabled: true },
      { name: "Login único (SSO)", enabled: false },
      { name: "Bloqueio por tentativas", enabled: true },
    ],
  },
  {
    category: "Notificações",
    settings: [
      { name: "Emails automáticos", enabled: true },
      { name: "Notificações push", enabled: true },
      { name: "Relatórios semanais", enabled: true },
    ],
  },
  {
    category: "Backup",
    settings: [
      { name: "Backup automático diário", enabled: true },
      { name: "Backup em nuvem", enabled: true },
      { name: "Retenção de 30 dias", enabled: true },
    ],
  },
];

export default function AdminFeatures() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Painel Administrativo
          </h1>
          <p className="text-muted-foreground">
            Gerencie usuários, configurações e monitore o sistema
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar Dados
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Admin
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.totalUsers}
            </div>
            <p className="text-sm text-muted-foreground">Total de Usuários</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.activeArtists}
            </div>
            <p className="text-sm text-muted-foreground">Artistas Ativos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.monthlyRevenue}
            </div>
            <p className="text-sm text-muted-foreground">Receita Mensal</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Database className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.systemUptime}
            </div>
            <p className="text-sm text-muted-foreground">Uptime do Sistema</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <RefreshCw className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.totalSessions}
            </div>
            <p className="text-sm text-muted-foreground">Total de Sessões</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {systemStats.pendingApprovals}
            </div>
            <p className="text-sm text-muted-foreground">
              Aprovações Pendentes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-muted">
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="activity">Atividade</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
          <TabsTrigger value="security">Segurança</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar usuários..."
                  className="pl-10 w-80 bg-input border-border"
                />
              </div>
              <Button variant="outline" size="sm">
                Filtros
              </Button>
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo Usuário
            </Button>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Gerenciamento de Usuários
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {user.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge
                        variant={
                          user.role === "Artista" ? "default" : "secondary"
                        }
                      >
                        {user.role}
                      </Badge>
                      <Badge
                        variant={
                          user.status === "Ativo" ? "default" : "secondary"
                        }
                      >
                        {user.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {user.lastLogin}
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-4 p-3 bg-muted/50 rounded-lg"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-foreground">
                          {activity.action}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {activity.user} • {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Alertas do Sistema
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-foreground">
                      8 aprovações pendentes
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Novos artistas aguardando aprovação
                  </p>
                </div>
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Database className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium text-foreground">
                      Backup programado
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Próximo backup: Hoje às 02:00
                  </p>
                </div>
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium text-foreground">
                      Sistema seguro
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Nenhuma ameaça detectada
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {systemSettings.map((category) => (
              <Card key={category.category} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.settings.map((setting) => (
                    <div
                      key={setting.name}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <span className="text-sm text-foreground">
                        {setting.name}
                      </span>
                      <Button
                        size="sm"
                        variant={setting.enabled ? "default" : "outline"}
                      >
                        {setting.enabled ? "Ativado" : "Desativado"}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Configurações de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Política de Senhas</Label>
                  <div className="p-3 bg-muted/50 rounded-lg text-sm">
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Mínimo 8 caracteres</li>
                      <li>• Deve conter maiúsculas e minúsculas</li>
                      <li>• Deve conter números</li>
                      <li>• Deve conter caracteres especiais</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Tentativas de Login</Label>
                  <Input defaultValue="5" className="bg-input border-border" />
                  <p className="text-xs text-muted-foreground">
                    Número máximo de tentativas antes do bloqueio
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Tempo de Sessão (minutos)</Label>
                  <Input
                    defaultValue="120"
                    className="bg-input border-border"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Logs de Acesso
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">Login bem-sucedido</span>
                    <span className="text-muted-foreground">
                      admin@studio.com
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">Tentativa falhada</span>
                    <span className="text-muted-foreground">
                      usuario@email.com
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">Login bem-sucedido</span>
                    <span className="text-muted-foreground">
                      carlos@studio.com
                    </span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Ver Logs Completos
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Relatório de Usuários
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Estatísticas detalhadas sobre usuários registrados, atividade
                  e engajamento.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Relatório Financeiro
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Resumo de receitas, comissões e performance financeira do
                  estúdio.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Relatório de Sistema
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Performance do sistema, uptime, erros e métricas técnicas.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar Relatório
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
