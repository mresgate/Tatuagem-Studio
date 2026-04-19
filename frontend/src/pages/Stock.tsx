import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Package,
  AlertTriangle,
  TrendingUp,
  ShoppingCart,
  Download,
  Upload,
  Edit,
  Trash,
  BarChart3,
} from "lucide-react";
import { useState } from "react";

const inventoryItems = [
  {
    id: 1,
    name: "Tinta Preta - Intenze",
    category: "Tintas",
    currentStock: 15,
    minStock: 10,
    maxStock: 50,
    unit: "ml",
    priceUnit: 25.5,
    supplier: "TattooSupply",
    lastRestocked: "2023-05-10",
    expiryDate: "2024-12-31",
    status: "ok",
  },
  {
    id: 2,
    name: "Agulhas 7RL - Cheyenne",
    category: "Agulhas",
    currentStock: 8,
    minStock: 15,
    maxStock: 100,
    unit: "pcs",
    priceUnit: 12.0,
    supplier: "Cheyenne",
    lastRestocked: "2023-05-05",
    expiryDate: null,
    status: "low",
  },
  {
    id: 3,
    name: "Luvas Nitrilo - P",
    category: "Descartáveis",
    currentStock: 200,
    minStock: 100,
    maxStock: 500,
    unit: "pcs",
    priceUnit: 0.35,
    supplier: "MedSupply",
    lastRestocked: "2023-05-12",
    expiryDate: "2025-06-30",
    status: "ok",
  },
  {
    id: 4,
    name: "Tinta Vermelha - Eternal",
    category: "Tintas",
    currentStock: 5,
    minStock: 8,
    maxStock: 30,
    unit: "ml",
    priceUnit: 28.0,
    supplier: "Eternal Ink",
    lastRestocked: "2023-04-28",
    expiryDate: "2024-10-15",
    status: "low",
  },
  {
    id: 5,
    name: "Filme Protetor - Saniderm",
    category: "Cuidados",
    currentStock: 25,
    minStock: 20,
    maxStock: 80,
    unit: "m",
    priceUnit: 4.2,
    supplier: "Saniderm",
    lastRestocked: "2023-05-08",
    expiryDate: "2026-01-20",
    status: "ok",
  },
  {
    id: 6,
    name: "Agulhas 5RS - Bishop",
    category: "Agulhas",
    currentStock: 3,
    minStock: 10,
    maxStock: 80,
    unit: "pcs",
    priceUnit: 15.0,
    supplier: "Bishop Rotary",
    lastRestocked: "2023-04-20",
    expiryDate: null,
    status: "critical",
  },
  {
    id: 7,
    name: "Álcool 70% - 1L",
    category: "Descartáveis",
    currentStock: 12,
    minStock: 8,
    maxStock: 40,
    unit: "L",
    priceUnit: 8.5,
    supplier: "MedSupply",
    lastRestocked: "2023-05-14",
    expiryDate: "2024-08-30",
    status: "ok",
  },
  {
    id: 8,
    name: "Pomada Cicatrizante",
    category: "Cuidados",
    currentStock: 18,
    minStock: 15,
    maxStock: 60,
    unit: "pcs",
    priceUnit: 12.9,
    supplier: "TattooSupply",
    lastRestocked: "2023-05-11",
    expiryDate: "2025-03-15",
    status: "ok",
  },
];

const categories = ["Todas", "Tintas", "Agulhas", "Descartáveis", "Cuidados"];
const suppliers = [
  "Todos",
  "TattooSupply",
  "Cheyenne",
  "MedSupply",
  "Eternal Ink",
  "Saniderm",
  "Bishop Rotary",
];

const recentMovements = [
  {
    id: 1,
    item: "Tinta Preta - Intenze",
    type: "entrada",
    quantity: 10,
    unit: "ml",
    date: "2023-05-15",
    user: "Carlos Silva",
    notes: "Reposição mensal",
  },
  {
    id: 2,
    item: "Agulhas 7RL - Cheyenne",
    type: "saída",
    quantity: 3,
    unit: "pcs",
    date: "2023-05-15",
    user: "Ana Paula",
    notes: "Sessão cliente Maria",
  },
  {
    id: 3,
    item: "Luvas Nitrilo - P",
    type: "saída",
    quantity: 20,
    unit: "pcs",
    date: "2023-05-14",
    user: "Rafael Costa",
    notes: "Uso diário",
  },
  {
    id: 4,
    item: "Filme Protetor",
    type: "entrada",
    quantity: 5,
    unit: "m",
    date: "2023-05-14",
    user: "Marina Santos",
    notes: "Compra adicional",
  },
];

const statusColors = {
  ok: "bg-green-500/20 text-green-500",
  low: "bg-yellow-500/20 text-yellow-500",
  critical: "bg-red-500/20 text-red-500",
};

const statusLabels = {
  ok: "Normal",
  low: "Baixo",
  critical: "Crítico",
};

