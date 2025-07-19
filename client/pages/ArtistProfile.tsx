import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Award,
  Clock,
  Users,
  TrendingUp,
  Heart,
  Share,
  MessageSquare,
} from "lucide-react";

const artistData = {
  name: "Carlos Silva",
  specialty: "Realismo e Retratos",
  experience: "8 anos",
  rating: 4.9,
  totalReviews: 247,
  sessionsCompleted: 1205,
  monthlyRevenue: "€ 15.420",
  avatar: "/placeholder.svg",
  bio: "Especialista em tatuagens realistas com foco em retratos e natureza. Formado em Artes Visuais, trabalho há 8 anos criando peças únicas que contam histórias.",
  location: "São Paulo, SP",
  phone: "(11) 99999-9999",
  email: "carlos@tatuagemstudio.com",
  instagram: "@carlossilva_tattoo",
  portfolio_highlights: 156,
  client_retention: 85,
};

const portfolio = [
  {
    id: 1,
    title: "Retrato Feminino",
    style: "Realismo",
    duration: "8h",
    price: "R$ 1.200",
    likes: 189,
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "Leão Majestoso",
    style: "Realismo",
    duration: "10h",
    price: "R$ 1.500",
    likes: 234,
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "Paisagem Montanhosa",
    style: "Realismo",
    duration: "12h",
    price: "R$ 1.800",
    likes: 156,
    image: "/placeholder.svg",
  },
  {
    id: 4,
    title: "Retrato Masculino",
    style: "Realismo",
    duration: "6h",
    price: "R$ 900",
    likes: 127,
    image: "/placeholder.svg",
  },
];

const reviews = [
  {
    id: 1,
    client: "Maria Santos",
    rating: 5,
    date: "15/05/2023",
    comment:
      "Trabalho incrível! Carlos capturou perfeitamente a essência do retrato. Superou todas as minhas expectativas.",
    service: "Retrato Realista",
  },
  {
    id: 2,
    client: "João Oliveira",
    rating: 5,
    date: "10/05/2023",
    comment:
      "Profissional excepcional, muito atencioso e técnica impecável. Recomendo para qualquer trabalho realista.",
    service: "Tatuagem de Animal",
  },
  {
    id: 3,
    client: "Ana Costa",
    rating: 5,
    date: "05/05/2023",
    comment:
      "Primeira tatuagem e não poderia ter escolhido melhor artista. Ambiente limpo, profissional e resultado perfeito!",
    service: "Retrato Feminino",
  },
];

const upcomingSchedule = [
  {
    date: "20/05",
    time: "09:00-17:00",
    sessions: [
      { client: "Pedro Silva", time: "09:00", service: "Retoque" },
      { client: "Laura Santos", time: "14:00", service: "Nova Tatuagem" },
    ],
  },
  {
    date: "21/05",
    time: "10:00-16:00",
    sessions: [
      { client: "Roberto Costa", time: "10:00", service: "Continuação" },
    ],
  },
];

const skills = [
  { name: "Realismo", level: 95 },
  { name: "Retratos", level: 98 },
  { name: "Animais", level: 90 },
  { name: "Paisagens", level: 85 },
  { name: "Preto & Cinza", level: 92 },
  { name: "Colorido", level: 80 },
];

