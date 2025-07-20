import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Search,
  Plus,
  Filter,
  StickyNote,
  Calendar,
  Clock,
  User,
  Pin,
  Archive,
  Edit,
  Trash,
  Bell,
  Tag,
} from "lucide-react";
import { useState } from "react";

const notes = [
  {
    id: 1,
    title: "Consulta - Cliente Maria Silva",
    content:
      "Cliente interessada em tatuagem realista no braço. Quer retrato da filha. Agendar sessão de referências para próxima semana.",
    category: "Cliente",
    priority: "alta",
    author: "Carlos Silva",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-15 14:30",
    updatedAt: "2023-05-15 14:30",
    pinned: true,
    tags: ["consulta", "retrato", "realismo"],
    reminder: "2023-05-20 09:00",
  },
  {
    id: 2,
    title: "Pedido de Material - Tintas",
    content:
      "Estoque baixo de tinta preta e cinza. Solicitar pedido para fornecedor habitual. Verificar também agulhas 7RL.",
    category: "Estoque",
    priority: "média",
    author: "Ana Paula",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-14 16:45",
    updatedAt: "2023-05-14 16:45",
    pinned: false,
    tags: ["estoque", "tinta", "pedido"],
    reminder: null,
  },
  {
    id: 3,
    title: "Ideia - Nova Técnica de Sombreamento",
    content:
      "Estudar técnica de sombreamento para tatuagens femininas. Ver vídeos do artista John Doe sobre transições suaves.",
    category: "Técnica",
    priority: "baixa",
    author: "Rafael Costa",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-13 10:15",
    updatedAt: "2023-05-14 11:20",
    pinned: true,
    tags: ["técnica", "sombreamento", "estudo"],
    reminder: null,
  },
  {
    id: 4,
    title: "Retoque - João Santos",
    content:
      "Cliente retorna em 15 dias para retoque na tatuagem das costas. Área do dragão precisa de ajuste nas escamas.",
    category: "Agendamento",
    priority: "média",
    author: "Marina Santos",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-12 13:22",
    updatedAt: "2023-05-12 13:22",
    pinned: false,
    tags: ["retoque", "agendamento", "dragão"],
    reminder: "2023-05-27 14:00",
  },
  {
    id: 5,
    title: "Evento - Convenção de Tatuagem SP",
    content:
      "Convenção de tatuagem em São Paulo nos dias 25-27 de junho. Verificar participação do estúdio e quais artistas podem ir.",
    category: "Evento",
    priority: "alta",
    author: "Carlos Silva",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-11 09:30",
    updatedAt: "2023-05-11 09:30",
    pinned: true,
    tags: ["evento", "convenção", "SP"],
    reminder: "2023-06-01 09:00",
  },
  {
    id: 6,
    title: "Feedback Cliente - Pedro Costa",
    content:
      "Cliente muito satisfeito com resultado da tatuagem tribal. Pode indicar para portfolio. Solicitou orçamento para segunda tatuagem.",
    category: "Cliente",
    priority: "baixa",
    author: "Pedro Lima",
    authorAvatar: "/placeholder.svg",
    createdAt: "2023-05-10 17:45",
    updatedAt: "2023-05-10 17:45",
    pinned: false,
    tags: ["feedback", "tribal", "portfolio"],
    reminder: null,
  },
];

const categories = [
  "Todas",
  "Cliente",
  "Estoque",
  "Técnica",
  "Agendamento",
  "Evento",
];
const priorities = ["Todas", "alta", "média", "baixa"];

const priorityColors = {
  alta: "bg-red-500/20 text-red-500 border-red-500/20",
  média: "bg-yellow-500/20 text-yellow-500 border-yellow-500/20",
  baixa: "bg-green-500/20 text-green-500 border-green-500/20",
};

