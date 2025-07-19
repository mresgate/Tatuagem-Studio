import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Plus,
  Filter,
  Heart,
  Share,
  Eye,
  Star,
  Calendar,
  Upload,
  Edit,
  Trash,
} from "lucide-react";
import { useState } from "react";

const portfolioWorks = [
  {
    id: 1,
    title: "Retrato Realista - Maria",
    artist: "Carlos Silva",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Realismo",
    category: "Retrato",
    bodyPart: "Braço",
    duration: "8h",
    sessions: 3,
    price: "R$ 1.800",
    date: "15/05/2023",
    likes: 234,
    views: 1520,
    featured: true,
    description: "Retrato hiper-realista em preto e cinza de cliente especial.",
  },
  {
    id: 2,
    title: "Dragão Oriental",
    artist: "Rafael Costa",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Oriental",
    category: "Mitológico",
    bodyPart: "Costas",
    duration: "12h",
    sessions: 4,
    price: "R$ 2.500",
    date: "10/05/2023",
    likes: 345,
    views: 2156,
    featured: true,
    description: "Dragão tradicional japonês com detalhes em cores vibrantes.",
  },
  {
    id: 3,
    title: "Mandala Geométrica",
    artist: "Ana Paula",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Geométrico",
    category: "Mandala",
    bodyPart: "Ombro",
    duration: "6h",
    sessions: 2,
    price: "R$ 1.200",
    date: "08/05/2023",
    likes: 189,
    views: 987,
    featured: false,
    description: "Mandala com padrões geométricos complexos e simétricos.",
  },
  {
    id: 4,
    title: "Rosa Old School",
    artist: "Marina Santos",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Old School",
    category: "Tradicional",
    bodyPart: "Antebraço",
    duration: "4h",
    sessions: 1,
    price: "R$ 650",
    date: "05/05/2023",
    likes: 156,
    views: 723,
    featured: false,
    description: "Rosa clássica old school com cores tradicionais.",
  },
  {
    id: 5,
    title: "Paisagem Aquarela",
    artist: "Julia Fernandez",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Aquarela",
    category: "Paisagem",
    bodyPart: "Perna",
    duration: "7h",
    sessions: 2,
    price: "R$ 1.400",
    date: "03/05/2023",
    likes: 278,
    views: 1345,
    featured: true,
    description: "Paisagem montanhosa em técnica de aquarela delicada.",
  },
  {
    id: 6,
    title: "Leão Tribal",
    artist: "Pedro Lima",
    artistAvatar: "/placeholder.svg",
    image: "/placeholder.svg",
    style: "Tribal",
    category: "Animal",
    bodyPart: "Peito",
    duration: "5h",
    sessions: 2,
    price: "R$ 900",
    date: "01/05/2023",
    likes: 167,
    views: 834,
    featured: false,
    description: "Leão estilizado com elementos tribais modernos.",
  },
];

const artists = [
  { name: "Carlos Silva", specialty: "Realismo", works: 23 },
  { name: "Ana Paula", specialty: "Minimalista", works: 18 },
  { name: "Rafael Costa", specialty: "Oriental", works: 15 },
  { name: "Marina Santos", specialty: "Old School", works: 21 },
  { name: "Julia Fernandez", specialty: "Aquarela", works: 12 },
  { name: "Pedro Lima", specialty: "Tribal", works: 16 },
];

const categories = [
  "Todos",
  "Retrato",
  "Mandala",
  "Mitológico",
  "Tradicional",
  "Paisagem",
  "Animal",
];
const styles = [
  "Todos",
  "Realismo",
  "Oriental",
  "Geométrico",
  "Old School",
  "Aquarela",
  "Tribal",
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedStyle, setSelectedStyle] = useState("Todos");
  const [selectedArtist, setSelectedArtist] = useState("Todos");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredWorks = portfolioWorks.filter((work) => {
    if (selectedCategory !== "Todos" && work.category !== selectedCategory)
      return false;
    if (selectedStyle !== "Todos" && work.style !== selectedStyle) return false;
    if (selectedArtist !== "Todos" && work.artist !== selectedArtist)
      return false;
    if (showFeaturedOnly && !work.featured) return false;
    return true;
  });

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Portfólio do Estúdio
          </h1>
          <p className="text-muted-foreground">
            Showcase dos melhores trabalhos realizados
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Trabalho
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {portfolioWorks.length}
            </div>
            <p className="text-sm text-muted-foreground">Total de Trabalhos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {portfolioWorks.filter((w) => w.featured).length}
            </div>
            <p className="text-sm text-muted-foreground">Em Destaque</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {artists.length}
            </div>
            <p className="text-sm text-muted-foreground">Artistas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {portfolioWorks.reduce((total, work) => total + work.likes, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Total de Likes</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="gallery" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-muted">
          <TabsTrigger value="gallery">Galeria</TabsTrigger>
          <TabsTrigger value="artists">Artistas</TabsTrigger>
          <TabsTrigger value="featured">Destaques</TabsTrigger>
        </TabsList>

        {/* Gallery Tab */}
        <TabsContent value="gallery" className="space-y-6">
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
              <Select value={selectedArtist} onValueChange={setSelectedArtist}>
                <SelectTrigger className="w-40 bg-input border-border">
                  <SelectValue placeholder="Artista" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos</SelectItem>
                  {artists.map((artist) => (
                    <SelectItem key={artist.name} value={artist.name}>
                      {artist.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              variant={showFeaturedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
            >
              <Star className="h-4 w-4 mr-2" />
              Apenas Destaques
            </Button>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredWorks.map((work) => (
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
                  {work.featured && (
                    <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
                      Destaque
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Share className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center justify-between text-white text-sm">
                      <div className="flex items-center space-x-2">
                        <Eye className="h-4 w-4" />
                        <span>{work.views}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Heart className="h-4 w-4" />
                        <span>{work.likes}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-primary/20 text-primary">
                      {work.style}
                    </Badge>
                    <span className="text-sm font-semibold text-primary">
                      {work.price}
                    </span>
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
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{work.bodyPart}</span>
                    <span>{work.duration}</span>
                    <span>{work.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Artists Tab */}
        <TabsContent value="artists" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artists.map((artist) => (
              <Card key={artist.name} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback>
                        {artist.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {artist.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {artist.specialty}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {artist.works} trabalhos
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {portfolioWorks
                      .filter((work) => work.artist === artist.name)
                      .slice(0, 3)
                      .map((work) => (
                        <div
                          key={work.id}
                          className="aspect-square rounded-lg overflow-hidden bg-muted"
                        >
                          <img
                            src={work.image}
                            alt={work.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Ver Portfólio Completo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Featured Tab */}
        <TabsContent value="featured" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioWorks
              .filter((work) => work.featured)
              .map((work) => (
                <Card
                  key={work.id}
                  className="bg-card border-border overflow-hidden"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
                      <Star className="h-3 w-3 mr-1" />
                      Destaque
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-foreground mb-2">
                      {work.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {work.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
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
                      <span className="text-lg font-semibold text-primary">
                        {work.price}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>{work.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{work.views}</span>
                        </div>
                      </div>
                      <span>{work.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
