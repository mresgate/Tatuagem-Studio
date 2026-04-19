import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const currentWeek = [
  { date: 15, appointments: 3 },
  { date: 16, appointments: 2 },
  { date: 17, appointments: 4 },
  { date: 18, appointments: 1 },
  { date: 19, appointments: 5 },
  { date: 20, appointments: 2 },
  { date: 21, appointments: 0 },
];

const stockItems = [
  { name: "Tinta Preta", level: 85, color: "bg-green-500" },
  { name: "Tinta Vermelha", level: 75, color: "bg-yellow-500" },
  { name: "Agulhas 3L", level: 45, color: "bg-orange-500" },
  { name: "Agulhas 5.5", level: 15, color: "bg-red-500" },
];

const recentClients = [
  {
    name: "Ana Silva",
    email: "ana.silva@gmail.com",
    lastSession: "15/05/2023",
    nextSession: "16/05/2023",
    status: "Ativo",
  },
  {
    name: "Pedro Costa",
    email: "pedro.costa@gmail.com",
    lastSession: "20/04/2023",
    nextSession: "16/05/2023",
    status: "Ativo",
  },
  {
    name: "Mariana Lopez",
    email: "mariana.lopez@gmail.com",
    lastSession: "18/04/2023",
    nextSession: "17/05/2023",
    status: "Pendente",
  },
  {
    name: "João Mendez",
    email: "joao.mendez@gmail.com",
    lastSession: "22/04/2023",
    nextSession: "18/05/2023",
    status: "Ativo",
  },
];

const nextSessions = [
  {
    id: 1,
    name: "Ana Silva",
    time: "Hoje, 10:00 - 12:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
  {
    id: 2,
    name: "Pedro Costa",
    time: "Hoje, 14:30 - 16:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
  {
    id: 3,
    name: "Mariana Lopez",
    time: "Amanhã, 9:00 - 11:30",
    avatar: "/placeholder.svg",
    status: "pending",
  },
  {
    id: 4,
    name: "João Mendez",
    time: "18 mai, 10:00 - 12:00",
    avatar: "/placeholder.svg",
    status: "confirmed",
  },
];

// Arrays de exemplo para cada vista
const exampleDay = [
  { hora: "10:00", fim: "12:00", cliente: "Ana Silva" },
  { hora: "14:30", fim: "16:00", cliente: "Pedro Costa" },
];
const exampleWeek = [
  { date: 15, appointments: 3 },
  { date: 16, appointments: 2 },
  { date: 17, appointments: 4 },
  { date: 18, appointments: 1 },
  { date: 19, appointments: 5 },
  { date: 20, appointments: 2 },
  { date: 21, appointments: 0 },
];
const exampleMonth = [
  { dia: "01/05", hora: "10:00", cliente: "Ana Silva" },
  { dia: "03/05", hora: "15:00", cliente: "Pedro Costa" },
  { dia: "10/05", hora: "09:00", cliente: "Mariana Lopez" },
  { dia: "15/05", hora: "11:00", cliente: "João Mendez" },
  { dia: "20/05", hora: "13:00", cliente: "Ana Silva" },
  { dia: "25/05", hora: "16:00", cliente: "Pedro Costa" },
];

// Atualizar os exemplos para permitir grelha no mês
const exampleMonthGrid = [
  { dia: 1, appointments: 2 },
  { dia: 2, appointments: 0 },
  { dia: 3, appointments: 1 },
  { dia: 4, appointments: 0 },
  { dia: 5, appointments: 3 },
  { dia: 6, appointments: 0 },
  { dia: 7, appointments: 2 },
  { dia: 8, appointments: 1 },
  { dia: 9, appointments: 0 },
  { dia: 10, appointments: 2 },
  { dia: 11, appointments: 0 },
  { dia: 12, appointments: 1 },
  { dia: 13, appointments: 0 },
  { dia: 14, appointments: 2 },
  { dia: 15, appointments: 1 },
  { dia: 16, appointments: 0 },
  { dia: 17, appointments: 3 },
  { dia: 18, appointments: 0 },
  { dia: 19, appointments: 2 },
  { dia: 20, appointments: 1 },
  { dia: 21, appointments: 0 },
  { dia: 22, appointments: 2 },
  { dia: 23, appointments: 0 },
  { dia: 24, appointments: 1 },
  { dia: 25, appointments: 0 },
  { dia: 26, appointments: 2 },
  { dia: 27, appointments: 1 },
  { dia: 28, appointments: 0 },
  { dia: 29, appointments: 2 },
  { dia: 30, appointments: 1 },
  { dia: 31, appointments: 0 },
];

// Funções utilitárias para filtrar marcações
function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}
function isSameWeek(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const startOfWeek = new Date(d2);
  startOfWeek.setDate(d2.getDate() - d2.getDay());
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  return d1 >= startOfWeek && d1 <= endOfWeek;
}
function isSameMonth(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth()
  );
}