export default function Stock() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedSupplier, setSelectedSupplier] = useState("Todos");
  const [selectedStatus, setSelectedStatus] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredItems = inventoryItems.filter((item) => {
    if (selectedCategory !== "Todas" && item.category !== selectedCategory)
      return false;
    if (selectedSupplier !== "Todos" && item.supplier !== selectedSupplier)
      return false;
    if (selectedStatus !== "Todos" && item.status !== selectedStatus)
      return false;
    if (
      searchTerm &&
      !item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    return true;
  });

  const lowStockItems = inventoryItems.filter(
    (item) => item.status === "low" || item.status === "critical",
  );
  const totalValue = inventoryItems.reduce(
    (total, item) => total + item.currentStock * item.priceUnit,
    0,
  );

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Lobster, cursive' }}>
            Controle de Estoque
          </h1>
          <p className="text-muted-foreground">
            Gerencie seu inventário de materiais e suprimentos
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Novo Item
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">
                  Adicionar Item ao Estoque
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="itemName">Nome do Item</Label>
                    <Input
                      id="itemName"
                      placeholder="Ex: Tinta Preta..."
                      className="bg-input border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Categoria</Label>
                    <Select>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.slice(1).map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentStock">Estoque Atual</Label>
                    <Input
                      id="currentStock"
                      type="number"
                      className="bg-input border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Estoque Mínimo</Label>
                    <Input
                      id="minStock"
                      type="number"
                      className="bg-input border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxStock">Estoque Máximo</Label>
                    <Input
                      id="maxStock"
                      type="number"
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unidade</Label>
                    <Input
                      id="unit"
                      placeholder="ml, pcs, L..."
                      className="bg-input border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Preço por Unidade</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Fornecedor</Label>
                  <Select>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Selecionar" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.slice(1).map((supplier) => (
                        <SelectItem key={supplier} value={supplier}>
                          {supplier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Adicionar Item
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Package className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {inventoryItems.length}
            </div>
            <p className="text-sm text-muted-foreground">Itens Cadastrados</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {lowStockItems.length}
            </div>
            <p className="text-sm text-muted-foreground">Estoque Baixo</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              € {totalValue.toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground">Valor Total</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <ShoppingCart className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {recentMovements.filter((m) => m.type === "entrada").length}
            </div>
            <p className="text-sm text-muted-foreground">Entradas Hoje</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="inventory">Inventário</TabsTrigger>
          <TabsTrigger value="movements">Movimentações</TabsTrigger>
          <TabsTrigger value="alerts">Alertas</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        {/* Inventory Tab */}
        <TabsContent value="inventory" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-1 items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar itens..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={selectedSupplier}
                onValueChange={setSelectedSupplier}
              >
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Fornecedor" />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map((supplier) => (
                    <SelectItem key={supplier} value={supplier}>
                      {supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  <SelectItem value="ok">Normal</SelectItem>
                  <SelectItem value="low">Baixo</SelectItem>
                  <SelectItem value="critical">Crítico</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Mais Filtros
            </Button>
          </div>

          {/* Inventory Table */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Estoque Atual</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead>Valor Unit.</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => {
                    const stockPercentage =
                      (item.currentStock / item.maxStock) * 100;
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Min: {item.minStock} {item.unit} | Max:{" "}
                              {item.maxStock} {item.unit}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{item.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <p className="text-sm">
                              {item.currentStock} {item.unit}
                            </p>
                            <Progress value={stockPercentage} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              statusColors[
                                item.status as keyof typeof statusColors
                              ]
                            }
                          >
                            {
                              statusLabels[
                                item.status as keyof typeof statusLabels
                              ]
                            }
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {item.supplier}
                        </TableCell>
                        <TableCell className="text-foreground">
                          € {item.priceUnit.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Upload className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash className="h-4 w-4" />
                            </Button>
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

        {/* Movements Tab */}
        <TabsContent value="movements" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Movimentações Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Quantidade</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Observações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMovements.map((movement) => (
                    <TableRow key={movement.id}>
                      <TableCell className="font-medium text-foreground">
                        {movement.item}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            movement.type === "entrada"
                              ? "bg-green-500/20 text-green-500"
                              : "bg-red-500/20 text-red-500"
                          }
                        >
                          {movement.type === "entrada" ? "Entrada" : "Saída"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {movement.quantity} {movement.unit}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(movement.date).toLocaleDateString("pt-BR")}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {movement.user}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {movement.notes}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-500" />
                  Estoque Baixo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {lowStockItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.currentStock} {item.unit} restante(s)
                      </p>
                    </div>
                    <Badge
                      className={
                        statusColors[item.status as keyof typeof statusColors]
                      }
                    >
                      {statusLabels[item.status as keyof typeof statusLabels]}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Itens Próximos ao Vencimento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {inventoryItems
                  .filter((item) => item.expiryDate)
                  .slice(0, 3)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {item.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Vence em:{" "}
                          {new Date(item.expiryDate!).toLocaleDateString(
                            "pt-BR",
                          )}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {item.currentStock} {item.unit}
                      </Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Relatório de Consumo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Análise detalhada do consumo de materiais por período e
                  categoria.
                </p>
                <Button className="w-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Análise de Custos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Relatório de custos com materiais e análise de fornecedores.
                </p>
                <Button className="w-full">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Previsão de Compras
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Sugestões de compras baseadas no histórico de consumo.
                </p>
                <Button className="w-full">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
