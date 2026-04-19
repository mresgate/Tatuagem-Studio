import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Heart,
  Share,
  Eye,
  Star,
  Calendar,
  Clock,
} from "lucide-react";
import { useState } from "react";

const tattooWorks = [
  {
    id: 1,
    title: "Retrato Realista - Família",
    artist: "Carlos Silva",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Realismo",
    category: "Retrato",
    bodyPart: "Braço",
    duration: "8h",
    sessions: 3,
    price: "€ 1.800",
    rating: 4.9,
    likes: 127,
    views: 1520,
    date: "15/05/2023",
    description:
      "Retrato realista em preto e cinza de família, executado em 3 sessões.",
  },
  {
    id: 2,
    title: "Mandala Geométrica",
    artist: "Ana Paula",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Geométrico",
    category: "Mandala",
    bodyPart: "Costas",
    duration: "6h",
    sessions: 2,
    price: "€ 1.200",
    rating: 4.8,
    likes: 89,
    views: 987,
    date: "12/05/2023",
    description: "Mandala geométrica detalhada com padrões simétricos.",
  },
  {
    id: 3,
    title: "Dragão Oriental",
    artist: "Rafael Costa",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Oriental",
    category: "Mitológico",
    bodyPart: "Perna",
    duration: "10h",
    sessions: 4,
    price: "€ 2.200",
    rating: 4.9,
    likes: 203,
    views: 2156,
    date: "10/05/2023",
    description: "Dragão oriental tradicional com detalhes em cores vibrantes.",
  },
  {
    id: 4,
    title: "Rosa Minimalista",
    artist: "Marina Santos",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Minimalista",
    category: "Floral",
    bodyPart: "Pulso",
    duration: "2h",
    sessions: 1,
    price: "€ 400",
    rating: 4.7,
    likes: 45,
    views: 623,
    date: "08/05/2023",
    description: "Rosa delicada em traços minimalistas.",
  },
  {
    id: 5,
    title: "Skull Tradicional",
    artist: "Pedro Lima",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Old School",
    category: "Tradicional",
    bodyPart: "Braço",
    duration: "4h",
    sessions: 2,
    price: "€ 800",
    rating: 4.6,
    likes: 67,
    views: 892,
    date: "05/05/2023",
    description: "Caveira tradicional old school com rosas.",
  },
  {
    id: 6,
    title: "Paisagem Aquarela",
    artist: "Julia Fernandez",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Aquarela",
    category: "Paisagem",
    bodyPart: "Ombro",
    duration: "5h",
    sessions: 2,
    price: "€ 950",
    rating: 4.8,
    likes: 134,
    views: 1345,
    date: "03/05/2023",
    description: "Paisagem em técnica de aquarela com cores suaves.",
  },
];

const styles = [
  "Todos",
  "Realismo",
  "Geométrico",
  "Oriental",
  "Minimalista",
  "Old School",
  "Aquarela",
];
const categories = [
  "Todas",
  "Retrato",
  "Mandala",
  "Mitológico",
  "Floral",
  "Tradicional",
  "Paisagem",
];

export default function TattooGallery() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedStyle, setSelectedStyle] = useState("Todos");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Lobster, cursive' }}>
            Galeria de Trabalhos
          </h1>
          <p className="text-muted-foreground">
            Explore os melhores trabalhos do nosso estúdio
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        <div className="flex flex-1 items-center space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar trabalhos..."
              className="pl-10 bg-input border-border"
            />
          </div>
          <Select value={selectedStyle} onValueChange={setSelectedStyle}>
            <SelectTrigger className="w-40 bg-input border-border">
              <SelectValue placeholder="Estilo" />
            </SelectTrigger>
            <SelectContent>
              {styles.map((style) => (
                <SelectItem key={style} value={style}>
                  {style}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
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
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Mais Filtros
          </Button>
          <Button size="sm">Enviar Trabalho</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">156</div>
            <p className="text-sm text-muted-foreground">Total de Trabalhos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">8</div>
            <p className="text-sm text-muted-foreground">Artistas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">4.8</div>
            <p className="text-sm text-muted-foreground">Avaliação Média</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">2.3k</div>
            <p className="text-sm text-muted-foreground">Visualizações</p>
          </CardContent>
        </Card>
      </div>

      {/* Gallery */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tattooWorks.map((work) => (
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
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Share className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span className="text-sm">{work.views}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{work.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-primary/20 text-primary">
                    {work.style}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span className="text-xs text-muted-foreground">
                      {work.rating}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {work.title}
                </h3>
                <div className="flex items-center space-x-2 mb-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={work.artistAvatar} alt={work.artist} />
                    <AvatarFallback className="text-xs">
                      {work.artist
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">
                    {work.artist}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>{work.bodyPart}</span>
                  <span>{work.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">
                    {work.price}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {work.date}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {tattooWorks.map((work) => (
            <Card key={work.id} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {work.title}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <Avatar className="h-6 w-6">
                            <AvatarImage
                              src={work.artistAvatar}
                              alt={work.artist}
                            />
                            <AvatarFallback className="text-xs">
                              {work.artist
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-muted-foreground">
                            {work.artist}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Heart className="h-4 w-4 mr-1" />
                          {work.likes}
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {work.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Badge variant="secondary">{work.style}</Badge>
                        <Badge variant="secondary">{work.category}</Badge>
                      </div>
                      <span>{work.bodyPart}</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{work.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{work.sessions} sessões</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-lg font-semibold text-primary">
                          {work.price}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span className="text-sm text-muted-foreground">
                            {work.rating}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{work.views}</span>
                        </div>
                        <span>{work.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">Carregar Mais Trabalhos</Button>
      </div>
    </div>
  );
}
