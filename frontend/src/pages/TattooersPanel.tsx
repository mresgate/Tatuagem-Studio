import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Plus, MoreVertical, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { getTattooArtists, TattooArtist, addTattooArtist, removeTattooArtist, canAddTattooArtist } from "../lib/tattooArtists";

const recentSessions = [
  {
    tattooer: "Carlos Silva",
    client: "João Mendez",
    type: "Realismo - Braço",
    duration: "3h 30min",
    value: "€ 850",
    status: "Concluído",
    time: "13:30",
  },
  {
    tattooer: "Marina Santos",
    client: "Maria Oliveira",
    type: "Old School - Perna",
    duration: "2h 15min",
    value: "€ 650",
    status: "Concluído",
    time: "11:00",
  },
  {
    tattooer: "Ana Paula",
    client: "Pedro Silva",
    type: "Minimalista - Pulso",
    duration: "1h 45min",
    value: "€ 450",
    status: "Em andamento",
    time: "14:00",
  },
];

export default function TattooersPanel() {
  const [tattooers, setTattooers] = useState<TattooArtist[]>([]);

  useEffect(() => {
    setTattooers(getTattooArtists());
  }, []);

  // Função para adicionar tatuadora (exemplo simplificado)
  const handleAdd = () => {
    if (!canAddTattooArtist()) return;
    const name = prompt("Nome da tatuadora:");
    if (!name) return;
    const specialty = prompt("Especialidade:") || "";
    const newArtist: TattooArtist = {
      id: Date.now().toString(),
      name,
      specialty,
      avatar: "/placeholder.svg",
    };
    if (addTattooArtist(newArtist)) {
      setTattooers(getTattooArtists());
    } else {
      alert("Limite de 3 tatuadoras atingido!");
    }
  };

  // Função para remover tatuadora
  const handleRemove = (id: string) => {
    removeTattooArtist(id);
    setTattooers(getTattooArtists());
  };

  return (
    <div className="flex flex-1 flex-col space-y-4 p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl lg:text-2xl font-bold text-foreground" style={{ fontFamily: 'Lobster, cursive' }}>
            Painel de Tatuadoras
          </h1>
          <p className="text-sm text-muted-foreground">
            Gerencie tatuadores e atividades
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
          <Button size="sm" onClick={handleAdd} disabled={!canAddTattooArtist()}>
            <Plus className="h-4 w-4 mr-2" />
            Nova
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        <div className="col-span-2 lg:col-span-1">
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
            <p className="text-xs text-muted-foreground">Ativos</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">23</div>
            <p className="text-xs text-muted-foreground">Sessões Hoje</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-xl lg:text-2xl font-bold text-primary">€ 5.420</div>
            <p className="text-xs text-muted-foreground">Faturamento</p>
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
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {tattooer.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {tattooer.specialty}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleRemove(tattooer.id)}>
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
