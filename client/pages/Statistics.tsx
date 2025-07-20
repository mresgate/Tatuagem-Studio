import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  DollarSign,
  Star,
  Clock,
  Target,
  Award,
  Download,
  Filter,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";

const monthlyStats = {
  totalSessions: 67,
  totalRevenue: 15420.0,
  newClients: 23,
  repeatClients: 44,
  avgSessionDuration: 3.2,
  avgTicket: 230.15,
  cancelationRate: 8.5,
  satisfactionRate: 4.8,
};

const artistPerformance = [
  {
    name: "Carlos Silva",
    sessions: 18,
    revenue: 4250.0,
    avgRating: 4.9,
    repeatRate: 85,
    growth: 12,
  },
  {
    name: "Ana Paula",
    sessions: 16,
    revenue: 3680.0,
    avgRating: 4.8,
    repeatRate: 78,
    growth: 8,
  },
  {
    name: "Rafael Costa",
    sessions: 12,
    revenue: 3200.0,
    avgRating: 4.7,
    repeatRate: 82,
    growth: 15,
  },
  {
    name: "Marina Santos",
    sessions: 14,
    revenue: 2890.0,
    avgRating: 4.8,
    repeatRate: 75,
    growth: 5,
  },
  {
    name: "Pedro Lima",
    sessions: 7,
    revenue: 1400.0,
    avgRating: 4.6,
    repeatRate: 65,
    growth: -3,
  },
];

const popularServices = [
  { service: "Tatuagem Realista", count: 23, revenue: 8950.0, percentage: 34 },
  {
    service: "Tatuagem Minimalista",
    count: 18,
    revenue: 4320.0,
    percentage: 27,
  },
  { service: "Old School", count: 12, revenue: 3600.0, percentage: 18 },
  { service: "Retoque", count: 14, revenue: 1960.0, percentage: 21 },
];

const timeSlotAnalysis = [
  { time: "09:00-11:00", sessions: 12, revenue: 2880.0, popularity: 18 },
  { time: "11:00-13:00", sessions: 15, revenue: 3750.0, popularity: 22 },
  { time: "13:00-15:00", sessions: 18, revenue: 4320.0, popularity: 27 },
  { time: "15:00-17:00", sessions: 22, revenue: 4470.0, popularity: 33 },
];

const clientAnalysis = {
  demographics: {
    ageGroups: [
      { range: "18-25", count: 28, percentage: 35 },
      { range: "26-35", count: 32, percentage: 40 },
      { range: "36-45", count: 16, percentage: 20 },
      { range: "46+", count: 4, percentage: 5 },
    ],
    gender: [
      { type: "Feminino", count: 45, percentage: 56 },
      { type: "Masculino", count: 35, percentage: 44 },
    ],
  },
  retention: {
    newClients: 23,
    returningClients: 44,
    churnRate: 12,
    lifetimeValue: 890.0,
  },
};

const monthlyGoals = [
  { metric: "Receita", target: 18000, current: 15420, unit: "€" },
  { metric: "Sessões", target: 80, current: 67, unit: "" },
  { metric: "Novos Clientes", target: 30, current: 23, unit: "" },
  { metric: "Satisfação", target: 4.9, current: 4.8, unit: "★" },
];

const trendData = [
  { month: "Jan", revenue: 12500, sessions: 52 },
  { month: "Fev", revenue: 14200, sessions: 58 },
  { month: "Mar", revenue: 13800, sessions: 55 },
  { month: "Abr", revenue: 15100, sessions: 62 },
  { month: "Mai", revenue: 15420, sessions: 67 },
];