export default function Notes() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedPriority, setSelectedPriority] = useState("Todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredNotes = notes.filter((note) => {
    if (selectedCategory !== "Todas" && note.category !== selectedCategory)
      return false;
    if (selectedPriority !== "Todas" && note.priority !== selectedPriority)
      return false;
    if (
      searchTerm &&
      !note.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !note.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    if (showPinnedOnly && !note.pinned) return false;
    return true;
  });

  const upcomingReminders = notes.filter(
    (note) => note.reminder && new Date(note.reminder) > new Date(),
  );

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Lobster, cursive' }}>
            Notas e Lembretes
          </h1>
          <p className="text-muted-foreground">
            Organize suas anotações e mantenha tudo em dia
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={showPinnedOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowPinnedOnly(!showPinnedOnly)}
          >
            <Pin className="h-4 w-4 mr-2" />
            Fixadas
          </Button>
          <Dialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
          >
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Nova Nota
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">
                  Criar Nova Nota
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input
                    id="title"
                    placeholder="Título da nota..."
                    className="bg-input border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Conteúdo</Label>
                  <Textarea
                    id="content"
                    placeholder="Escreva sua nota aqui..."
                    className="bg-input border-border min-h-[100px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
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
                  <div className="space-y-2">
                    <Label>Prioridade</Label>
                    <Select>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.slice(1).map((priority) => (
                          <SelectItem key={priority} value={priority}>
                            {priority}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    placeholder="tag1, tag2, tag3..."
                    className="bg-input border-border"
                  />
                </div>
                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    Criar Nota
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
            <StickyNote className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {notes.length}
            </div>
            <p className="text-sm text-muted-foreground">Total de Notas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Pin className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {notes.filter((n) => n.pinned).length}
            </div>
            <p className="text-sm text-muted-foreground">Notas Fixadas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Bell className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {upcomingReminders.length}
            </div>
            <p className="text-sm text-muted-foreground">Lembretes Ativos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <Archive className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-sm text-muted-foreground">Notas Arquivadas</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Notes List */}
        <div className="lg:col-span-3">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
            <div className="flex flex-1 items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar notas..."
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
                value={selectedPriority}
                onValueChange={setSelectedPriority}
              >
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Prioridade" />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Mais Filtros
            </Button>
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNotes.map((note) => (
              <Card
                key={note.id}
                className="bg-card border-border hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {note.pinned && (
                          <Pin className="h-4 w-4 text-primary" />
                        )}
                        <Badge className="bg-primary/20 text-primary">
                          {note.category}
                        </Badge>
                        <Badge
                          className={
                            priorityColors[
                              note.priority as keyof typeof priorityColors
                            ]
                          }
                        >
                          {note.priority}
                        </Badge>
                      </div>
                      <CardTitle className="text-foreground text-lg">
                        {note.title}
                      </CardTitle>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {note.content}
                  </p>

                  {note.tags.length > 0 && (
                    <div className="flex items-center space-x-2">
                      <Tag className="h-3 w-3 text-muted-foreground" />
                      <div className="flex flex-wrap gap-1">
                        {note.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {note.reminder && (
                    <div className="flex items-center space-x-2 p-2 bg-primary/10 rounded-lg">
                      <Bell className="h-4 w-4 text-primary" />
                      <span className="text-sm text-foreground">
                        Lembrete:{" "}
                        {new Date(note.reminder).toLocaleString("pt-BR")}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={note.authorAvatar}
                          alt={note.author}
                        />
                        <AvatarFallback className="text-xs">
                          {note.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-muted-foreground">
                        {note.author}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>
                        {new Date(note.createdAt).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Nova Nota Rápida
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Novo Lembrete
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Archive className="h-4 w-4 mr-2" />
                Ver Arquivadas
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Reminders */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                <Bell className="h-5 w-5 mr-2 text-primary" />
                Próximos Lembretes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingReminders.slice(0, 3).map((note) => (
                <div
                  key={note.id}
                  className="p-3 bg-muted/50 rounded-lg space-y-2"
                >
                  <h4 className="font-medium text-foreground text-sm">
                    {note.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>
                      {new Date(note.reminder!).toLocaleString("pt-BR")}
                    </span>
                  </div>
                </div>
              ))}
              {upcomingReminders.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Nenhum lembrete ativo
                </p>
              )}
            </CardContent>
          </Card>

          {/* Categories */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Notas por Categoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {categories.slice(1).map((category) => {
                const count = notes.filter(
                  (n) => n.category === category,
                ).length;
                return (
                  <div
                    key={category}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-foreground">{category}</span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
