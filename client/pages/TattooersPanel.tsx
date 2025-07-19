import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Plus, MoreVertical, Star } from "lucide-react";

const tattooers = [
  {
    id: 1,
    name: "Carlos Silva",
    specialty: "Realismo",
    rating: 4.9,
    sessions: 156,
    revenue: "R$ 23.450",
    status: "Online",
    avatar: "/placeholder.svg",
    nextSession: "Hoje, 14:00",
    completedToday: 3,
  },
  {
    id: 2,
    name: "Marina Santos",
    specialty: "Old School",
    rating: 4.8,
    sessions: 134,
    revenue: "R$ 19.230",
    status: "Ocupado",
    avatar: "/placeholder.svg",
    nextSession: "Hoje, 15:30",
    completedToday: 2,
  },
  {
    id: 3,
    name: "Rafael Costa",
    specialty: "Tribal",
    rating: 4.7,
    sessions: 89,
    revenue: "R$ 15.680",
    status: "Offline",
    avatar: "/placeholder.svg",
    nextSession: "Amanhã, 09:00",
    completedToday: 1,
  },
  {
    id: 4,
    name: "Ana Paula",
    specialty: "Minimalista",
    rating: 4.9,
    sessions: 201,
    revenue: "R$ 28.900",
    status: "Online",
    avatar: "/placeholder.svg",
    nextSession: "Hoje, 16:00",
    completedToday: 4,
  },
];

const recentSessions = [
  {
    tattooer: "Carlos Silva",
    client: "João Mendez",
    type: "Realismo - Braço",
    duration: "3h 30min",
    value: "R$ 850",
    status: "Concluído",
    time: "13:30",
  },
  {
    tattooer: "Marina Santos",
    client: "Maria Oliveira",
    type: "Old School - Perna",
    duration: "2h 15min",
    value: "R$ 650",
    status: "Concluído",
    time: "11:00",
  },
  {
    tattooer: "Ana Paula",
    client: "Pedro Silva",
    type: "Minimalista - Pulso",
    duration: "1h 45min",
    value: "R$ 450",
    status: "Em andamento",
    time: "14:00",
  },
];

export default function TattooersPanel() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Painel de Controle - Tatuadoras
          </h1>
          <p className="text-muted-foreground">
            Gerencie todos os tatuadores e suas atividades
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Tatuador
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar tatuador..."
              className="pl-10 bg-input border-border"
            />
          </div>
        </div>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">8</div>
            <p className="text-sm text-muted-foreground">Tatuadores Ativos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">23</div>
            <p className="text-sm text-muted-foreground">Sessões Hoje</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">R$ 5.420</div>
            <p className="text-sm text-muted-foreground">Faturamento Hoje</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Tattooers List */}
        <div className="xl:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Lista de Tatuadores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tattooers.map((tattooer) => (
                  <div
                    key={tattooer.id}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Avatar>
                          <AvatarImage
                            src={tattooer.avatar}
                            alt={tattooer.name}
                          />
                          <AvatarFallback>
                            {tattooer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
                            tattooer.status === "Online"
                              ? "bg-green-500"
                              : tattooer.status === "Ocupado"
                                ? "bg-yellow-500"
                                : "bg-gray-500"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {tattooer.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {tattooer.specialty}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center">
                            <Star className="h-3 w-3 fill-primary text-primary mr-1" />
                            <span className="text-xs text-muted-foreground">
                              {tattooer.rating}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            • {tattooer.sessions} sessões
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-primary">
                        {tattooer.revenue}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {tattooer.nextSession}
                      </p>
                      <Badge
                        variant="secondary"
                        className="mt-1 bg-primary/20 text-primary"
                      >
                        {tattooer.completedToday} hoje
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Sessions */}
        <div>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Sessões Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSessions.map((session, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          {session.tattooer}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {session.client}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-primary">
                          {session.value}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {session.time}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-foreground">{session.type}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-muted-foreground">
                          {session.duration}
                        </span>
                        <Badge
                          variant={
                            session.status === "Concluído"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {session.status}
                        </Badge>
                      </div>
                    </div>
                    {index < recentSessions.length - 1 && (
                      <hr className="border-border" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-card border-border mt-6">
            <CardHeader>
              <CardTitle className="text-foreground">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Agendar Sessão
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Search className="h-4 w-4 mr-2" />
                Buscar Cliente
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Relatórios
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
