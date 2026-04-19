import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Calendar,
  Clock,
  Star,
  FileText,
  CreditCard,
  Settings,
  Phone,
  Mail,
  MapPin,
  Edit,
  Image as ImageIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useNavigate, useParams } from "react-router-dom";

const clientData = {
  name: "João Silva",
  email: "joao.silva@email.com",
  phone: "(11) 99999-9999",
  member_since: "Janeiro 2023",
  total_sessions: 8,
  total_spent: "€ 3.450",
  avatar: "/placeholder.svg",
};

const appointments = [
  {
    id: 1,
    date: "20/05/2023",
    time: "14:00",
    artist: "Carlos Silva",
    service: "Retoque - Tatuagem do Braço",
    status: "Agendado",
    price: "€ 200",
  },
  {
    id: 2,
    date: "15/05/2023",
    time: "16:00",
    artist: "Ana Paula",
    service: "Nova Tatuagem - Minimalista",
    status: "Concluído",
    price: "€ 450",
  },
  {
    id: 3,
    date: "28/04/2023",
    time: "10:00",
    artist: "Carlos Silva",
    service: "Tatuagem Realista - Braço",
    status: "Concluído",
    price: "€ 850",
  },
];

const tattooHistory = [
  {
    id: 1,
    title: "Retrato Realista",
    artist: "Carlos Silva",
    date: "28/04/2023",
    body_part: "Braço Direito",
    sessions: 3,
    healing_progress: 100,
    image: "/placeholder.svg",
    notes: "Cicatrização perfeita, cliente satisfeito com resultado.",
  },
  {
    id: 2,
    title: "Símbolo Minimalista",
    artist: "Ana Paula",
    date: "15/03/2023",
    body_part: "Pulso Esquerdo",
    sessions: 1,
    healing_progress: 100,
    image: "/placeholder.svg",
    notes: "Primeira tatuagem do cliente, adaptação excelente.",
  },
];

const upcomingCare = [
  {
    task: "Aplicar pomada cicatrizante",
    frequency: "2x ao dia",
    next_application: "Hoje, 18:00",
  },
  {
    task: "Limpeza com sabão neutro",
    frequency: "1x ao dia",
    next_application: "Amanhã, 08:00",
  },
];

const clientsList = [
  { name: "João Silva", email: "joao.silva@email.com", phone: "(11) 99999-9999", member_since: "Janeiro 2023", avatar: "/placeholder.svg" },
  { name: "Ana Paula", email: "ana.paula@email.com", phone: "(11) 98888-8888", member_since: "Fevereiro 2023", avatar: "/placeholder.svg" },
  { name: "Carlos Silva", email: "carlos.silva@email.com", phone: "(11) 97777-7777", member_since: "Março 2023", avatar: "/placeholder.svg" },
];

