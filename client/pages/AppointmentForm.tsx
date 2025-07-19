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
import { useState } from "react";

const tattooers = [
  {
    id: 1,
    name: "Carlos Silva",
    specialty: "Realismo",
    rating: 4.9,
    price: "R$ 150/h",
    avatar: "/placeholder.svg",
    available: true,
  },
  {
    id: 2,
    name: "Ana Paula",
    specialty: "Minimalista",
    rating: 4.8,
    price: "R$ 120/h",
    avatar: "/placeholder.svg",
    available: true,
  },
  {
    id: 3,
    name: "Rafael Costa",
    specialty: "Oriental",
    rating: 4.7,
    price: "R$ 140/h",
    avatar: "/placeholder.svg",
    available: false,
  },
  {
    id: 4,
    name: "Marina Santos",
    specialty: "Old School",
    rating: 4.8,
    price: "R$ 130/h",
    avatar: "/placeholder.svg",
    available: true,
  },
];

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

  const handleNext = () => {
    setFormStep(formStep + 1);
  };

  const handlePrevious = () => {
    setFormStep(formStep - 1);
  };

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Agendar Sessão de Tatuagem
          </h1>
          <p className="text-muted-foreground">
            Preencha os dados para agendar sua sessão
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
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
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Sobrenome</Label>
                      <Input
                        id="lastName"
                        placeholder="Seu sobrenome"
                        className="bg-input border-border"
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
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        placeholder="(11) 99999-9999"
                        className="bg-input border-border"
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
                    />
                  </div>
                  <div className="space-y-3">
                    <Label>Você já fez tatuagem antes?</Label>
                    <RadioGroup defaultValue="no">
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
                    <Checkbox id="terms" />
                    <Label htmlFor="terms" className="text-sm">
                      Concordo com os{" "}
                      <span className="text-primary">termos de serviço</span> e{" "}
                      <span className="text-primary">
                        política de privacidade
                      </span>
                    </Label>
                  </div>
                </div>
              )}

              {/* Step 2: Select Tattooer and Date */}
              {formStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <Label>Escolha seu Tatuador</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tattooers.map((tattooer) => (
                        <div
                          key={tattooer.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedTattooer === tattooer.name
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50"
                          } ${!tattooer.available ? "opacity-50" : ""}`}
                          onClick={() =>
                            tattooer.available &&
                            setSelectedTattooer(tattooer.name)
                          }
                        >
                          <div className="flex items-center space-x-3">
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
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">
                                {tattooer.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {tattooer.specialty}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <div className="flex items-center space-x-1">
                                  <Star className="h-3 w-3 fill-primary text-primary" />
                                  <span className="text-xs text-muted-foreground">
                                    {tattooer.rating}
                                  </span>
                                </div>
                                <span className="text-sm font-medium text-primary">
                                  {tattooer.price}
                                </span>
                              </div>
                            </div>
                            {!tattooer.available && (
                              <Badge variant="secondary">Indisponível</Badge>
                            )}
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
                      <Select>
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
                      <Select>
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
                      <Select>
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
                      <Select>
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
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="references">Referências (opcional)</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <p className="text-muted-foreground">
                        Arraste imagens aqui ou clique para enviar
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG até 10MB
                      </p>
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
                        <span className="text-foreground">João Silva</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tatuador:</span>
                        <span className="text-foreground">
                          {selectedTattooer}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Data:</span>
                        <span className="text-foreground">
                          {selectedDate?.toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Horário:</span>
                        <span className="text-foreground">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duração:</span>
                        <span className="text-foreground">3 horas</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between font-semibold">
                        <span className="text-foreground">Total:</span>
                        <span className="text-primary">R$ 450,00</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label>Forma de Pagamento</Label>
                    <RadioGroup defaultValue="card">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card">Cartão de Crédito/Débito</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pix" id="pix" />
                        <Label htmlFor="pix">PIX</Label>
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
                  <Button onClick={handleNext}>Próximo</Button>
                ) : (
                  <Button>Confirmar Agendamento</Button>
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
                    Tatuagem Studio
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
              <Button variant="outline" className="w-full">
                Chat Online
              </Button>
              <Button variant="outline" className="w-full">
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
