import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Plus,
  Filter,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Receipt,
  PiggyBank,
} from "lucide-react";
import { useState } from "react";

const transactions = [
  {
    id: 1,
    type: "receita",
    description: "Sessão de Tatuagem - Maria Silva",
    amount: 850.0,
    method: "PIX",
    status: "confirmado",
    date: "2023-05-15",
    client: "Maria Silva",
    artist: "Carlos Silva",
    category: "Tatuagem",
  },
  {
    id: 2,
    type: "receita",
    description: "Retoque - João Santos",
    amount: 200.0,
    method: "Cartão",
    status: "confirmado",
    date: "2023-05-15",
    client: "João Santos",
    artist: "Ana Paula",
    category: "Retoque",
  },
  {
    id: 3,
    type: "despesa",
    description: "Compra de Materiais - TattooSupply",
    amount: 320.5,
    method: "Cartão",
    status: "confirmado",
    date: "2023-05-14",
    client: null,
    artist: null,
    category: "Material",
  },
  {
    id: 4,
    type: "receita",
    description: "Consulta - Pedro Costa",
    amount: 50.0,
    method: "Dinheiro",
    status: "pendente",
    date: "2023-05-14",
    client: "Pedro Costa",
    artist: "Rafael Costa",
    category: "Consulta",
  },
  {
    id: 5,
    type: "despesa",
    description: "Aluguel do Estúdio",
    amount: 2500.0,
    method: "Transferência",
    status: "confirmado",
    date: "2023-05-10",
    client: null,
    artist: null,
    category: "Fixo",
  },
  {
    id: 6,
    type: "receita",
    description: "Tatuagem Geométrica - Ana Costa",
    amount: 650.0,
    method: "PIX",
    status: "confirmado",
    date: "2023-05-12",
    client: "Ana Costa",
    artist: "Marina Santos",
    category: "Tatuagem",
  },
  {
    id: 7,
    type: "despesa",
    description: "Energia Elétrica",
    amount: 280.0,
    method: "Débito Automático",
    status: "confirmado",
    date: "2023-05-08",
    client: null,
    artist: null,
    category: "Fixo",
  },
  {
    id: 8,
    type: "receita",
    description: "Sessão de Tatuagem - Rafael Oliveira",
    amount: 1200.0,
    method: "Cartão",
    status: "processando",
    date: "2023-05-13",
    client: "Rafael Oliveira",
    artist: "Carlos Silva",
    category: "Tatuagem",
  },
];

const pendingPayments = [
  {
    id: 1,
    client: "Laura Santos",
    artist: "Ana Paula",
    service: "Tatuagem Minimalista",
    amount: 450.0,
    dueDate: "2023-05-18",
    method: "PIX",
    status: "pendente",
  },
  {
    id: 2,
    client: "Roberto Costa",
    artist: "Rafael Costa",
    service: "Continuação Dragão",
    amount: 800.0,
    dueDate: "2023-05-20",
    method: "Cartão",
    status: "agendado",
  },
  {
    id: 3,
    client: "Marina Fernandez",
    artist: "Pedro Lima",
    service: "Retoque Tribal",
    amount: 150.0,
    dueDate: "2023-05-16",
    method: "Dinheiro",
    status: "atrasado",
  },
];

const artistEarnings = [
  {
    artist: "Carlos Silva",
    avatar: "/placeholder.svg",
    totalEarnings: 3250.0,
    commission: 1950.0,
    sessions: 8,
    avgTicket: 406.25,
  },
  {
    artist: "Ana Paula",
    avatar: "/placeholder.svg",
    totalEarnings: 2840.0,
    commission: 1704.0,
    sessions: 12,
    avgTicket: 236.67,
  },
  {
    artist: "Rafael Costa",
    avatar: "/placeholder.svg",
    totalEarnings: 2100.0,
    commission: 1260.0,
    sessions: 6,
    avgTicket: 350.0,
  },
  {
    artist: "Marina Santos",
    avatar: "/placeholder.svg",
    totalEarnings: 1890.0,
    commission: 1134.0,
    sessions: 9,
    avgTicket: 210.0,
  },
];

const monthlyData = {
  revenue: 15420.0,
  expenses: 6230.0,
  profit: 9190.0,
  pendingRevenue: 1400.0,
  sessionsCount: 67,
  avgTicket: 230.15,
};

const statusColors = {
  confirmado: "bg-green-500/20 text-green-500",
  pendente: "bg-yellow-500/20 text-yellow-500",
  processando: "bg-blue-500/20 text-blue-500",
  atrasado: "bg-red-500/20 text-red-500",
  agendado: "bg-purple-500/20 text-purple-500",
};

const statusIcons = {
  confirmado: CheckCircle,
  pendente: AlertCircle,
  processando: Clock,
  atrasado: XCircle,
  agendado: Calendar,
};

