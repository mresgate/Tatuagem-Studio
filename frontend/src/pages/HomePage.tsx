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
    <div className="flex flex-1 flex-col space-y-6 p-4 lg:p-6 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/30 via-primary/10 to-background p-6 lg:p-10 border border-primary/20 shadow-inner">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-3xl lg:text-6xl font-bold titulo-gradient mb-4 lg:mb-8 mt-2" style={{ fontFamily: 'Lobster, cursive' }}>
            Tattoo Artist
            <span className="block text-4xl lg:text-7xl">Agendor</span>
          </h1>
          <p className="text-base lg:text-xl text-muted-foreground mb-6 lg:mb-10 leading-relaxed max-w-xl">
            A solução definitiva para o seu estúdio. 
            Agendamentos inteligentes, gestão de clientes e controlo total do seu negócio numa única plataforma premiada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:scale-105 transition-transform">
              <Calendar className="h-5 w-5 mr-2" />
              Agendar Sessão
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 hover:bg-primary/10 transition-colors">
              <ImageIcon className="h-5 w-5 mr-2" />
              Ver Galeria
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-[-5%] top-[-10%] h-[120%] w-1/2 bg-primary/5 blur-3xl rounded-full hidden lg:block" />
        <div className="absolute right-10 bottom-10 opacity-20 hidden lg:block">
          <ImageIcon className="w-40 h-40 text-primary" />
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-colors group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Agendamentos Hoje
                </p>
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {todayStats.appointments}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-colors group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Concluídas
                </p>
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {todayStats.completed}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <Award className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-colors group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Faturamento
                </p>
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  € {todayStats.revenue.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-colors group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Novos Clientes
                </p>
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {todayStats.newClients}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Works */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-border overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
              <CardTitle className="text-xl font-bold text-foreground flex items-center">
                <Star className="h-5 w-5 mr-2 text-primary fill-primary" />
                Trabalhos em Destaque
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                Ver Todos
              </Button>
            </CardHeader>
            <CardContent className="p-4 lg:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {featuredWorks.map((work) => (
                  <div
                    key={work.id}
                    className="group relative overflow-hidden rounded-xl bg-muted/30 aspect-[4/5] sm:aspect-square"
                  >
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-bold text-sm lg:text-base mb-1 truncate">
                        {work.title}
                      </h3>
                      <p className="text-white/70 text-xs mb-3">
                        {work.artist}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 text-[10px]">
                          {work.style}
                        </Badge>
                        <span className="text-white/90 text-[10px] font-medium bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm">
                          {work.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4">
            <Button
              variant="outline"
              className="h-28 lg:h-32 flex-col gap-3 border-border hover:border-primary/50 hover:bg-primary/5 group transition-all rounded-xl"
            >
              <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium">Agendar</span>
            </Button>
            <Button
              variant="outline"
              className="h-28 lg:h-32 flex-col gap-3 border-border hover:border-primary/50 hover:bg-primary/5 group transition-all rounded-xl"
            >
              <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium">Clientes</span>
            </Button>
            <Button
              variant="outline"
              className="h-28 lg:h-32 flex-col gap-3 border-border hover:border-primary/50 hover:bg-primary/5 group transition-all rounded-xl"
            >
              <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                <ImageIcon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium">Galeria</span>
            </Button>
            <Button
              variant="outline"
              className="h-28 lg:h-32 flex-col gap-3 border-border hover:border-primary/50 hover:bg-primary/5 group transition-all rounded-xl"
            >
              <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium">Relatórios</span>
            </Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Appointments */}
          <Card className="bg-card border-border overflow-hidden">
            <CardHeader className="p-6 pb-2">
              <CardTitle className="text-lg font-bold text-foreground flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                Próximos Hoje
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {upcomingAppointments.map((appointment, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                  >
                    <Avatar className="h-10 w-10 border border-primary/20">
                      <AvatarFallback className="bg-primary/5 text-primary">
                        {appointment.client.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">
                        {appointment.client}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {appointment.artist} • {appointment.service}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">
                        {appointment.time}
                      </p>
                      <Badge variant="outline" className="text-[9px] h-4 px-1.5 uppercase tracking-tighter">
                        {appointment.date}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Button className="w-full text-xs font-bold uppercase tracking-widest h-10" variant="ghost">
                  Ver Todos
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Reviews */}
          <Card className="bg-card border-border">
            <CardHeader className="p-6 pb-2">
              <CardTitle className="text-lg font-bold text-foreground flex items-center">
                <MessageSquare className="h-5 w-5 mr-2 text-primary" />
                Destaques
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <div className="p-4 bg-muted/20 border border-border rounded-xl relative">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-bold text-foreground">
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
                  <p className="text-xs text-muted-foreground italic leading-relaxed">
                    "Trabalho incrível do Carlos! Superou todas as minhas expectativas, o estúdio é impecável."
                  </p>
                  <div className="absolute top-[-5px] right-2 text-primary/20">
                    <MessageSquare className="w-10 h-10" />
                  </div>
                </div>
              </div>
              <Button className="w-full h-11 rounded-xl font-bold" variant="outline">
                Gestão de Feedbacks
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>

  );
}
