import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const currentWeek = [
  { date: 15, appointments: 3 },
  { date: 16, appointments: 2 },
  { date: 17, appointments: 4 },
  { date: 18, appointments: 1 },
  { date: 19, appointments: 5 },
  { date: 20, appointments: 2 },
  { date: 21, appointments: 0 },
];

const nextSessions = [
  {
    id: 1,
    name: "Ana Silva",
    time: "Hoje, 10:00 - 12:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
  {
    id: 2,
    name: "Pedro Costa",
    time: "Hoje, 14:30 - 16:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
  {
    id: 3,
    name: "Mariana Lopez",
    time: "Amanhã, 9:00 - 11:30",
    avatar: "/placeholder.svg",
    status: "pending",
  },
  {
    id: 4,
    name: "João Mendez",
    time: "18 mai, 10:00 - 12:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
];

const stockItems = [
  { name: "Tinta Preta", level: 85, color: "bg-green-500" },
  { name: "Tinta Vermelha", level: 75, color: "bg-yellow-500" },
  { name: "Agulhas 3L", level: 45, color: "bg-orange-500" },
  { name: "Agulhas 5.5", level: 15, color: "bg-red-500" },
];

const recentClients = [
  {
    name: "Ana Silva",
    email: "ana.silva@gmail.com",
    lastSession: "15/05/2023",
    nextSession: "16/05/2023",
    status: "Ativo",
  },
  {
    name: "Pedro Costa",
    email: "pedro.costa@gmail.com",
    lastSession: "20/04/2023",
    nextSession: "16/05/2023",
    status: "Ativo",
  },
  {
    name: "Mariana Lopez",
    email: "mariana.lopez@gmail.com",
    lastSession: "18/04/2023",
    nextSession: "17/05/2023",
    status: "Pendente",
  },
  {
    name: "João Mendez",
    email: "joao.mendez@gmail.com",
    lastSession: "22/04/2023",
    nextSession: "18/05/2023",
    status: "Ativo",
  },
];

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">
          Painel de Controle
        </h1>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            Recursos Extras
          </Button>
          <Button size="sm">Agendar Sessão</Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section - Calendar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Agenda</h2>
              <p className="text-sm text-muted-foreground">
                15 - 21 Maio, 2023
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Dia
              </Button>
              <Button size="sm">Semana</Button>
              <Button variant="outline" size="sm">
                Mês
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="grid grid-cols-7 gap-4">
                {weekDays.map((day, index) => (
                  <div key={day} className="text-center">
                    <div className="text-sm font-medium text-muted-foreground mb-2">
                      {day}
                    </div>
                    <div className="space-y-2">
                      <div className="text-lg font-semibold text-foreground">
                        {currentWeek[index].date}
                      </div>
                      {currentWeek[index].appointments > 0 && (
                        <div className="space-y-1">
                          {Array.from({
                            length: currentWeek[index].appointments,
                          }).map((_, i) => (
                            <div
                              key={i}
                              className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded"
                            >
                              {9 + i * 2}:00
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Sessions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Próximas Sessões
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {nextSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={session.avatar} alt={session.name} />
                      <AvatarFallback>
                        {session.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">
                        {session.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {session.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        session.status === "confirmed" ? "default" : "secondary"
                      }
                      className="bg-primary text-primary-foreground"
                    >
                      R$ 250
                    </Badge>
                    <Button size="sm" variant="ghost">
                      •••
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Clients */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-foreground">
                Clientes Recentes
              </CardTitle>
              <Button variant="outline" size="sm">
                Ver Todos
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentClients.map((client, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {client.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-foreground">{client.name}</span>
                    </div>
                    <span className="text-muted-foreground">
                      {client.email}
                    </span>
                    <span className="text-muted-foreground">
                      {client.lastSession}
                    </span>
                    <span className="text-muted-foreground">
                      {client.nextSession}
                    </span>
                    <Badge
                      variant={
                        client.status === "Ativo" ? "default" : "secondary"
                      }
                    >
                      {client.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Notes */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Notas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">
                  Moção para cliente Rosa
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Procurar referências de peônias e crisântemos para tatuagem
                  Orientalizada estilo...
                </p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">
                  Técnica de sombreamento
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Testar nova técnica de sombreamento para tatuagens
                  femininas...
                </p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">Descrição</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Começar sessões para conversão da tatuagem masculina da Isa...
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Stock */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-foreground">Estoque</CardTitle>
              <Button variant="outline" size="sm">
                Gerenciar Estoque
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {stockItems.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-foreground">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.level}%
                    </span>
                  </div>
                  <Progress value={item.level} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Pagamento</CardTitle>
              <p className="text-sm text-muted-foreground">Maio 2023</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">R$ 4.850</p>
                  <p className="text-xs text-muted-foreground">Recebido</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">R$ 1.200</p>
                  <p className="text-xs text-muted-foreground">Pendente</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">R$ 6.050</p>
                  <p className="text-xs text-muted-foreground">Total</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Ana Silva</span>
                  <span className="text-primary">R$ 250</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Pedro Costa</span>
                  <span className="text-primary">R$ 180</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Mariana Lopez</span>
                  <span className="text-primary">R$ 375</span>
                </div>
              </div>
              <Button className="w-full">Ver Todos</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