export default function Payments() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedType, setSelectedType] = useState("Todos");
  const [selectedStatus, setSelectedStatus] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredTransactions = transactions.filter((transaction) => {
    if (selectedType !== "Todos" && transaction.type !== selectedType)
      return false;
    if (selectedStatus !== "Todos" && transaction.status !== selectedStatus)
      return false;
    if (
      searchTerm &&
      !transaction.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Lobster, cursive' }}>
            Pagamentos e Recebimentos
          </h1>
          <p className="text-muted-foreground">
            Controle completo das finanças do estúdio
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Relatório
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Nova Transação
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">
                  Adicionar Transação
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tipo</Label>
                    <Select>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="receita">Receita</SelectItem>
                        <SelectItem value="despesa">Despesa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Valor</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input
                    id="description"
                    placeholder="Ex: Sessão de Tatuagem..."
                    className="bg-input border-border"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Método de Pagamento</Label>
                    <Select>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pix">PIX</SelectItem>
                        <SelectItem value="cartao">Cartão</SelectItem>
                        <SelectItem value="dinheiro">Dinheiro</SelectItem>
                        <SelectItem value="transferencia">
                          Transferência
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Categoria</Label>
                    <Select>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tatuagem">Tatuagem</SelectItem>
                        <SelectItem value="retoque">Retoque</SelectItem>
                        <SelectItem value="consulta">Consulta</SelectItem>
                        <SelectItem value="material">Material</SelectItem>
                        <SelectItem value="fixo">Custo Fixo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Adicionar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {monthlyData.revenue.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Receita Mensal</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <TrendingDown className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {monthlyData.expenses.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Despesas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <PiggyBank className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {monthlyData.profit.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Lucro Líquido</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {monthlyData.pendingRevenue.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">A Receber</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Receipt className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {monthlyData.sessionsCount}
            </div>
            <p className="text-sm text-muted-foreground">Sessões</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {monthlyData.avgTicket.toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground">Ticket Médio</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="transactions">Transações</TabsTrigger>
          <TabsTrigger value="pending">Pendentes</TabsTrigger>
          <TabsTrigger value="artists">Comissões</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        {/* Transactions Tab */}
        <TabsContent value="transactions" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-1 items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar transações..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  <SelectItem value="receita">Receita</SelectItem>
                  <SelectItem value="despesa">Despesa</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  <SelectItem value="confirmado">Confirmado</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="processando">Processando</SelectItem>
                </SelectContent>
              </Select>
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
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtros Avançados
            </Button>
          </div>

          {/* Transactions Table */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Cliente/Artista</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => {
                    const StatusIcon =
                      statusIcons[
                        transaction.status as keyof typeof statusIcons
                      ];
                    return (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">
                              {transaction.description}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {transaction.category}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              transaction.type === "receita"
                                ? "bg-green-500/20 text-green-500"
                                : "bg-red-500/20 text-red-500"
                            }
                          >
                            {transaction.type === "receita"
                              ? "Receita"
                              : "Despesa"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`font-semibold ${
                              transaction.type === "receita"
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                          >
                            {transaction.type === "receita" ? "+" : "-"}€{" "}
                            {transaction.amount.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {transaction.method}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <StatusIcon className="h-4 w-4" />
                            <Badge
                              className={
                                statusColors[
                                  transaction.status as keyof typeof statusColors
                                ]
                              }
                            >
                              {transaction.status}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString(
                            "pt-BR",
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {transaction.client && (
                              <p className="text-foreground">
                                {transaction.client}
                              </p>
                            )}
                            {transaction.artist && (
                              <p className="text-muted-foreground">
                                {transaction.artist}
                              </p>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pending Tab */}
        <TabsContent value="pending" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Pagamentos Pendentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Artista</TableHead>
                    <TableHead>Serviço</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium text-foreground">
                        {payment.client}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {payment.artist}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {payment.service}
                      </TableCell>
                      <TableCell className="text-foreground font-semibold">
                        € {payment.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(payment.dueDate).toLocaleDateString("pt-BR")}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {payment.method}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            statusColors[
                              payment.status as keyof typeof statusColors
                            ]
                          }
                        >
                          {payment.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            Cobrar
                          </Button>
                          <Button size="sm">Recebido</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Artists Tab */}
        <TabsContent value="artists" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {artistEarnings.map((artist) => (
              <Card key={artist.artist} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={artist.avatar} alt={artist.artist} />
                      <AvatarFallback>
                        {artist.artist
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-foreground">
                        {artist.artist}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {artist.sessions} sessões este mês
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Receita Total
                      </p>
                      <p className="text-lg font-semibold text-foreground">
                        € {artist.totalEarnings.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Comissão</p>
                      <p className="text-lg font-semibold text-primary">
                        € {artist.commission.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Ticket Médio
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      € {artist.avgTicket.toFixed(2)}
                    </p>
                  </div>
                  <Button className="w-full" variant="outline">
                    Ver Detalhes
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Relatório Mensal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Resumo completo das finanças do mês com gráficos e análises.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Análise de Comissões
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Relatório detalhado das comissões por artista e período.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Fluxo de Caixa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Análise do fluxo de caixa com projeções e tendências.
                </p>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
