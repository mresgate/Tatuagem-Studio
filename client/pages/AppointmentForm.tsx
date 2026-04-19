import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  FileText,
  CreditCard,
  Check,
  Star,
  MapPin,
} from "lucide-react";
import { useState, useEffect, DragEvent } from "react";
import { getTattooArtists, TattooArtist } from "../lib/tattooArtists";

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

const bodyParts = [
  "Braço",
  "Perna",
  "Costas",
  "Peito",
  "Ombro",
  "Pulso",
  "Tornozelo",
  "Pescoço",
  "Mão",
  "Pé",
];

const tattooStyles = [
  "Realismo",
  "Minimalista",
  "Old School",
  "Oriental",
  "Geométrico",
  "Aquarela",
  "Tribal",
  "Blackwork",
];

export default function AppointmentForm() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedTattooer, setSelectedTattooer] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formStep, setFormStep] = useState(1);
  const [tattooers, setTattooers] = useState<TattooArtist[]>([]);
  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [age, setAge] = useState<string>("");
  const [ageError, setAgeError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tattooExperience, setTattooExperience] = useState("no");
  const [tattooStyle, setTattooStyle] = useState("");
  const [bodyPart, setBodyPart] = useState("");
  const [tattooSize, setTattooSize] = useState("");
  const [tattooDuration, setTattooDuration] = useState("");
  const [tattooDescription, setTattooDescription] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");

  useEffect(() => {
    setTattooers(getTattooArtists());
  }, []);

  const handleNext = () => {
    setFormStep(formStep + 1);
  };

  const handlePrevious = () => {
    setFormStep(formStep - 1);
  };

  // Função para lidar com seleção de arquivos
  const handleReferenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setReferenceFiles((prev) => [...prev, ...filesArray]);
    }
  };

  // Função para lidar com drag and drop
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      const filesArray = Array.from(e.dataTransfer.files).filter((file) =>
        ["image/png", "image/jpeg"].includes(file.type)
      );
      setReferenceFiles((prev) => [...prev, ...filesArray]);
    }
  };

  const handleRemoveReference = (index: number) => {
    setReferenceFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConfirm = () => {
    const agendamento = {
      firstName,
      lastName,
      email,
      phone,
      age,
      tattooExperience,
      selectedTattooer,
      selectedDate: selectedDate ? selectedDate.toISOString() : null,
      selectedTime,
      tattooStyle,
      bodyPart,
      tattooSize,
      tattooDuration,
      tattooDescription,
      referenceFiles: referenceFiles.map(f => f.name),
      paymentMethod,
      status: 'Pendente',
    };
    // Histórico por cliente (agrupado por email)
    const historico = JSON.parse(localStorage.getItem('historicoAgendamentos') || '{}');
    if (!historico[email]) historico[email] = [];
    historico[email].push(agendamento);
    localStorage.setItem('historicoAgendamentos', JSON.stringify(historico));
    // Limpar formulário (opcional)
    setFirstName(""); setLastName(""); setEmail(""); setPhone(""); setAge(""); setTattooExperience("no"); setSelectedTattooer(""); setSelectedDate(new Date()); setSelectedTime(""); setTattooStyle(""); setBodyPart(""); setTattooSize(""); setTattooDuration(""); setTattooDescription(""); setReferenceFiles([]); setPaymentMethod("card"); setFormStep(1);
  };

  return (
    <div className="flex flex-1 flex-col space-y-4 p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-xl lg:text-2xl font-bold text-foreground truncate" style={{ fontFamily: 'Lobster, cursive' }}>
            Agendar Sessão
          </h1>
          <p className="text-sm text-muted-foreground">
            Preencha os dados para agendar
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1 shrink-0">
          Etapa {formStep} de 4
        </Badge>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${(formStep / 4) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                {formStep === 1 && (
                  <>
                    <User className="h-5 w-5 mr-2 text-primary" />
                    Informações Pessoais
                  </>
                )}
                {formStep === 2 && (
                  <>
                    <CalendarIcon className="h-5 w-5 mr-2 text-primary" />
                    Selecionar Tatuador e Data
                  </>
                )}
                {formStep === 3 && (
                  <>
                    <FileText className="h-5 w-5 mr-2 text-primary" />
                    Detalhes da Tatuagem
                  </>
                )}
                {formStep === 4 && (
                  <>
                    <CreditCard className="h-5 w-5 mr-2 text-primary" />
                    Confirmação e Pagamento
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Personal Information */}
              {formStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nome</Label>
                      <Input
                        id="firstName"
                        placeholder="Seu nome"
                        className="bg-input border-border"
                        value={firstName}
                        onChange={e => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Sobrenome</Label>
                      <Input
                        id="lastName"
                        placeholder="Seu sobrenome"
                        className="bg-input border-border"
                        value={lastName}
                        onChange={e => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        className="bg-input border-border"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        placeholder="(11) 99999-9999"
                        className="bg-input border-border"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Idade</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="18+"
                      className="bg-input border-border"
                      value={age}
                      min={1}
                      onChange={e => {
                        setAge(e.target.value);
                        if (e.target.value && Number(e.target.value) < 18) {
                          setAgeError("É necessário ter 18 anos ou mais para agendar.");
                        } else {
                          setAgeError("");
                        }
                      }}
                    />
                  </div>
                  {ageError && (
                    <p className="text-xs text-red-500 mt-1">{ageError}</p>
                  )}
                  <div className="space-y-3">
                    <Label>Você já fez tatuagem antes?</Label>
                    <RadioGroup value={tattooExperience} onValueChange={setTattooExperience}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="tattoo-yes" />
                        <Label htmlFor="tattoo-yes">
                          Sim, já tenho tatuagens
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="tattoo-no" />
                        <Label htmlFor="tattoo-no">
                          Não, será minha primeira
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" checked={termsAccepted} onCheckedChange={val => setTermsAccepted(val === true)} />
                    <Label htmlFor="terms" className="text-sm">
                      Concordo com os <span className="font-bold">termos de serviço</span> e <span className="font-bold">política de privacidade</span>
                    </Label>
                  </div>
                </div>
              )}

              {/* Step 2: Select Tattooer and Date */}
              {formStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <Label>Escolha sua Tatuadora</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tattooers.map((tattooer) => (
                        <div
                          key={tattooer.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedTattooer === tattooer.name
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => setSelectedTattooer(tattooer.name)}
                        >
                          <Avatar>
                            <AvatarImage src={tattooer.avatar} alt={tattooer.name} />
                            <AvatarFallback>
                              {tattooer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{tattooer.name}</h3>
                            <p className="text-sm text-muted-foreground">{tattooer.specialty}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Selecione a Data</Label>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Horário Disponível</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={
                              selectedTime === time ? "default" : "outline"
                            }
                            className="h-12"
                            onClick={() => setSelectedTime(time)}
                          >
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Tattoo Details */}
              {formStep === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Estilo da Tatuagem</Label>
                      <Select value={tattooStyle} onValueChange={setTattooStyle}>
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Selecione o estilo" />
                        </SelectTrigger>
                        <SelectContent>
                          {tattooStyles.map((style) => (
                            <SelectItem key={style} value={style}>
                              {style}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Parte do Corpo</Label>
                      <Select value={bodyPart} onValueChange={setBodyPart}>
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Onde será a tatuagem?" />
                        </SelectTrigger>
                        <SelectContent>
                          {bodyParts.map((part) => (
                            <SelectItem key={part} value={part}>
                              {part}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Tamanho Aproximado</Label>
                      <Select value={tattooSize} onValueChange={setTattooSize}>
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Tamanho" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">
                            Pequena (até 5cm)
                          </SelectItem>
                          <SelectItem value="medium">Média (5-15cm)</SelectItem>
                          <SelectItem value="large">
                            Grande (15-30cm)
                          </SelectItem>
                          <SelectItem value="xlarge">
                            Muito Grande (30cm+)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Duração Estimada</Label>
                      <Select value={tattooDuration} onValueChange={setTattooDuration}>
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Tempo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1h">1 hora</SelectItem>
                          <SelectItem value="2h">2 horas</SelectItem>
                          <SelectItem value="3h">3 horas</SelectItem>
                          <SelectItem value="4h">4 horas</SelectItem>
                          <SelectItem value="5h+">5+ horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição da Tatuagem</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva sua ideia de tatuagem em detalhes..."
                      className="bg-input border-border min-h-[100px]"
                      value={tattooDescription}
                      onChange={e => setTattooDescription(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="references">Referências (opcional)</Label>
                    <input
                      id="references"
                      type="file"
                      accept="image/png, image/jpeg"
                      className="hidden"
                      multiple
                      onChange={handleReferenceChange}
                    />
                    <div
                      className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer min-h-[120px] flex flex-col items-center justify-center"
                      onClick={() => document.getElementById('references')?.click()}
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      {referenceFiles.length === 0 ? (
                        <>
                          <p className="text-muted-foreground">
                            Arraste imagens aqui ou clique para enviar
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            PNG, JPG até 10MB
                          </p>
                        </>
                      ) : (
                        <div className="flex flex-wrap gap-4 justify-center">
                          {referenceFiles.map((file, idx) => (
                            <div key={idx} className="relative group">
                              <img
                                src={URL.createObjectURL(file)}
                                alt={file.name}
                                className="w-20 h-20 object-cover rounded shadow border"
                              />
                              <button
                                type="button"
                                className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-80 group-hover:opacity-100"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveReference(idx);
                                }}
                                title="Remover"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {formStep === 4 && (
                <div className="space-y-6">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h3 className="font-semibold text-foreground mb-3">
                      Resumo do Agendamento
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cliente:</span>
                        <span className="text-foreground">{firstName} {lastName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:</span>
                        <span className="text-foreground">{email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Telefone:</span>
                        <span className="text-foreground">{phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Idade:</span>
                        <span className="text-foreground">{age}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tatuador(a):</span>
                        <span className="text-foreground">{selectedTattooer}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Data:</span>
                        <span className="text-foreground">{selectedDate?.toLocaleDateString("pt-BR")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Horário:</span>
                        <span className="text-foreground">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Estilo:</span>
                        <span className="text-foreground">{tattooStyle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Parte do Corpo:</span>
                        <span className="text-foreground">{bodyPart}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tamanho:</span>
                        <span className="text-foreground">{tattooSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duração:</span>
                        <span className="text-foreground">{tattooDuration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Descrição:</span>
                        <span className="text-foreground">{tattooDescription}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Referências:</span>
                        <span className="text-foreground">
                          {referenceFiles.length > 0 ? referenceFiles.map(f => f.name).join(", ") : "Nenhuma"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Forma de Pagamento:</span>
                        <span className="text-foreground">
                          {paymentMethod === "card" && "Cartão de Crédito/Débito"}
                          {paymentMethod === "mbway" && "MBWay"}
                          {paymentMethod === "cash" && "Dinheiro (no local)"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label>Forma de Pagamento</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card">Cartão de Crédito/Débito</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mbway" id="mbway" />
                        <Label htmlFor="mbway">MBWay</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cash" id="cash" />
                        <Label htmlFor="cash">Dinheiro (no local)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <div className="text-sm">
                        <p className="text-foreground font-medium">
                          Política de Agendamento
                        </p>
                        <p className="text-muted-foreground mt-1">
                          • Cancelamentos até 24h antes são gratuitos
                          <br />
                          • Reagendamentos são permitidos uma vez
                          <br />• Chegada com mais de 15min de atraso pode
                          resultar em reagendamento
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={formStep === 1}
                >
                  Anterior
                </Button>
                {formStep < 4 ? (
                  <Button onClick={handleNext} disabled={formStep === 1 && (!termsAccepted || !age || Number(age) < 18)}>
                    Próximo
                  </Button>
                ) : (
                  <Button onClick={handleConfirm}>Confirmar Agendamento</Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Studio Info */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Informações do Estúdio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Tattoo Artist Agendor
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Rua das Artes, 123
                    <br />
                    Vila Madalena, São Paulo - SP
                    <br />
                    CEP: 05406-040
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Horário de Funcionamento
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Seg-Sex: 9h às 18h
                    <br />
                    Sáb: 9h às 15h
                    <br />
                    Dom: Fechado
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Help */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Precisa de Ajuda?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Nossa equipe está aqui para ajudar você.
              </p>
              <Button variant="outline" className="w-full" onClick={() => window.location.href = "/chat-online"}>
                Chat Online
              </Button>
              <Button variant="outline" className="w-full" onClick={() => window.open("https://wa.me/5511999999999", "_blank") }>
                WhatsApp
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Telefone: (11) 9999-9999
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
