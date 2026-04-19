import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Calendar,
  Clock,
  Users,
  TrendingUp,
  Star,
  Award,
  Image as ImageIcon,
  MessageSquare,
} from "lucide-react";

const featuredWorks = [
  {
    id: 1,
    title: "Tatuagem Realista - Retrato",
    artist: "Carlos Silva",
    image: "/placeholder.svg",
    style: "Realismo",
    duration: "6h",
    price: "€ 1.200",
  },
  {
    id: 2,
    title: "Mandala Geométrica",
    artist: "Ana Paula",
    image: "/placeholder.svg",
    style: "Minimalista",
    duration: "4h",
    price: "€ 800",
  },
  {
    id: 3,
    title: "Dragão Oriental",
    artist: "Rafael Costa",
    image: "/placeholder.svg",
    style: "Oriental",
    duration: "8h",
    price: "€ 1.500",
  },
];

const upcomingAppointments = [
  {
    client: "João Silva",
    artist: "Carlos Silva",
    time: "14:00",
    date: "Hoje",
    service: "Retoque",
  },
  {
    client: "Maria Santos",
    artist: "Ana Paula",
    time: "16:00",
    date: "Hoje",
    service: "Nova Tatuagem",
  },
  {
    client: "Pedro Costa",
    artist: "Marina Santos",
    time: "09:00",
    date: "Amanhã",
    service: "Consulta",
  },
];

const todayStats = {
  appointments: 12,
  completed: 8,
  revenue: 3420,
  newClients: 3,
};

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary/20 to-primary/5 p-8">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold titulo-gradient mb-8 mt-4" style={{ fontFamily: 'Lobster, cursive' }}>
            Tattoo Artist
            <span className="block text-5xl">Agendor</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl">
            Sistema completo de gerenciamento para seu estúdio de tatuagem.
            Agende sessões, gerencie clientes e acompanhe seu negócio.
          </p>
          <div className="flex space-x-4">
            <Button size="lg">
              <Calendar className="h-5 w-5 mr-2" />
              Agendar Sessão
            </Button>
            <Button variant="outline" size="lg">
              <ImageIcon className="h-5 w-5 mr-2" />
              Ver Galeria
            </Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent" />
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Agendamentos Hoje
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {todayStats.appointments}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sessões Concluídas
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {todayStats.completed}
                </p>
              </div>
              <Award className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Faturamento Hoje
                </p>
                <p className="text-3xl font-bold text-foreground">
                  € {todayStats.revenue.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Novos Clientes
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {todayStats.newClients}
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Works */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-foreground">
                Trabalhos em Destaque
              </CardTitle>
              <Button variant="outline" size="sm">
                Ver Todos
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredWorks.map((work) => (
                  <div
                    key={work.id}
                    className="group relative overflow-hidden rounded-lg bg-muted/50 aspect-square"
                  >
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-semibold text-sm mb-1">
                        {work.title}
                      </h3>
                      <p className="text-white/80 text-xs mb-2">
                        Por {work.artist}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge className="bg-primary text-primary-foreground">
                          {work.style}
                        </Badge>
                        <span className="text-white/80 text-xs">
                          {work.duration} • {work.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <Button
              variant="outline"
              className="h-24 flex-col space-y-2 border-border"
            >
              <Calendar className="h-6 w-6 text-primary" />
              <span className="text-sm">Agendar</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex-col space-y-2 border-border"
            >
              <Users className="h-6 w-6 text-primary" />
              <span className="text-sm">Clientes</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex-col space-y-2 border-border"
            >
              <ImageIcon className="h-6 w-6 text-primary" />
              <span className="text-sm">Galeria</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex-col space-y-2 border-border"
            >
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="text-sm">Relatórios</span>
            </Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Appointments */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                Próximos Agendamentos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {appointment.client
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {appointment.client}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {appointment.artist} • {appointment.service}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">
                      {appointment.time}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {appointment.date}
                    </p>
                  </div>
                </div>
              ))}
              <Button className="w-full" variant="outline">
                Ver Todos os Agendamentos
              </Button>
            </CardContent>
          </Card>

          {/* Recent Reviews */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                <Star className="h-5 w-5 mr-2 text-primary" />
                Avaliações Recentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">
                      Maria Silva
                    </p>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-3 w-3 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    "Trabalho incrível do Carlos! Superou minhas expectativas."
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">
                      João Santos
                    </p>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-3 w-3 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    "Ambiente profissional e resultado perfeito!"
                  </p>
                </div>
              </div>
              <Button className="w-full" variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Ver Todas as Avaliações
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