export default function Statistics() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedMetric, setSelectedMetric] = useState("revenue");

  const calculateGrowth = (current: number, previous: number) => {
    return ((current - previous) / previous) * 100;
  };

  const revenueGrowth = calculateGrowth(15420, 15100);
  const sessionsGrowth = calculateGrowth(67, 62);

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: 'Lobster, cursive' }}>
            Estatísticas do Estúdio
          </h1>
          <p className="text-muted-foreground">
            Insights detalhados sobre performance do estúdio
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40 bg-input border-border">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Últimos 7 dias</SelectItem>
              <SelectItem value="30d">Últimos 30 dias</SelectItem>
              <SelectItem value="90d">Últimos 90 dias</SelectItem>
              <SelectItem value="1y">Último ano</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Receita Mensal
                </p>
                <p className="text-2xl font-bold text-foreground">
                  € {monthlyStats.totalRevenue.toLocaleString()}
                </p>
                <p
                  className={`text-xs flex items-center ${
                    revenueGrowth > 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {revenueGrowth > 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {Math.abs(revenueGrowth).toFixed(1)}% vs mês anterior
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sessões Realizadas
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {monthlyStats.totalSessions}
                </p>
                <p
                  className={`text-xs flex items-center ${
                    sessionsGrowth > 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {sessionsGrowth > 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {Math.abs(sessionsGrowth).toFixed(1)}% vs mês anterior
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
                  Novos Clientes
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {monthlyStats.newClients}
                </p>
                <p className="text-xs text-muted-foreground">
                  {monthlyStats.repeatClients} clientes recorrentes
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Satisfação Média
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {monthlyStats.satisfactionRate}
                </p>
                <p className="text-xs text-muted-foreground">
                  {monthlyStats.cancelationRate}% taxa de cancelamento
                </p>
              </div>
              <Star className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-muted">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="artists">Artistas</TabsTrigger>
          <TabsTrigger value="services">Serviços</TabsTrigger>
          <TabsTrigger value="clients">Clientes</TabsTrigger>
          <TabsTrigger value="goals">Metas</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Tendência de Receita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendData.map((data, index) => (
                    <div
                      key={data.month}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-muted-foreground">
                        {data.month}
                      </span>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-foreground">
                          € {data.revenue.toLocaleString()}
                        </span>
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${(data.revenue / 18000) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Time Slot Analysis */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Análise por Horário
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timeSlotAnalysis.map((slot) => (
                    <div key={slot.time} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {slot.time}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {slot.sessions} sessões
                        </span>
                      </div>
                      <Progress value={slot.popularity} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{slot.popularity}% de ocupação</span>
                        <span>€ {slot.revenue.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">
                  {monthlyStats.avgSessionDuration}h
                </div>
                <p className="text-sm text-muted-foreground">
                  Duração Média de Sessão
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">
                  € {monthlyStats.avgTicket.toFixed(2)}
                </div>
                <p className="text-sm text-muted-foreground">Ticket Médio</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">
                  {(100 - monthlyStats.cancelationRate).toFixed(1)}%
                </div>
                <p className="text-sm text-muted-foreground">
                  Taxa de Conclusão
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Artists Tab */}
        <TabsContent value="artists" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {artistPerformance.map((artist) => (
              <Card key={artist.name} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">
                    {artist.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Sessões</p>
                      <p className="text-xl font-bold text-foreground">
                        {artist.sessions}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Receita</p>
                      <p className="text-xl font-bold text-primary">
                        € {artist.revenue.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Avaliação Média
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {artist.avgRating} ★
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Taxa de Retorno
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {artist.repeatRate}%
                      </span>
                    </div>
                    <Progress value={artist.repeatRate} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">
                      Crescimento
                    </span>
                    <Badge
                      className={
                        artist.growth > 0
                          ? "bg-green-500/20 text-green-500"
                          : "bg-red-500/20 text-red-500"
                      }
                    >
                      {artist.growth > 0 ? "+" : ""}
                      {artist.growth}%
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Serviços Mais Populares
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {popularServices.map((service) => (
                <div key={service.service} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-foreground">
                      {service.service}
                    </h3>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">
                        {service.count} sessões
                      </p>
                      <p className="text-xs text-muted-foreground">
                        € {service.revenue.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Progress value={service.percentage} className="h-3" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{service.percentage}% do total</span>
                    <span>
                      € {(service.revenue / service.count).toFixed(2)} média
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Clients Tab */}
        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Demographics */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Demografia dos Clientes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium text-foreground mb-3">
                    Faixa Etária
                  </h4>
                  <div className="space-y-3">
                    {clientAnalysis.demographics.ageGroups.map((group) => (
                      <div key={group.range} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-foreground">
                            {group.range} anos
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {group.count} ({group.percentage}%)
                          </span>
                        </div>
                        <Progress value={group.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-3">Gênero</h4>
                  <div className="space-y-3">
                    {clientAnalysis.demographics.gender.map((gender) => (
                      <div key={gender.type} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-foreground">
                            {gender.type}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {gender.count} ({gender.percentage}%)
                          </span>
                        </div>
                        <Progress value={gender.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Retention */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Análise de Retenção
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      {clientAnalysis.retention.newClients}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Novos Clientes
                    </p>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      {clientAnalysis.retention.returningClients}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Clientes Recorrentes
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      Taxa de Churn
                    </span>
                    <span className="text-sm font-medium text-red-500">
                      {clientAnalysis.retention.churnRate}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      Lifetime Value
                    </span>
                    <span className="text-sm font-medium text-primary">
                      € {clientAnalysis.retention.lifetimeValue.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Goals Tab */}
        <TabsContent value="goals" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {monthlyGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100;
              const isOnTrack = progress >= 75;
              return (
                <Card key={goal.metric} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">
                      Meta: {goal.metric}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Progresso
                      </span>
                      <Badge
                        className={
                          isOnTrack
                            ? "bg-green-500/20 text-green-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }
                      >
                        {progress.toFixed(1)}%
                      </Badge>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Atual</p>
                        <p className="text-lg font-bold text-foreground">
                          {goal.unit}
                          {goal.current.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Meta</p>
                        <p className="text-lg font-bold text-primary">
                          {goal.unit}
                          {goal.target.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-center pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        {isOnTrack ? "No caminho certo!" : "Precisa acelerar"}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
