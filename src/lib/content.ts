import webcorp from "@/assets/projects/webcorp.webp";
import finorg from "@/assets/projects/finorg.webp";
import marketing from "@/assets/projects/marketing.webp";
import estetica from "@/assets/projects/estetica.webp";
import techrecruit from "@/assets/projects/techrecruit.webp";

/**
 * Todo o texto do site mora aqui. Nada de números de clientes, anos de mercado
 * ou métricas: só entram dados que a empresa consiga comprovar.
 */

export type VisualKind = "custom" | "mobile" | "ai" | "automation" | "api" | "cloud" | "data";

export const SOLUTIONS: {
  id: VisualKind;
  title: string;
  challenge: string;
  benefit: string;
  tags: string[];
  span: string; // classes de grid do bento
}[] = [
  {
    id: "custom",
    title: "Software sob medida",
    challenge: "Planilhas, sistemas legados e processos manuais que não acompanham o ritmo do negócio.",
    benefit: "Sistemas web feitos para o seu fluxo de trabalho, sem forçar a empresa a se adaptar a uma ferramenta pronta.",
    tags: ["Aplicações web", "Painéis", "Portais"],
    span: "md:col-span-2 lg:col-span-6",
  },
  {
    id: "mobile",
    title: "Aplicativos mobile",
    challenge: "Equipe ou clientes que precisam acessar o sistema em campo.",
    benefit: "Apps para iOS e Android integrados ao seu sistema.",
    tags: ["React Native", "Flutter"],
    span: "lg:col-span-3",
  },
  {
    id: "ai",
    title: "Inteligência artificial",
    challenge: "Tarefas repetitivas e documentos que consomem horas da equipe.",
    benefit: "Agentes e modelos de IA conectados à sua operação.",
    tags: ["Agentes", "Documentos", "Análise"],
    span: "lg:col-span-3",
  },
  {
    id: "automation",
    title: "Automação empresarial",
    challenge: "Retrabalho e erros em processos manuais entre áreas.",
    benefit: "Fluxos automáticos que liberam a equipe para o que importa.",
    tags: ["Fluxos", "RPA", "Webhooks"],
    span: "lg:col-span-3",
  },
  {
    id: "api",
    title: "Integrações e APIs",
    challenge: "Sistemas que não conversam entre si.",
    benefit: "Dados sincronizados e uma visão única da operação.",
    tags: ["APIs", "ERP", "Pagamentos"],
    span: "lg:col-span-3",
  },
  {
    id: "cloud",
    title: "Cloud e infraestrutura",
    challenge: "Servidores frágeis, implantações manuais e risco de indisponibilidade.",
    benefit: "Infraestrutura escalável, segura e com entrega contínua.",
    tags: ["AWS", "Azure", "Docker", "CI/CD"],
    span: "lg:col-span-3",
  },
  {
    id: "data",
    title: "Dados e inteligência de negócios",
    challenge: "Decisões baseadas em relatórios atrasados ou em intuição.",
    benefit: "Dashboards e análises que mostram o que realmente importa.",
    tags: ["Power BI", "Python", "Modelagem"],
    span: "lg:col-span-3",
  },
];

export const ALSO_OFFER = ["Consultoria tecnológica", "Segurança e auditorias", "Banco de dados"];

export const AI_CAPABILITIES = [
  { title: "Agentes inteligentes", text: "Assistentes que consultam seus sistemas, respondem e executam tarefas." },
  { title: "Automação de tarefas", text: "Rotinas repetitivas resolvidas sem intervenção manual." },
  { title: "Processamento de documentos", text: "Leitura e extração de dados de contratos, notas e formulários." },
  { title: "Integração de modelos de IA", text: "Modelos de linguagem e de ML conectados ao seu software via API." },
  { title: "Análise inteligente de dados", text: "Padrões, previsões e alertas a partir dos dados da sua operação." },
  { title: "Otimização de processos", text: "Mapeamento e melhoria de fluxos operacionais apoiados por IA." },
];

export const PROCESS_STEPS = [
  {
    title: "Diagnóstico e descoberta",
    summary: "Entendemos o negócio, os processos atuais e o problema que o software precisa resolver.",
    deliverables: ["Escopo inicial", "Prioridades definidas", "Riscos mapeados"],
  },
  {
    title: "Planejamento e arquitetura",
    summary: "Definimos a arquitetura, as tecnologias, as integrações e o cronograma antes de escrever código.",
    deliverables: ["Arquitetura proposta", "Cronograma por etapas", "Orçamento detalhado"],
  },
  {
    title: "Design e prototipação",
    summary: "Desenhamos fluxos e telas e validamos com você antes do desenvolvimento.",
    deliverables: ["Protótipo navegável", "Fluxos validados"],
  },
  {
    title: "Desenvolvimento",
    summary: "Construímos em ciclos curtos, com entregas parciais para você acompanhar e validar.",
    deliverables: ["Versões funcionais em etapas", "Código versionado"],
  },
  {
    title: "Testes e homologação",
    summary: "Testamos, corrigimos e validamos o sistema com usuários reais antes do lançamento.",
    deliverables: ["Ambiente de homologação", "Correções", "Aprovação final"],
  },
  {
    title: "Implantação e evolução",
    summary: "Publicamos, treinamos a equipe e seguimos evoluindo o produto com você.",
    deliverables: ["Sistema em produção", "Suporte", "Plano de evolução"],
  },
];

