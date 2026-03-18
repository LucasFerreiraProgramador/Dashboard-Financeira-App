import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
  Receipt,
  Smartphone,
  LayoutDashboard,
  Heart,
  Download,
  Share2,
  RefreshCw,
  ChevronRight,
  Star,
  ShoppingCart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

// ─── Revenue chart data ───────────────────────────────────────────────────────
const revenueData = [
  { day: "25/01", date: "25 Jan, 2026", value: 8200 },
  { day: "27/01", date: "27 Jan, 2026", value: 9100 },
  { day: "29/01", date: "29 Jan, 2026", value: 8500 },
  { day: "31/01", date: "31 Jan, 2026", value: 9800 },
  { day: "02/02", date: "02 Fev, 2026", value: 8900 },
  { day: "04/02", date: "04 Fev, 2026", value: 10200 },
  { day: "06/02", date: "06 Fev, 2026", value: 9400 },
  { day: "08/02", date: "08 Fev, 2026", value: 10800 },
  { day: "10/02", date: "10 Fev, 2026", value: 9600 },
  { day: "12/02", date: "12 Fev, 2026", value: 11100 },
  { day: "14/02", date: "14 Fev, 2026", value: 10300 },
  { day: "16/02", date: "16 Fev, 2026", value: 9700 },
  { day: "18/02", date: "18 Fev, 2026", value: 10500 },
  { day: "20/02", date: "20 Fev, 2026", value: 11400 },
  { day: "23/02", date: "23 Fev, 2026", value: 10800 },
];

// ─── Weekly bar chart data ────────────────────────────────────────────────────
const weeklyData = [
  { day: "Seg", sales: 35000, ticket: 720 },
  { day: "Ter", sales: 42000, ticket: 850 },
  { day: "Qua", sales: 48000, ticket: 920 },
  { day: "Qui", sales: 38000, ticket: 760 },
  { day: "Sex", sales: 45000, ticket: 890 },
  { day: "Sáb", sales: 52000, ticket: 1020 },
  { day: "Dom", sales: 28000, ticket: 640 },
];