// Função para obter o início e fim da semana atual
function getWeekRange(date: Date) {
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start, end };
}

// Função para obter os dias da semana atual
function getWeekDays(date: Date) {
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

// Função para obter todos os dias do mês atual
function getMonthDays(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return Array.from(
    { length: daysInMonth },
    (_, i) => new Date(year, month, i + 1),
  );
}

// Função utilitária para recarregar histórico
// Função utilitária para recarregar histórico (já existe fora do componente, agora dentro para uso local)
function reloadHistoricoCliente(setHistoricoAgendamentos: any) {
  const hist = JSON.parse(
    localStorage.getItem("historicoAgendamentos") || "{}",
  );
  setHistoricoAgendamentos(hist);
}

export default function Dashboard() {
  const [view, setView] = useState("semana");
  const [agendamentos, setAgendamentos] = useState([]);
  const [showClientsDialog, setShowClientsDialog] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showClientDialog, setShowClientDialog] = useState(false);
  const [clientStatuses, setClientStatuses] = useState(
    recentClients.map((c) => c.status),
  );
  const [historicoAgendamentos, setHistoricoAgendamentos] = useState({});
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");
  const [showRescheduleDialogCliente, setShowRescheduleDialogCliente] =
    useState(false);
  const [rescheduleDateCliente, setRescheduleDateCliente] = useState("");
  const [rescheduleTimeCliente, setRescheduleTimeCliente] = useState("");
  const [proximaSessaoCliente, setProximaSessaoCliente] = useState<any>(null);
  const [showPagamentosDialog, setShowPagamentosDialog] = useState(false);
  const pagamentosExemplo = [
    { nome: "Ana Silva", valor: 250, data: "2023-05-10", status: "Recebido" },
    { nome: "Pedro Costa", valor: 180, data: "2023-05-12", status: "Recebido" },
    {
      nome: "Mariana Lopez",
      valor: 375,
      data: "2023-05-15",
      status: "Pendente",
    },
    { nome: "João Mendez", valor: 400, data: "2023-05-18", status: "Recebido" },
    {
      nome: "Carlos Silva",
      valor: 300,
      data: "2023-05-20",
      status: "Pendente",
    },
  ];

  const navigate = useNavigate();

  useEffect(() => {
    const ags = JSON.parse(localStorage.getItem("agendamentos") || "[]");
    setAgendamentos(ags);
    const hist = JSON.parse(
      localStorage.getItem("historicoAgendamentos") || "{}",
    );
    setHistoricoAgendamentos(hist);
  }, []);

  const today = new Date();
  const agendamentosHoje = (agendamentos || []).filter((a) => {
    if (!a || !a.selectedDate) return false;
    const data = new Date(a.selectedDate);
    return (
      data.getFullYear() === today.getFullYear() &&
      data.getMonth() === today.getMonth() &&
      data.getDate() === today.getDate()
    );
  });
  const agendamentosFuturos = (agendamentos || [])
    .filter((a) => {
      if (!a || !a.selectedDate) return false;
      const data = new Date(a.selectedDate);
      // Considera hoje e datas futuras
      return (
        data >= new Date(today.getFullYear(), today.getMonth(), today.getDate())
      );
    })
    .sort(
      (a, b) =>
        new Date(a.selectedDate).getTime() - new Date(b.selectedDate).getTime(),
    );

  const { start: weekStart, end: weekEnd } = getWeekRange(today);
  const weekDaysDates = getWeekDays(today);
  const monthDays = getMonthDays(today);
  function formatDatePtBR(date: Date) {
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  // Encontrar próxima sessão (Pendente ou Realizado, data futura mais próxima)
  const allAgs: any[] = Object.values(historicoAgendamentos).flat();
  const proximaSessao = allAgs
    .filter(
      (ag) =>
        ag.status !== "Cancelado" &&
        ag.selectedDate &&
        new Date(ag.selectedDate) >= today,
    )
    .sort(
      (a, b) =>
        new Date(a.selectedDate).getTime() - new Date(b.selectedDate).getTime(),
    )[0];

  return (
    <div className="flex flex-1 flex-col space-y-4 p-4 lg:p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl lg:text-2xl font-bold text-foreground">
          Painel de Controle
        </h1>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section - Calendar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Calendar Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base lg:text-lg font-semibold text-foreground">
                Agenda
              </h2>
              <p className="text-xs text-muted-foreground">
                {weekStart.getDate()} - {weekEnd.getDate()}{" "}
                {weekEnd.toLocaleDateString("pt-BR", { month: "long" })},{" "}
                {weekEnd.getFullYear()}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant={view === "dia" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("dia")}
              >
                Dia
              </Button>
              <Button
                variant={view === "semana" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("semana")}
              >
                Semana
              </Button>
              <Button
                variant={view === "mes" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("mes")}
              >
                Mês
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-4 lg:p-6">
              {view === "dia" && (
                <div className="grid grid-cols-1 gap-4 justify-center">
                  <div className="text-center text-lg font-semibold mb-2 text-foreground">
                    Marcações de hoje
                  </div>
                  {agendamentosHoje.length === 0 ? (
                    <p className="text-muted-foreground text-center">
                      Sem marcações para hoje.
                    </p>
                  ) : (
                    agendamentosHoje.map((a, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="text-lg font-semibold text-foreground">
                          {a.selectedTime}
                        </div>
                        <div className="text-xs lg:text-sm bg-primary text-primary-foreground px-3 py-1 rounded-full font-medium">
                          {a.firstName} {a.lastName}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
              {view === "semana" && (
                <div className="overflow-x-auto pb-4">
                  <div className="grid grid-cols-7 gap-2 lg:gap-4 min-w-[700px] lg:min-w-0">
                    {weekDays.map((day, index) => {
                      const dateObj = weekDaysDates[index];
                      const agds = (agendamentos || []).filter((a) => {
                        if (!a || !a.selectedDate) return false;
                        const data = new Date(a.selectedDate);
                        return (
                          data.getFullYear() === dateObj.getFullYear() &&
                          data.getMonth() === dateObj.getMonth() &&
                          data.getDate() === dateObj.getDate()
                        );
                      });
                      const isToday =
                        new Date().toDateString() === dateObj.toDateString();
                      return (
                        <div
                          key={day}
                          className={cn(
                            "text-center p-2 rounded-lg transition-colors",
                            isToday
                              ? "bg-primary/10 ring-1 ring-primary/30"
                              : "",
                          )}
                        >
                          <div className="text-xs font-medium text-muted-foreground mb-1">
                            {day}
                          </div>
                          <div
                            className={cn(
                              "text-lg font-bold mb-2",
                              isToday ? "text-primary" : "text-foreground",
                            )}
                          >
                            {dateObj.getDate()}
                          </div>
                          <div className="space-y-1">
                            {agds.length === 0 ? (
                              <div className="text-[10px] text-muted-foreground opacity-50">
                                —
                              </div>
                            ) : (
                              agds.map((a, i) => (
                                <div
                                  key={i}
                                  className="text-[10px] bg-yellow-500 text-black px-1 py-0.5 rounded font-bold truncate"
                                  title={`${a.selectedTime} - ${a.firstName}`}
                                >
                                  {a.selectedTime}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {view === "mes" && (
                <div className="overflow-x-auto pb-4">
                  <div className="text-center text-lg font-semibold mb-4 text-foreground">
                    Marcações do mês
                  </div>
                  <div className="grid grid-cols-5 gap-2 lg:gap-4 min-w-[600px] lg:min-w-0">
                    {monthDays.map((dateObj, i) => {
                      const agds = (agendamentos || []).filter((a) => {
                        if (!a || !a.selectedDate) return false;
                        const data = new Date(a.selectedDate);
                        return (
                          data.getFullYear() === dateObj.getFullYear() &&
                          data.getMonth() === dateObj.getMonth() &&
                          data.getDate() === dateObj.getDate()
                        );
                      });
                      return (
                        <div
                          key={i}
                          className="text-center p-2 border border-border/50 rounded hover:bg-muted/30 transition-colors"
                        >
                          <div className="text-[10px] font-medium text-muted-foreground mb-1">
                            {String(dateObj.getDate()).padStart(2, "0")}
                          </div>
                          <div className="text-base font-semibold text-foreground mb-1">
                            {dateObj.getDate()}
                          </div>
                          <div className="flex flex-wrap gap-1 justify-center">
                            {agds.length > 0 && (
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Next Sessions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Próximas Sessões
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {agendamentosFuturos.length === 0 ? (
                <p className="text-muted-foreground">
                  Nenhuma sessão futura agendada.
                </p>
              ) : (
                agendamentosFuturos.map((a, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>
                          {a.firstName?.[0]}
                          {a.lastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {a.firstName} {a.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {a.selectedDate
                            ? new Date(a.selectedDate).toLocaleDateString(
                                "pt-BR",
                              )
                            : ""}{" "}
                          {a.selectedTime}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Recent Clients */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-foreground">
                Clientes Recentes
              </CardTitle>
              <Dialog
                open={showClientsDialog}
                onOpenChange={setShowClientsDialog}
              >
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowClientsDialog(true)}
                  >
                    Ver Todos
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Todos os Clientes</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                    {recentClients.map((client, index) => (
                      <div
                        key={index}
                        className="flex flex-col sm:grid sm:grid-cols-5 gap-4 text-sm items-start sm:items-center border-b pb-4 sm:pb-2"
                      >
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {client.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-foreground font-medium">
                            {client.name}
                          </span>
                        </div>
                        <span className="text-muted-foreground truncate w-full sm:w-auto">
                          {client.email}
                        </span>
                        <div className="flex sm:block gap-2">
                          <span className="text-xs text-muted-foreground sm:text-sm">
                            Última: {client.lastSession}
                          </span>
                        </div>
                        <div className="flex sm:block gap-2">
                          <span className="text-xs text-muted-foreground sm:text-sm">
                            Próxima: {client.nextSession}
                          </span>
                        </div>
                        <Select
                          value={clientStatuses[index]}
                          onValueChange={(val) => {
                            setClientStatuses((statuses) =>
                              statuses.map((s, i) => (i === index ? val : s)),
                            );
                          }}
                        >
                          <SelectTrigger
                            className={cn(
                              "w-full sm:w-auto h-8",
                              clientStatuses[index] === "Ativo"
                                ? "bg-yellow-500 text-black font-semibold"
                                : clientStatuses[index] === "Pendente"
                                  ? "bg-muted text-white font-semibold"
                                  : "bg-red-500 text-white font-semibold",
                            )}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Ativo">Ativo</SelectItem>
                            <SelectItem value="Pendente">Pendente</SelectItem>
                            <SelectItem value="Cancelado">Cancelado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    ))}
                  </div>
                  <DialogClose asChild>
                    <Button variant="outline" className="mt-4 w-full">
                      Fechar
                    </Button>
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentClients.map((client, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:grid sm:grid-cols-5 gap-4 text-sm items-start sm:items-center border-b sm:border-none pb-4 sm:pb-0"
                  >
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {client.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-foreground font-medium">
                        {client.name}
                      </span>
                    </div>
                    <span className="text-muted-foreground truncate w-full sm:w-auto hidden md:block">
                      {client.email}
                    </span>
                    <span className="text-muted-foreground hidden lg:block">
                      {client.lastSession}
                    </span>
                    <span className="text-muted-foreground hidden lg:block">
                      {client.nextSession}
                    </span>
                    <Select
                      value={clientStatuses[index]}
                      onValueChange={(val) => {
                        setClientStatuses((statuses) =>
                          statuses.map((s, i) => (i === index ? val : s)),
                        );
                      }}
                    >
                      <SelectTrigger
                        className={cn(
                          "w-full sm:w-auto h-8",
                          clientStatuses[index] === "Ativo"
                            ? "bg-yellow-500 text-black font-semibold"
                            : clientStatuses[index] === "Pendente"
                              ? "bg-muted text-white font-semibold"
                              : "bg-red-500 text-white font-semibold",
                        )}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ativo">Ativo</SelectItem>
                        <SelectItem value="Pendente">Pendente</SelectItem>
                        <SelectItem value="Cancelado">Cancelado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
              <Dialog
                open={showClientDialog}
                onOpenChange={setShowClientDialog}
              >
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Histórico de Agendamentos</DialogTitle>
                  </DialogHeader>
                  {selectedClient && (
                    <div className="space-y-2">
                      <div>
                        <strong>Nome:</strong> {selectedClient.name}
                      </div>
                      <div>
                        <strong>Email:</strong> {selectedClient.email}
                      </div>
                      <div>
                        <strong>Status:</strong> {selectedClient.status}
                      </div>
                      <div>
                        <strong>Última Sessão:</strong>{" "}
                        {selectedClient.lastSession}
                      </div>
                      <div>
                        <strong>Próxima Sessão:</strong>{" "}
                        {selectedClient.nextSession}
                      </div>
                      {/* Quadro Próxima Sessão do Cliente */}
                      {(() => {
                        const ags =
                          historicoAgendamentos[selectedClient.email] || [];
                        const prox = ags
                          .filter(
                            (ag) =>
                              ag.status !== "Cancelado" &&
                              ag.selectedDate &&
                              new Date(ag.selectedDate) >= new Date(),
                          )
                          .sort(
                            (a, b) =>
                              new Date(a.selectedDate).getTime() -
                              new Date(b.selectedDate).getTime(),
                          )[0];
                        setProximaSessaoCliente(prox);
                        return prox ? (
                          <Card className="mb-4 mt-4">
                            <CardHeader>
                              <CardTitle>Próxima Sessão</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex flex-col items-center space-y-4">
                                <div className="w-full bg-muted/70 rounded-lg p-6 text-center mb-4">
                                  <div className="text-4xl font-bold text-yellow-500">
                                    {new Date(prox.selectedDate).getDate()}
                                  </div>
                                  <div className="text-lg text-muted-foreground mb-2">
                                    {new Date(
                                      prox.selectedDate,
                                    ).toLocaleDateString("pt-BR", {
                                      month: "long",
                                    })}
                                  </div>
                                  <div className="text-md font-bold text-foreground mb-1">
                                    {prox.selectedTime} -{" "}
                                    {prox.tattooStyle || "Sessão"}
                                  </div>
                                </div>
                                <Button
                                  className="w-full"
                                  variant="outline"
                                  onClick={() => {
                                    setShowRescheduleDialogCliente(true);
                                    setRescheduleDateCliente(
                                      prox.selectedDate?.slice(0, 10) || "",
                                    );
                                    setRescheduleTimeCliente(
                                      prox.selectedTime || "",
                                    );
                                  }}
                                >
                                  Reagendar
                                </Button>
                                <Button
                                  className="w-full"
                                  variant="outline"
                                  onClick={() => {
                                    // Cancelar sessão
                                    const hist = { ...historicoAgendamentos };
                                    const idx = hist[
                                      selectedClient.email
                                    ].findIndex(
                                      (ag) =>
                                        ag.selectedDate === prox.selectedDate &&
                                        ag.selectedTime === prox.selectedTime,
                                    );
                                    if (idx !== -1) {
                                      hist[selectedClient.email][idx].status =
                                        "Cancelado";
                                      setHistoricoAgendamentos(hist);
                                      localStorage.setItem(
                                        "historicoAgendamentos",
                                        JSON.stringify(hist),
                                      );
                                      reloadHistoricoCliente(
                                        setHistoricoAgendamentos,
                                      );
                                    }
                                  }}
                                >
                                  Cancelar
                                </Button>
                              </div>
                              {/* Dialog de reagendamento */}
                              <Dialog
                                open={showRescheduleDialogCliente}
                                onOpenChange={setShowRescheduleDialogCliente}
                              >
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Reagendar Sessão</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-2">
                                    <Label>Nova Data</Label>
                                    <Input
                                      type="date"
                                      value={rescheduleDateCliente}
                                      onChange={(e) =>
                                        setRescheduleDateCliente(e.target.value)
                                      }
                                    />
                                    <Label>Novo Horário</Label>
                                    <Input
                                      type="time"
                                      value={rescheduleTimeCliente}
                                      onChange={(e) =>
                                        setRescheduleTimeCliente(e.target.value)
                                      }
                                    />
                                  </div>
                                  <Button
                                    className="w-full mt-4"
                                    onClick={() => {
                                      // Atualizar data/hora da sessão
                                      const hist = { ...historicoAgendamentos };
                                      const idx = hist[
                                        selectedClient.email
                                      ].findIndex(
                                        (ag) =>
                                          ag.selectedDate ===
                                            prox.selectedDate &&
                                          ag.selectedTime === prox.selectedTime,
                                      );
                                      if (idx !== -1) {
                                        hist[selectedClient.email][
                                          idx
                                        ].selectedDate = rescheduleDateCliente;
                                        hist[selectedClient.email][
                                          idx
                                        ].selectedTime = rescheduleTimeCliente;
                                        setHistoricoAgendamentos(hist);
                                        localStorage.setItem(
                                          "historicoAgendamentos",
                                          JSON.stringify(hist),
                                        );
                                        setShowRescheduleDialogCliente(false);
                                        reloadHistoricoCliente(
                                          setHistoricoAgendamentos,
                                        );
                                      }
                                    }}
                                  >
                                    Salvar
                                  </Button>
                                </DialogContent>
                              </Dialog>
                            </CardContent>
                          </Card>
                        ) : null;
                      })()}
                      {/* Fim do quadro próxima sessão do cliente */}
                      <div className="mt-4">
                        <strong>Histórico de Marcações:</strong>
                        {historicoAgendamentos[selectedClient.email] &&
                        historicoAgendamentos[selectedClient.email].length >
                          0 ? (
                          <div className="space-y-2 mt-2">
                            {historicoAgendamentos[selectedClient.email].map(
                              (ag, idx) => (
                                <div
                                  key={idx}
                                  className="flex flex-col md:flex-row md:items-center md:space-x-4 border-b pb-2"
                                >
                                  <span className="text-sm">
                                    {ag.selectedDate
                                      ? new Date(
                                          ag.selectedDate,
                                        ).toLocaleDateString("pt-BR")
                                      : ""}{" "}
                                    {ag.selectedTime}
                                  </span>
                                  <span className="text-sm">
                                    {ag.tattooStyle}
                                  </span>
                                  <span className="text-sm">
                                    {ag.tattooDescription}
                                  </span>
                                  <Select
                                    value={ag.status}
                                    onValueChange={(val) => {
                                      const hist = { ...historicoAgendamentos };
                                      hist[selectedClient.email][idx].status =
                                        val;
                                      setHistoricoAgendamentos(hist);
                                      localStorage.setItem(
                                        "historicoAgendamentos",
                                        JSON.stringify(hist),
                                      );
                                    }}
                                  >
                                    <SelectTrigger
                                      className={
                                        ag.status === "Realizado"
                                          ? "bg-green-500 text-white font-semibold rounded px-4 py-1"
                                          : ag.status === "Pendente"
                                            ? "bg-yellow-500 text-black font-semibold rounded px-4 py-1"
                                            : "bg-red-500 text-white font-semibold rounded px-4 py-1"
                                      }
                                    >
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Pendente">
                                        Pendente
                                      </SelectItem>
                                      <SelectItem value="Realizado">
                                        Realizado
                                      </SelectItem>
                                      <SelectItem value="Cancelado">
                                        Cancelado
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              ),
                            )}
                          </div>
                        ) : (
                          <div className="text-xs text-muted-foreground mt-2">
                            Nenhuma marcação encontrada.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  <DialogClose asChild>
                    <Button variant="outline" className="mt-4 w-full">
                      Fechar
                    </Button>
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Notes */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Notas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">
                  Moção para cliente Rosa
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Procurar referências de peônias e crisântemos para tatuagem
                  Orientalizada estilo...
                </p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">
                  Técnica de sombreamento
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Testar nova técnica de sombreamento para tatuagens
                  femininas...
                </p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground">Descrição</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Começar sessões para conversão da tatuagem masculina da Isa...
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Stock */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-2">
              <CardTitle className="text-foreground">Estoque</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/estoque")}
              >
                Gerenciar
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {stockItems.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-foreground">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.level}%
                    </span>
                  </div>
                  <Progress value={item.level} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Pagamento</CardTitle>
              <div className="text-muted-foreground text-sm">Maio 2023</div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end mb-4">
                <div className="text-3xl font-bold text-yellow-500">
                  € 4.850
                </div>
                <div className="text-2xl font-bold text-muted-foreground">
                  € 1.200
                </div>
                <div className="text-2xl font-bold text-foreground">
                  € 6.050
                </div>
              </div>
              <div className="flex justify-between items-end mb-2">
                <div className="text-xs text-muted-foreground">Recebido</div>
                <div className="text-xs text-muted-foreground">Pendente</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between">
                  <span>Ana Silva</span>
                  <span>€ 250</span>
                </div>
                <div className="flex justify-between">
                  <span>Pedro Costa</span>
                  <span>€ 180</span>
                </div>
                <div className="flex justify-between">
                  <span>Mariana Lopez</span>
                  <span>€ 375</span>
                </div>
              </div>
              <Dialog
                open={showPagamentosDialog}
                onOpenChange={setShowPagamentosDialog}
              >
                <DialogTrigger asChild>
                  <Button
                    className="w-full bg-yellow-500 text-black font-semibold"
                    onClick={() => setShowPagamentosDialog(true)}
                  >
                    Ver Todos
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Lista de Pagamentos</DialogTitle>
                  </DialogHeader>
                  <div className="max-h-[60vh] overflow-y-auto space-y-2 mt-2">
                    {pagamentosExemplo.map((p, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center border-b pb-1"
                      >
                        <div>
                          <div className="font-semibold">{p.nome}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(p.data).toLocaleDateString("pt-BR")}
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-bold">€ {p.valor}</span>
                          <span
                            className={
                              p.status === "Recebido"
                                ? "text-green-600 text-xs"
                                : "text-yellow-600 text-xs"
                            }
                          >
                            {p.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <DialogClose asChild>
                    <Button variant="outline" className="mt-4 w-full">
                      Fechar
                    </Button>
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
