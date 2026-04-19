# Kit de Portfólio - Tatuagem Studio Lisbon

## Título de Impacto
**InkFlow: Onde a Arte Encontra a Tecnologia**

## Elevator Pitch
Plataforma full-stack que revoluciona a gestão de estúdios de tatuagem, combinando um dashboard administrativo poderoso com uma experiência cliente imersiva. Sistema completo que automatiza agendamentos, gestão de clientes e pagamentos, permitindo que as tatuadoras se foquem na arte.

## Stack Tecnológica

### Frontend
- **React 18** + **TypeScript** - Interface moderna e type-safe
- **TailwindCSS 3** - Design system responsivo e customizável
- **Radix UI** - Componentes acessíveis e prontos para produção
- **Framer Motion** - Animações fluidas e transições elegantes
- **React Router 6** - Sistema de rotas SPA robusto
- **Three.js** + **React Three Fiber** - Experiências 3D imersivas na galeria
- **TanStack Query** - Gestão de estado e cache de dados eficiente
- **React Hook Form** + **Zod** - Formulários validados e type-safe

### Backend
- **Node.js** + **Express** - API RESTful escalável
- **TypeScript** - Type safety em todo o stack
- **CORS** - Integração segura entre frontend e backend

### DevOps & Tooling
- **Vite** - Build tool ultra-rápido com HMR
- **Vitest** - Suite de testes moderna e rápida
- **ESLint** + **Prettier** - Code quality e formatação consistente

## Funcionalidades Chave

### 1. Dashboard Administrativo Multi-View
- Agenda com visualização diária, semanal e mensal
- Gestão completa de clientes com histórico de sessões e observações
- Sistema de notas por cliente para tracking personalizado
- Controle de estoque com alertas automáticos de baixo nível
- Estatísticas em tempo real de faturamento e agendamentos

### 2. Sistema de Agendamentos Inteligente
- Formulário de marcação com seleção de tatuadora, data e estilo
- Validação de disponibilidade em tempo real
- Upload de imagens de referência
- Sistema de reagendamento e cancelamento com histórico completo
- Integração com pagamentos (Stripe/MBWay) para caução online

### 3. Galeria de Trabalhos 3D Interativa
- Visualização de tatuagens em ambiente 3D rotativo
- Filtros avançados por estilo, zona do corpo, cor e tamanho
- Efeito hover com versões "antes e depois"
- Apresentação das tatuadoras com bio e portfólio pessoal

### 4. Área do Cliente Integrada
- Histórico completo de sessões e faturas
- Chat direto com tatuadoras
- Sistema de fidelização com pontos por sessão
- Acompanhamento de próximos agendamentos

## Código de Exemplo

### Componente de Card de Trabalho em Destaque (HomePage.tsx)

Este componente demonstra a elegância do React com TypeScript, usando TailwindCSS para styling e Radix UI para componentes acessíveis:

```tsx
{featuredWorks.map((work) => (
  <div
    key={work.id}
    className="group relative overflow-hidden rounded-lg bg-muted/50 aspect-square"
  >
    <img
      src={work.image}
      alt={work.title}
      className="w-full h-full object-cover transition-transform group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-4">
      <h3 className="text-white font-semibold text-sm mb-1">
        {work.title}
      </h3>
      <p className="text-white/80 text-xs mb-2">
        Por {work.artist}
      </p>
      <div className="flex items-center justify-between">
        <Badge className="bg-primary text-primary-foreground">
          {work.style}
        </Badge>
        <span className="text-white/80 text-xs">
          {work.duration} • {work.price}
        </span>
      </div>
    </div>
  </div>
))}
```

**Por que este código é interessante:**
- **Type Safety**: TypeScript garante que `work.id`, `work.title`, etc. existem
- **TailwindCSS**: Classes utilitárias criam efeitos visuais complexos (gradient, hover, transitions)
- **Composition Pattern**: Componente pequeno e reutilizável
- **Accessibility**: Uso de `alt` em imagens e semântica HTML
- **Modern UX**: Efeitos de hover suaves com `group-hover:scale-105`
- **Radix UI Integration**: Componente `Badge` acessível e customizável

---

**Desenvolvido com React 18, TypeScript e TailwindCSS 3**
**Fusion Starter Template - Full-stack Production Ready**
