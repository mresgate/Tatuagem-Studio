import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Calendar,
  Clock,
  Star,
  FileText,
  CreditCard,
  Settings,
  Phone,
  Mail,
  MapPin,
  Edit,
  Image as ImageIcon,
} from "lucide-react";

const clientData = {
  name: "João Silva",
  email: "joao.silva@email.com",
  phone: "(11) 99999-9999",
  member_since: "Janeiro 2023",
  total_sessions: 8,
  total_spent: "R$ 3.450",
  avatar: "/placeholder.svg",
};

const appointments = [
  {
    id: 1,
    date: "20/05/2023",
    time: "14:00",
    artist: "Carlos Silva",
    service: "Retoque - Tatuagem do Braço",
    status: "Agendado",
    price: "R$ 200",
  },
  {
    id: 2,
    date: "15/05/2023",
    time: "16:00",
    artist: "Ana Paula",
    service: "Nova Tatuagem - Minimalista",
    status: "Concluído",
    price: "R$ 450",
  },
  {
    id: 3,
    date: "28/04/2023",
    time: "10:00",
    artist: "Carlos Silva",
    service: "Tatuagem Realista - Braço",
    status: "Concluído",
    price: "R$ 850",
  },
];

const tattooHistory = [
  {
    id: 1,
    title: "Retrato Realista",
    artist: "Carlos Silva",
    date: "28/04/2023",
    body_part: "Braço Direito",
    sessions: 3,
    healing_progress: 100,
    image: "/placeholder.svg",
    notes: "Cicatrização perfeita, cliente satisfeito com resultado.",
  },
  {
    id: 2,
    title: "Símbolo Minimalista",
    artist: "Ana Paula",
    date: "15/03/2023",
    body_part: "Pulso Esquerdo",
    sessions: 1,
    healing_progress: 100,
    image: "/placeholder.svg",
    notes: "Primeira tatuagem do cliente, adaptação excelente.",
  },
];

const upcomingCare = [
  {
    task: "Aplicar pomada cicatrizante",
    frequency: "2x ao dia",
    next_application: "Hoje, 18:00",
  },
  {
    task: "Limpeza com sabão neutro",
    frequency: "1x ao dia",
    next_application: "Amanhã, 08:00",
  },
];

export default function ClientArea() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={clientData.avatar} alt={clientData.name} />
            <AvatarFallback className="text-lg">
              {clientData.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {clientData.name}
            </h1>
            <p className="text-muted-foreground">
              Cliente desde {clientData.member_since}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Editar Perfil
          </Button>
          <Button size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Nova Sessão
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {clientData.total_sessions}
            </div>
            <p className="text-sm text-muted-foreground">Sessões Realizadas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {clientData.total_spent}
            </div>
            <p className="text-sm text-muted-foreground">Total Investido</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">4.9</div>
            <p className="text-sm text-muted-foreground">Avaliação Média</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="appointments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="appointments">Agendamentos</TabsTrigger>
          <TabsTrigger value="tattoos">Minhas Tatuagens</TabsTrigger>
          <TabsTrigger value="care">Cuidados</TabsTrigger>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
        </TabsList>

        {/* Appointments Tab */}
        <TabsContent value="appointments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">
                    Histórico de Agendamentos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className="text-sm font-medium text-foreground">
                              {appointment.date.split("/")[0]}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {appointment.date.split("/")[1]}/
                              {appointment.date.split("/")[2]}
                            </div>
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">
                              {appointment.service}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {appointment.artist} • {appointment.time}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={
                              appointment.status === "Agendado"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {appointment.status}
                          </Badge>
                          <p className="text-sm font-medium text-primary mt-1">
                            {appointment.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">
                    Próxima Sessão
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">20</div>
                    <div className="text-sm text-muted-foreground">Maio</div>
                    <div className="text-sm font-medium text-foreground mt-2">
                      14:00 - Retoque
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Carlos Silva
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    Reagendar
                  </Button>
                  <Button className="w-full" variant="outline">
                    Cancelar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Tattoos Tab */}
        <TabsContent value="tattoos" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tattooHistory.map((tattoo) => (
              <Card key={tattoo.id} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={tattoo.image}
                        alt={tattoo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">
                        {tattoo.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {tattoo.artist} • {tattoo.body_part}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {tattoo.date} • {tattoo.sessions} sessões
                      </p>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">
                            Cicatrização
                          </span>
                          <span className="text-foreground">
                            {tattoo.healing_progress}%
                          </span>
                        </div>
                        <Progress
                          value={tattoo.healing_progress}
                          className="h-2"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground">
                      {tattoo.notes}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Care Tab */}
        <TabsContent value="care" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Cuidados Pendentes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingCare.map((care, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {care.task}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {care.frequency}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {care.next_application}
                      </p>
                      <Button size="sm" variant="outline" className="mt-1">
                        Concluído
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Guia de Cuidados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium text-foreground mb-2">
                    Primeiros 3 dias
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Manter curativo por 24h</li>
                    <li>• Lavar com sabão neutro</li>
                    <li>• Aplicar pomada fina</li>
                  </ul>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium text-foreground mb-2">
                    Semana 1-2
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Evitar sol direto</li>
                    <li>• Não coçar ou puxar casquinhas</li>
                    <li>• Hidratar regularmente</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Informações Pessoais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {clientData.email}
                    </p>
                    <p className="text-xs text-muted-foreground">Email</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {clientData.phone}
                    </p>
                    <p className="text-xs text-muted-foreground">Telefone</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      São Paulo, SP
                    </p>
                    <p className="text-xs text-muted-foreground">Localização</p>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Editar Informações
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Preferências</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      Notificações por email
                    </span>
                    <Button size="sm" variant="outline">
                      Ativo
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      Lembretes de cuidados
                    </span>
                    <Button size="sm" variant="outline">
                      Ativo
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      Newsletter do estúdio
                    </span>
                    <Button size="sm" variant="outline">
                      Inativo
                    </Button>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Configurações Avançadas
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