export default function ArtistProfile() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-6 lg:space-y-0">
        <div className="flex items-start space-x-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src={artistData.avatar} alt={artistData.name} />
            <AvatarFallback className="text-2xl">
              {artistData.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-3">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {artistData.name}
              </h1>
              <p className="text-lg text-muted-foreground">
                {artistData.specialty}
              </p>
              <p className="text-sm text-muted-foreground">
                {artistData.experience} de experiência
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 fill-primary text-primary" />
                <span className="font-semibold text-foreground">
                  {artistData.rating}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({artistData.totalReviews} avaliações)
                </span>
              </div>
              <Badge className="bg-primary text-primary-foreground">
                Verificado
              </Badge>
            </div>
            <div className="flex flex-wrap items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{artistData.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone className="h-4 w-4" />
                <span>{artistData.phone}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Instagram className="h-4 w-4" />
                <span>{artistData.instagram}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-3">
          <Button size="lg">
            <Calendar className="h-5 w-5 mr-2" />
            Agendar Sessão
          </Button>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              Mensagem
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Award className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {artistData.sessionsCompleted}
            </div>
            <p className="text-sm text-muted-foreground">Sessões Concluídas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {artistData.client_retention}%
            </div>
            <p className="text-sm text-muted-foreground">
              Retenção de Clientes
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {artistData.monthlyRevenue}
            </div>
            <p className="text-sm text-muted-foreground">Receita Mensal</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {artistData.portfolio_highlights}
            </div>
            <p className="text-sm text-muted-foreground">
              Trabalhos em Destaque
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="portfolio" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-muted">
          <TabsTrigger value="portfolio">Portfólio</TabsTrigger>
          <TabsTrigger value="about">Sobre</TabsTrigger>
          <TabsTrigger value="reviews">Avaliações</TabsTrigger>
          <TabsTrigger value="schedule">Agenda</TabsTrigger>
          <TabsTrigger value="stats">Estat��sticas</TabsTrigger>
        </TabsList>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolio.map((work) => (
              <Card
                key={work.id}
                className="bg-card border-border overflow-hidden group"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-white">
                      <h3 className="font-semibold text-sm">{work.title}</h3>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs">{work.duration}</span>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-3 w-3" />
                          <span className="text-xs">{work.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-primary/20 text-primary">
                      {work.style}
                    </Badge>
                    <span className="text-sm font-semibold text-primary">
                      {work.price}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline">Ver Portfólio Completo</Button>
          </div>
        </TabsContent>

        {/* About Tab */}
        <TabsContent value="about" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Sobre o Artista
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{artistData.bio}</p>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Especialidades
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Realismo</Badge>
                      <Badge variant="secondary">Retratos</Badge>
                      <Badge variant="secondary">Animais</Badge>
                      <Badge variant="secondary">Paisagens</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Certificações
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Certificado em Biossegurança (2023)</li>
                      <li>• Curso Avançado de Realismo (2022)</li>
                      <li>• Formação em Artes Visuais (2018)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Habilidades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {reviews.map((review) => (
                <Card key={review.id} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {review.client}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {review.service} • {review.date}
                        </p>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? "fill-primary text-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Resumo das Avaliações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.9</div>
                  <div className="flex justify-center mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {artistData.totalReviews} avaliações
                  </p>
                </div>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">
                        {stars}★
                      </span>
                      <Progress
                        value={stars === 5 ? 85 : stars === 4 ? 12 : 3}
                        className="flex-1 h-2"
                      />
                      <span className="text-sm text-muted-foreground">
                        {stars === 5 ? "85%" : stars === 4 ? "12%" : "3%"}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingSchedule.map((day, index) => (
              <Card key={index} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-primary" />
                    {day.date} • {day.time}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {day.sessions.map((session, sessionIndex) => (
                    <div
                      key={sessionIndex}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {session.client}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {session.service}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 text-primary">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm font-medium">
                            {session.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Performance Mensal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sessões</span>
                  <span className="font-semibold text-foreground">67</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Receita</span>
                  <span className="font-semibold text-primary">R$ 15.420</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avaliação Média</span>
                  <span className="font-semibold text-foreground">4.9</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Taxa de Cancelamento
                  </span>
                  <span className="font-semibold text-foreground">2%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Estilos Populares
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Realismo</span>
                    <span className="font-semibold text-foreground">45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Retratos</span>
                    <span className="font-semibold text-foreground">30%</span>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Animais</span>
                    <span className="font-semibold text-foreground">25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Metas do Mês</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Sessões (70/80)
                    </span>
                    <span className="font-semibold text-foreground">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Receita (15k/18k)
                    </span>
                    <span className="font-semibold text-foreground">83%</span>
                  </div>
                  <Progress value={83} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Avaliação (4.9/5.0)
                    </span>
                    <span className="font-semibold text-foreground">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