// ─── Donut data ───────────────────────────────────────────────────────────────
const pixData = [
  { name: "PIX", value: 54 },
  { name: "Resto", value: 46 },
];
const cardData = [
  { name: "Cartão", value: 46 },
  { name: "Resto", value: 54 },
];
const PIX_COLORS = ["#3b82f6", "#1e293b"];
const CARD_COLORS = ["#60a5fa", "#1e293b"];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
        <p className="text-xs text-muted-foreground mb-1">{payload[0].payload.date}</p>
        <p className="text-sm font-bold text-foreground">{fmt(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

// ─── Metric Card ──────────────────────────────────────────────────────────────
interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  positive?: boolean;
}

function MetricCard({ title, value, change, icon: Icon, positive = true }: MetricCardProps) {
  const isPositive = change > 0;
  return (
    <div className="card-sync p-5 flex flex-col gap-3 hover:border-primary/40 transition-colors group cursor-pointer">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <Icon className="w-4 h-4 text-primary" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </div>
      <div className={cn("flex items-center gap-1 text-xs font-medium", isPositive ? "text-sync-green" : "text-sync-red")}>
        {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
        <span>{isPositive ? "+" : ""}{change}% vs mês anterior</span>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Index() {
  const [revenueTab, setRevenueTab] = useState<"current" | "last">("current");
  const [period, setPeriod] = useState("Últimos 30 dias");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("agora");

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setLastUpdated("atualizando...");
    setTimeout(() => {
      setIsRefreshing(false);
      const now = new Date();
      setLastUpdated(`${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`);
    }, 1500);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-background min-h-screen">

      {/* ── Page header ── */}
      <div className="mx-6 mt-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">Início</h1>
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            onClick={() => {}}
          >
            <Calendar className="w-4 h-4" />
            <span>{period}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
            <Download className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Metric Cards ── */}
      <div className="mx-6 mt-4 grid grid-cols-4 gap-4">
        <MetricCard title="Vendas" value="R$ 203.256,63" change={2.5} icon={ShoppingBag} />
        <MetricCard title="Ticket Médio" value="R$ 57,63" change={-2.5} icon={Receipt} positive={false} />
        <MetricCard title="Pix Pagos" value="11.143,00" change={2.5} icon={Smartphone} />
        <MetricCard title="Vendas Hoje" value="372" change={2.5} icon={LayoutDashboard} />
      </div>

      {/* ── Revenue + Account Health ── */}
      <div className="mx-6 mt-4 grid grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="col-span-2 card-sync p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-foreground">Receita</h2>
                <button
                  onClick={handleRefresh}
                  className="flex items-center gap-1 text-xs text-sync-green hover:text-sync-green/80 transition-colors cursor-pointer"
                  title={`Última atualização: ${lastUpdated}`}
                >
                  <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
                  {isRefreshing ? "Atualizando..." : `Atualizado às ${lastUpdated}`}
                </button>
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">R$ 203.256,63</p>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setRevenueTab("current")}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-lg transition-colors",
                  revenueTab === "current"
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Este mês
              </button>
              <button
                onClick={() => setRevenueTab("last")}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-lg transition-colors",
                  revenueTab === "last"
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Mês passado
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 15% 18%)" />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  interval={4}
                />
                <YAxis
                  tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v / 1000}K`}
                  ticks={[0, 3000, 5000, 15000]}
                  domain={[0, 15000]}
                />
                <Tooltip content={<CustomTooltip />} />
              <Area
                  type="monotoneX"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#revenueGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: "#3b82f6", strokeWidth: 2, stroke: "#fff" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
            <span>25 Jan</span>
            <span>23 Fev</span>
          </div>
        </div>

        {/* Account Health */}
        <div className="card-sync p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">Saúde da conta</h2>
            <Heart className="w-4 h-4 text-sync-green" />
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-3">
            <div className="w-20 h-20 rounded-full border-4 border-sync-green flex items-center justify-center bg-sync-green/10">
              <div className="text-center">
                <p className="text-lg font-bold text-sync-green">A+</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-sync-green">Excelente</p>
              <p className="text-2xl font-bold text-foreground mt-1">0,00%</p>
              <p className="text-xs text-muted-foreground mt-1">Taxa de chargebacks</p>
            </div>
          </div>
          <div className="bg-secondary rounded-lg p-3">
            <Progress value={100} className="h-2 bg-muted [&>div]:bg-sync-green" />
            <p className="text-xs text-muted-foreground mt-2 text-center">
              19 fev., 2026 — 19 fev., 2026
            </p>
          </div>
        </div>
      </div>

      {/* ── Conversion + Rewards + Weekly ── */}
      <div className="mx-6 mt-4 grid grid-cols-3 gap-4">
        {/* Taxa de Conversão */}
        <div className="card-sync p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">Taxa de Conversão</h2>
          <div className="flex items-center justify-around">
            {/* PIX */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <PieChart width={100} height={100}>
                  <Pie data={pixData} cx={45} cy={45} innerRadius={30} outerRadius={45} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                    {pixData.map((_, i) => (
                      <Cell key={i} fill={PIX_COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">54%</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-foreground">PIX</p>
                <p className="text-xs text-muted-foreground">532 vendas</p>
              </div>
            </div>
            {/* Cartão */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <PieChart width={100} height={100}>
                  <Pie data={cardData} cx={45} cy={45} innerRadius={30} outerRadius={45} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                    {cardData.map((_, i) => (
                      <Cell key={i} fill={CARD_COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">46%</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-foreground">Cartão</p>
                <p className="text-xs text-muted-foreground">453 vendas</p>
              </div>
            </div>
          </div>
          {/* Rewards Progress */}
          <div className="mt-5 pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-foreground">Progresso de recompensas</span>
              </div>
              <span className="text-xs text-muted-foreground">17%</span>
            </div>
            <Progress value={17} className="h-2 bg-muted [&>div]:bg-primary" />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-primary font-medium">R$ 203.256,63</span>
              <span className="text-xs text-muted-foreground">Meta: 1M</span>
            </div>
          </div>
        </div>

        {/* Vendas por dia da semana */}
        <div className="card-sync p-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-foreground">Vendas / Dia da semana</h2>
            <ArrowUpRight className="w-4 h-4 text-sync-green" />
          </div>
          <p className="text-xs text-muted-foreground mb-3">Por dia da semana no período</p>
          <p className="text-2xl font-bold text-foreground mb-4">R$ 48K</p>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barSize={20}>
                <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="bg-card border border-border rounded-lg p-2 shadow-xl">
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="text-xs font-bold text-foreground">{fmt(payload[0].value as number)}</p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ticket médio por dia da semana */}
        <div className="card-sync p-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-foreground">Ticket Médio / Dia da semana</h2>
            <ArrowDownRight className="w-4 h-4 text-sync-red" />
          </div>
          <p className="text-xs text-muted-foreground mb-3">Por dia da semana no período</p>
          <p className="text-2xl font-bold text-foreground mb-4">R$ 800</p>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barSize={20}>
                <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="bg-card border border-border rounded-lg p-2 shadow-xl">
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="text-xs font-bold text-foreground">R$ {payload[0].value}</p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="ticket" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="mx-6 mt-6 mb-6 pt-4 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">© 2026 - Dashboard Financeiro - Todos os direitos reservados</p>
        <p className="text-xs text-muted-foreground mt-1">
          Desenvolvido por{" "}
          <a
            href="https://lucas.ferreiradev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Lucas Ferreira
          </a>
        </p>
      </footer>
    </div>
  );
}