function ClientProfile({ client }: { client: typeof clientData }) {
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editName, setEditName] = useState(client.name);
  const [editEmail, setEditEmail] = useState(client.email);
  const [editPhone, setEditPhone] = useState(client.phone);
  const navigate = useNavigate();
  const historico = JSON.parse(localStorage.getItem('historicoAgendamentos') || '{}');
  const [histState, setHistState] = useState(historico);
  const ags = histState[client.email] || [];
  const proximaSessao = ags
    .filter(ag => ag.status !== 'Cancelado' && ag.selectedDate && new Date(ag.selectedDate) >= new Date())
    .sort((a, b) => new Date(a.selectedDate).getTime() - new Date(b.selectedDate).getTime())[0];
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState(proximaSessao?.selectedDate?.slice(0,10) || "");
  const [rescheduleTime, setRescheduleTime] = useState(proximaSessao?.selectedTime || "");
  const [tattooImages, setTattooImages] = useState<{[id: number]: string}>({});
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [imageDialogUrl, setImageDialogUrl] = useState("");
  const [careStatus, setCareStatus] = useState(upcomingCare.map(() => 'Pendente'));
  const [showEditInfoDialog, setShowEditInfoDialog] = useState(false);
  const [editInfoName, setEditInfoName] = useState(client.name);
  const [editInfoEmail, setEditInfoEmail] = useState(client.email);
  const [editInfoPhone, setEditInfoPhone] = useState(client.phone);
  const [editInfoLocation, setEditInfoLocation] = useState('São Paulo, SP');
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [prefs, setPrefs] = useState({
    email: true,
    care: true,
    newsletter: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem(`tattooImages_${client.email}`);
    if (saved) setTattooImages(JSON.parse(saved));
  }, [client.email]);

  useEffect(() => {
    if (!histState[client.email] || histState[client.email].length === 0) {
      const exemplos = [
        {
          selectedDate: new Date().toISOString(),
          selectedTime: '14:00',
          tattooStyle: 'Realismo',
          artist: 'Carlos Silva',
          bodyPart: 'Braço Direito',
          status: 'Realizado',
          tattooDescription: 'Retrato realista feito em 2 sessões.',
        },
        {
          selectedDate: new Date(Date.now() - 86400000 * 30).toISOString(),
          selectedTime: '10:00',
          tattooStyle: 'Minimalista',
          artist: 'Ana Paula',
          bodyPart: 'Pulso Esquerdo',
          status: 'Realizado',
          tattooDescription: 'Símbolo minimalista, primeira tatuagem.',
        },
      ];
      const hist = { ...histState, [client.email]: exemplos };
      setHistState(hist);
      localStorage.setItem('historicoAgendamentos', JSON.stringify(hist));
    }
  }, [client.email]);

  function saveTattooImage(id: number, dataUrl: string) {
    const imgs = { ...tattooImages, [id]: dataUrl };
    setTattooImages(imgs);
    localStorage.setItem(`tattooImages_${client.email}`, JSON.stringify(imgs));
  }

  // Calcular sessões realizadas a partir do histórico
  const totalRealizadas = ags.filter(ag => ag.status === 'Realizado').length;

  // Calcular total investido a partir do histórico
  const totalInvestido = ags.filter(ag => ag.status === 'Realizado').reduce((sum, ag) => {
    // Tenta pegar o valor do campo price (ex: '€ 200' ou '200')
    let valor = 0;
    if (ag.price) {
      if (typeof ag.price === 'number') valor = ag.price;
      else if (typeof ag.price === 'string') valor = parseFloat(ag.price.replace(/[^\d,\.]/g, '').replace(',', '.'));
    }
    return sum + (isNaN(valor) ? 0 : valor);
  }, 0);

  // Calcular avaliação média a partir do histórico
  const avaliacoes = ags.filter(ag => ag.status === 'Realizado' && ag.rating !== undefined);
  const avaliacaoMedia = avaliacoes.length > 0 ? (avaliacoes.reduce((sum, ag) => sum + Number(ag.rating), 0) / avaliacoes.length) : 0;

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={client.avatar} alt={client.name} />
            <AvatarFallback className="text-lg">
              {client.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {client.name}
            </h1>
            <p className="text-muted-foreground">
              Cliente desde {client.member_since}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={() => setShowEditDialog(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Editar Perfil
          </Button>
          <Button size="sm" onClick={() => navigate('/appointment')}>
            <Calendar className="h-4 w-4 mr-2" />
            Nova Sessão
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">{totalRealizadas}</div>
            <p className="text-sm text-muted-foreground">Sessões Realizadas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">€ {totalInvestido.toLocaleString('pt-PT', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</div>
            <p className="text-sm text-muted-foreground">Total Investido</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">{avaliacaoMedia.toFixed(1)}</div>
            <p className="text-sm text-muted-foreground">Avaliação Média</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="appointments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="appointments">Agendamentos</TabsTrigger>
          <TabsTrigger value="tattoos">Minhas Tatuagens</TabsTrigger>
          <TabsTrigger value="care">Cuidados</TabsTrigger>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
        </TabsList>

        {/* Appointments Tab */}
        <TabsContent value="appointments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Histórico de Agendamentos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ags.length === 0 ? (
                    <div className="text-center text-muted-foreground">Nenhuma sessão encontrada.</div>
                  ) : (
                    <div className="space-y-2">
                      {ags
                        .sort((a, b) => new Date(b.selectedDate).getTime() - new Date(a.selectedDate).getTime())
                        .map((ag, idx) => (
                          <div key={idx} className="flex flex-col md:flex-row md:items-center md:space-x-4 border-b pb-2">
                            <span className="text-sm font-semibold text-foreground">
                              {ag.selectedDate ? new Date(ag.selectedDate).toLocaleDateString('pt-BR') : ''} {ag.selectedTime}
                            </span>
                            <span className="text-sm">{ag.tattooStyle || ag.service || 'Sessão'}</span>
                            <span className="text-sm">{ag.artist || ag.selectedTattooer || client.name}</span>
                            <span className={
                              ag.status === 'Realizado' ? 'text-green-600 text-xs font-bold' :
                              ag.status === 'Pendente' ? 'text-yellow-600 text-xs font-bold' :
                              'text-red-600 text-xs font-bold'
                            }>
                              {ag.status}
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">
                    Próxima Sessão
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-primary/10 rounded-lg mb-2">
                    {proximaSessao ? (
                      <>
                        <div className="text-2xl font-bold text-primary">{new Date(proximaSessao.selectedDate).getDate()}</div>
                        <div className="text-sm text-muted-foreground">{new Date(proximaSessao.selectedDate).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</div>
                        <div className="text-sm font-medium text-foreground mt-2">
                          {proximaSessao.selectedTime} - {proximaSessao.tattooStyle || proximaSessao.service || 'Sessão'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {proximaSessao.artist || proximaSessao.selectedTattooer || client.name}
                        </div>
                      </>
                    ) : (
                      <div className="text-center text-muted-foreground">Nenhuma sessão futura agendada.</div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button className="w-full" variant="outline" onClick={() => {
                      if (proximaSessao) {
                        setRescheduleDate(proximaSessao.selectedDate?.slice(0,10) || "");
                        setRescheduleTime(proximaSessao.selectedTime || "");
                        setShowRescheduleDialog(true);
                      } else {
                        alert('Nenhuma sessão futura para reagendar.');
                      }
                    }}>
                      Reagendar
                    </Button>
                    <Button className="w-full" variant="outline" onClick={() => {
                      if (proximaSessao) {
                        const hist = { ...histState };
                        const idx = hist[client.email].findIndex(ag => ag.selectedDate === proximaSessao.selectedDate && ag.selectedTime === proximaSessao.selectedTime);
                        if (idx !== -1) {
                          hist[client.email][idx].status = 'Cancelado';
                          setHistState(hist);
                          localStorage.setItem('historicoAgendamentos', JSON.stringify(hist));
                        }
                      } else {
                        alert('Nenhuma sessão futura para cancelar.');
                      }
                    }}>
                      Cancelar
                    </Button>
                  </div>
                  {proximaSessao && (
                    <Dialog open={showRescheduleDialog} onOpenChange={setShowRescheduleDialog}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Reagendar Sessão</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-2">
                          <label className="block text-sm mb-1">Nova Data</label>
                          <Input type="date" value={rescheduleDate} onChange={e => setRescheduleDate(e.target.value)} />
                          <label className="block text-sm mb-1">Novo Horário</label>
                          <Input type="time" value={rescheduleTime} onChange={e => setRescheduleTime(e.target.value)} />
                        </div>
                        <Button className="w-full mt-4" onClick={() => {
                          // Atualizar data/hora da sessão
                          const hist = { ...histState };
                          const idx = hist[client.email].findIndex(ag => ag.selectedDate === proximaSessao.selectedDate && ag.selectedTime === proximaSessao.selectedTime);
                          if (idx !== -1) {
                            hist[client.email][idx].selectedDate = rescheduleDate;
                            hist[client.email][idx].selectedTime = rescheduleTime;
                            setHistState(hist);
                            localStorage.setItem('historicoAgendamentos', JSON.stringify(hist));
                            setShowRescheduleDialog(false);
                          }
                        }}>
                          Salvar
                        </Button>
                      </DialogContent>
                    </Dialog>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Tattoos Tab */}
        <TabsContent value="tattoos" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ags.filter(ag => ag.status === 'Realizado').map((ag, idx) => (
            <Card key={idx} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0 flex flex-col items-center justify-center relative">
                    {tattooImages[idx] ? (
                      <img
                        src={tattooImages[idx]}
                        alt={ag.tattooStyle || ag.service || 'Tatuagem'}
                        className="w-full h-full object-cover cursor-pointer"
                        onClick={() => { setImageDialogUrl(tattooImages[idx]); setShowImageDialog(true); }}
                      />
                    ) : (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground opacity-40">Sem imagem</div>
                        <label className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/30 text-xs text-white font-semibold rounded-lg">
                          <input type="file" accept="image/*" className="hidden" onChange={e => {
                            if (e.target.files && e.target.files[0]) {
                              const reader = new FileReader();
                              reader.onload = ev => {
                                saveTattooImage(idx, ev.target?.result as string);
                              };
                              reader.readAsDataURL(e.target.files[0]);
                            }
                          }} />
                          Enviar Imagem
                        </label>
                      </>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{ag.tattooStyle || ag.service || 'Tatuagem'}</h3>
                    <p className="text-sm text-muted-foreground">{ag.artist || ag.selectedTattooer || client.name} • {ag.bodyPart || '-'}</p>
                    <p className="text-xs text-muted-foreground mt-1">{ag.selectedDate ? new Date(ag.selectedDate).toLocaleDateString('pt-BR') : ''} • 1 sessão</p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Status</span>
                        <span className="text-foreground">{ag.status}</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">{ag.tattooDescription || ag.notes || ''}</p>
              </CardContent>
            </Card>
          ))}
          <Dialog open={showImageDialog} onOpenChange={setShowImageDialog}>
            <DialogContent>
              <img src={imageDialogUrl} alt="Tatuagem" className="w-full h-auto max-h-[70vh] rounded-lg" />
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* Care Tab */}
        <TabsContent value="care" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Cuidados Pendentes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingCare.map((care, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{care.task}</p>
                      <p className="text-xs text-muted-foreground">{care.frequency}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{care.next_application}</p>
                      <Button
                        size="sm"
                        variant={careStatus[index] === 'Concluído' ? 'default' : 'outline'}
                        className={careStatus[index] === 'Concluído' ? 'bg-green-600 text-white mt-1' : 'mt-1'}
                        onClick={() => {
                          setCareStatus(statuses => statuses.map((s, i) => i === index ? (s === 'Concluído' ? 'Pendente' : 'Concluído') : s));
                        }}
                      >
                        {careStatus[index] === 'Concluído' ? 'Concluído' : 'Pendente'}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Guia de Cuidados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium text-foreground mb-2">
                    Primeiros 3 dias
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Manter curativo por 24h</li>
                    <li>• Lavar com sabão neutro</li>
                    <li>• Aplicar pomada fina</li>
                  </ul>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium text-foreground mb-2">
                    Semana 1-2
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Evitar sol direto</li>
                    <li>• Não coçar ou puxar casquinhas</li>
                    <li>• Hidratar regularmente</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{editInfoEmail}</p>
                  <p className="text-xs text-muted-foreground">Email</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{editInfoPhone}</p>
                  <p className="text-xs text-muted-foreground">Telefone</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{editInfoLocation}</p>
                  <p className="text-xs text-muted-foreground">Localização</p>
                </div>
              </div>
              <Button className="w-full" variant="outline" onClick={() => setShowEditInfoDialog(true)}>
                Editar Informações
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Preferências</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Notificações por email</span>
                  <Button
                    size="sm"
                    variant={prefs.email ? 'default' : 'outline'}
                    className={prefs.email ? 'bg-green-600 text-white' : ''}
                    onClick={() => setPrefs(p => ({ ...p, email: !p.email }))}
                  >
                    {prefs.email ? 'Ativo' : 'Inativo'}
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Lembretes de cuidados</span>
                  <Button
                    size="sm"
                    variant={prefs.care ? 'default' : 'outline'}
                    className={prefs.care ? 'bg-green-600 text-white' : ''}
                    onClick={() => setPrefs(p => ({ ...p, care: !p.care }))}
                  >
                    {prefs.care ? 'Ativo' : 'Inativo'}
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Newsletter do estúdio</span>
                  <Button
                    size="sm"
                    variant={prefs.newsletter ? 'default' : 'outline'}
                    className={prefs.newsletter ? 'bg-green-600 text-white' : ''}
                    onClick={() => setPrefs(p => ({ ...p, newsletter: !p.newsletter }))}
                  >
                    {prefs.newsletter ? 'Ativo' : 'Inativo'}
                  </Button>
                </div>
              </div>
              <Button className="w-full" variant="outline" onClick={() => setShowAdvancedSettings(true)}>
                <Settings className="h-4 w-4 mr-2" />
                Configurações Avançadas
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Perfil</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <label className="block text-sm mb-1">Nome</label>
              <Input value={editName} onChange={e => setEditName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <Input value={editEmail} onChange={e => setEditEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Telefone</label>
              <Input value={editPhone} onChange={e => setEditPhone(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={() => { setShowEditDialog(false); /* Aqui você pode salvar as alterações */ }}>Salvar</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditInfoDialog} onOpenChange={setShowEditInfoDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Informações Pessoais</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <label className="block text-sm mb-1">Nome</label>
              <Input value={editInfoName} onChange={e => setEditInfoName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <Input value={editInfoEmail} onChange={e => setEditInfoEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Telefone</label>
              <Input value={editInfoPhone} onChange={e => setEditInfoPhone(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Localização</label>
              <Input value={editInfoLocation} onChange={e => setEditInfoLocation(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={() => setShowEditInfoDialog(false)}>Salvar</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showAdvancedSettings} onOpenChange={setShowAdvancedSettings}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configurações Avançadas</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <label className="block text-sm mb-1">Privacidade</label>
              <select className="w-full border rounded p-2">
                <option>Padrão</option>
                <option>Alta</option>
                <option>Personalizada</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Permitir login social</label>
              <select className="w-full border rounded p-2">
                <option>Sim</option>
                <option>Não</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Idioma preferido</label>
              <select className="w-full border rounded p-2">
                <option>Português</option>
                <option>Inglês</option>
                <option>Espanhol</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={() => setShowAdvancedSettings(false)}>Salvar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Função para buscar dados completos do cliente pelo email
function getClientFullData(email: string) {
  if (email === clientData.email) return clientData;
  // Adapte aqui para buscar de backend/localStorage se necessário
  const basic = clientsList.find(c => c.email === email);
  if (!basic) return clientData;
  return {
    ...basic,
    total_sessions: 0,
    total_spent: '€ 0',
    // Adicione outros campos padrão se necessário
  };
}

export default function ClientArea() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [showNewClientDialog, setShowNewClientDialog] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newClientMemberSince, setNewClientMemberSince] = useState("");
  const [search, setSearch] = useState("");

  if (!email) {
    const filteredClients = clientsList.filter(client =>
      client.name.toLowerCase().includes(search.toLowerCase()) ||
      client.email.toLowerCase().includes(search.toLowerCase()) ||
      client.phone.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div className="flex flex-1 flex-col space-y-6 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Lobster, cursive' }}>Clientes</h1>
          <Button className="bg-primary text-primary-foreground font-semibold" onClick={() => setShowNewClientDialog(true)}>
            Novo Cliente
          </Button>
        </div>
        <div className="mb-4 flex items-center gap-4">
          <Input
            type="text"
            placeholder="Buscar cliente por nome, email ou telefone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="max-w-md border border-primary focus:border-primary focus:ring-0"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <Card key={client.email} className="bg-card border border-border rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer group">
              <CardContent className="flex items-center space-x-4 p-6" onClick={() => navigate(`/clientes/${encodeURIComponent(client.email)}`)}>
                <Avatar className="h-14 w-14 border-2 border-primary group-hover:border-yellow-500 transition">
                  <AvatarImage src={client.avatar} alt={client.name} />
                  <AvatarFallback className="text-lg font-bold">
                    {client.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-lg text-foreground truncate">{client.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{client.email}</div>
                  <div className="text-xs text-muted-foreground">{client.phone}</div>
                  <div className="text-xs text-muted-foreground">Cliente desde {client.member_since}</div>
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredClients.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-12">Nenhum cliente encontrado.</div>
          )}
        </div>
        <Dialog open={showNewClientDialog} onOpenChange={setShowNewClientDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Cliente</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <label className="block text-sm mb-1">Nome</label>
                <Input value={newClientName} onChange={e => setNewClientName(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <Input value={newClientEmail} onChange={e => setNewClientEmail(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm mb-1">Telefone</label>
                <Input value={newClientPhone} onChange={e => setNewClientPhone(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm mb-1">Cliente desde</label>
                <Input value={newClientMemberSince} onChange={e => setNewClientMemberSince(e.target.value)} placeholder="Ex: Junho 2024" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <DialogClose asChild>
                <Button variant="outline">Cancelar</Button>
              </DialogClose>
              <Button onClick={() => { setShowNewClientDialog(false); /* Aqui você pode salvar o novo cliente */ }}>Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }
  // Página de perfil do cliente (a ser implementada)
  const client = getClientFullData(email);
  return <ClientProfile client={client} />;
}