export interface CaseStudy {
  id: string;
  name: string;
  category: string;
  image: string;
  summary: string;
  scope: string[];
  tech: string[];
  /** Opcionais: só aparecem quando preenchidos com informação verificável. */
  problem?: string;
  result?: string;
  url?: string;
}

export const CASES: CaseStudy[] = [
  {
    id: "webcorp",
    name: "WebCorp",
    category: "Site institucional",
    image: webcorp,
    summary: "Site corporativo para empresa de tecnologia, com design moderno e foco em SEO e performance.",
    scope: ["Seções de serviços, portfólio e contato", "Otimização para SEO e performance"],
    tech: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
  },
  {
    id: "finorg",
    name: "FinOrg",
    category: "Aplicação web · Finanças",
    image: finorg,
    summary: "Aplicativo web para gerenciamento financeiro pessoal e empresarial.",
    scope: ["Dashboard interativo e gráficos de despesas", "Importação automática de transações via integração bancária"],
    tech: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
  },
  {
    id: "marketing",
    name: "Infoproduto de Marketing Digital",
    category: "Site + área de membros",
    image: marketing,
    summary: "Site de divulgação de infoproduto com área de membros e venda integrada.",
    scope: ["Landing page e área de membros com conteúdo exclusivo", "Pagamento e integração com e-mail marketing"],
    tech: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
  },
  {
    id: "estetica",
    name: "Clínica Estética",
    category: "Site com agendamento",
    image: estetica,
    summary: "Site profissional para clínica de estética com agendamento online.",
    scope: ["Agendamento online", "Galeria de tratamentos, depoimentos e blog"],
    tech: ["React", "TypeScript", "Node.js"],
  },
  {
    id: "techrecruit",
    name: "Tech Recruit",
    category: "Plataforma web · Recrutamento",
    image: techrecruit,
    summary: "Plataforma de recrutamento especializada em vagas para profissionais de tecnologia.",
    scope: [
      "Matchmaking apoiado por IA",
      "Dashboards para empresas e candidatos",
      "Importação de perfis do LinkedIn",
    ],
    tech: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
  },
];

export const TECH_GROUPS = [
  { title: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "APIs", "Webhooks"] },
  { title: "Mobile", items: ["React Native", "Flutter"] },
  { title: "Banco de dados", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { title: "Cloud e DevOps", items: ["AWS", "Azure", "Docker", "CI/CD"] },
  { title: "IA e dados", items: ["Python", "Machine Learning", "Power BI"] },
];

export const PRINCIPLES = [
  { title: "Engenharia", text: "Código organizado, versionado e pensado para ser mantido." },
  { title: "Segurança", text: "Proteção considerada desde a arquitetura, não no fim." },
  { title: "Escalabilidade", text: "Soluções que crescem junto com a sua operação." },
  { title: "Parceria", text: "Relacionamento de longo prazo, do diagnóstico à evolução." },
];

export const FAQS = [
  {
    q: "Quanto custa um site ou sistema?",
    a: "Depende do escopo e do prazo. Fazemos uma conversa inicial sem compromisso e enviamos um orçamento detalhado e transparente.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "Varia conforme a complexidade. Depois de entender o escopo, apresentamos um cronograma com entregas em etapas para você acompanhar.",
  },
  {
    q: "Vocês atendem outras cidades?",
    a: "Sim. Atendemos todo o Brasil de forma remota, com reuniões por vídeo, e presencialmente em São Paulo.",
  },
  {
    q: "Há suporte depois da entrega?",
    a: "Sim. Acompanhamos o projeto após a publicação e oferecemos suporte e evolução contínua, conforme a sua necessidade.",
  },
  {
    q: "Dá para evoluir um sistema que já existe?",
    a: "Dá. Analisamos o que você já tem e evoluímos o sistema, em vez de recomeçar do zero, quando isso faz sentido.",
  },
];

export const PROJECT_TYPES = [
  "Sistema sob medida",
  "Aplicativo mobile",
  "Automação",
  "Inteligência artificial",
  "Integração de sistemas",
  "Site ou landing page",
  "Outro",
];
