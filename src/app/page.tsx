import {
  Factory,
  Globe,
  ArrowRight,
  Layers,
  DollarSign,
  Clock,
  X,
  Check,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Target,
  BarChart3,
  ChevronRight,
  Package,
  Handshake,
  Search,
  MessageSquare,
  FileCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-background to-orange-50/30 dark:from-red-950/20 dark:via-background dark:to-orange-950/10" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
              B2B OEM Platform
            </Badge>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              <span className="text-red-600">MiJ</span>
            </h1>
            <p className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl text-muted-foreground">
              Made in Japan
            </p>
            <p className="mx-auto mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted-foreground">
              Direct access to Japanese manufacturers for custom OEM orders.
              <br className="hidden sm:block" />
              <span className="font-semibold text-foreground">No middlemen. No markups. Just quality.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── The Problem ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">The Problem</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Too many layers between you and the factory
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Traditional sourcing from Japan means navigating a chain of brokers, agents, and trading companies — each adding cost, time, and communication friction.
          </p>
        </div>

        {/* Broker chain visualization */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 text-sm">
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900 px-4 py-3">
              <Users className="w-4 h-4 text-red-500" />
              <span className="font-medium">Your Company</span>
            </div>
            <ChevronRight className="w-4 h-4 text-red-400 rotate-90 sm:rotate-0" />
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/60 dark:bg-red-950/10 dark:border-red-900/60 px-4 py-3">
              <span className="text-muted-foreground">Import Agent</span>
              <Badge variant="destructive" className="text-[10px] px-1.5 py-0">+15-20%</Badge>
            </div>
            <ChevronRight className="w-4 h-4 text-red-400 rotate-90 sm:rotate-0" />
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/60 dark:bg-red-950/10 dark:border-red-900/60 px-4 py-3">
              <span className="text-muted-foreground">Trading Co.</span>
              <Badge variant="destructive" className="text-[10px] px-1.5 py-0">+10-15%</Badge>
            </div>
            <ChevronRight className="w-4 h-4 text-red-400 rotate-90 sm:rotate-0" />
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/60 dark:bg-red-950/10 dark:border-red-900/60 px-4 py-3">
              <span className="text-muted-foreground">Local Agent</span>
              <Badge variant="destructive" className="text-[10px] px-1.5 py-0">+5-10%</Badge>
            </div>
            <ChevronRight className="w-4 h-4 text-red-400 rotate-90 sm:rotate-0" />
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900 px-4 py-3">
              <Factory className="w-4 h-4 text-red-500" />
              <span className="font-medium">Factory</span>
            </div>
          </div>
          <p className="text-center mt-4 text-sm text-red-500 font-medium">
            3-4 layers = 30-45% markup + weeks of delays + lost-in-translation specs
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="border-red-100 dark:border-red-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <DollarSign className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-semibold">Expensive</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Each intermediary adds 10-20% markup. By the time goods reach the buyer, prices are 30-45% above factory cost.
              </p>
            </CardContent>
          </Card>
          <Card className="border-red-100 dark:border-red-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <Clock className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-semibold">Slow</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Negotiations pass through multiple parties. What should take days takes weeks. OEM spec changes get lost in the chain.
              </p>
            </CardContent>
          </Card>
          <Card className="border-red-100 dark:border-red-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <Layers className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-semibold">Opaque</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Buyers never meet the factory. Quality issues get filtered through intermediaries. No direct relationship, no transparency.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── The Solution ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">The Solution</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            MiJ connects you directly to the factory
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A platform purpose-built for OEM orders from Japanese manufacturers. Browse verified factories, submit specs, get quotes — all without a single middleman.
          </p>
        </div>

        {/* Direct connection visualization */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-sm">
            <div className="flex items-center gap-2 rounded-lg border-2 border-green-300 bg-green-50 dark:bg-green-950/20 dark:border-green-800 px-5 py-3">
              <Users className="w-4 h-4 text-green-600" />
              <span className="font-semibold">Your Company</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-green-500 rotate-90 sm:rotate-0" />
            </div>
            <div className="flex items-center gap-2 rounded-xl border-2 border-red-400 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/20 dark:border-red-700 px-6 py-4 shadow-sm">
              <span className="text-xl font-bold text-red-600">MiJ</span>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 text-[10px] px-1.5 py-0">Free for buyers</Badge>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-green-500 rotate-90 sm:rotate-0" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border-2 border-green-300 bg-green-50 dark:bg-green-950/20 dark:border-green-800 px-5 py-3">
              <Factory className="w-4 h-4 text-green-600" />
              <span className="font-semibold">Factory</span>
            </div>
          </div>
          <p className="text-center mt-4 text-sm text-green-600 font-medium">
            1 layer = Factory-direct pricing + days not weeks + your specs, their craftspeople
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Search, title: "Discover", desc: "Browse verified Japanese factories by category, capability, and certification" },
            { icon: MessageSquare, title: "Specify", desc: "Submit OEM specs directly. Bilingual support ensures nothing is lost in translation" },
            { icon: FileCheck, title: "Quote", desc: "Receive factory-direct pricing. No hidden broker margins" },
            { icon: Package, title: "Produce", desc: "Track your OEM order from production through quality check to delivery" },
          ].map((step, i) => (
            <Card key={step.title} className="relative overflow-hidden">
              <CardContent className="pt-6">
                <div className="absolute top-3 right-3 text-4xl font-bold text-muted/40">{i + 1}</div>
                <step.icon className="w-8 h-8 text-red-600 mb-3" />
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── Why Japan + Market Opportunity ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Market Opportunity</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Japanese manufacturing is world-class — and under-exported
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {[
            { value: "3.5M+", label: "SME manufacturers in Japan", sub: "99.7% of all businesses" },
            { value: "$8-14B", label: "Addressable market (SAM)", sub: "Artisan + specialty manufacturing" },
            { value: "29%", label: "SME export revenue share", sub: "vs. 64% global average" },
            { value: "244", label: "METI-designated traditional crafts", sub: "Centuries of expertise" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-red-600">{stat.value}</p>
                <p className="mt-1 text-sm font-medium">{stat.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{stat.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold mb-4">Why Japanese factories need MiJ</h3>
            <div className="space-y-3">
              {[
                { pct: "37%", issue: "Lack skilled export staff" },
                { pct: "32%", issue: "Increasing production costs (need higher-margin export channels)" },
                { pct: "30%", issue: "Greater domestic competition" },
                { pct: "High", issue: "Language barrier prevents direct international sales" },
              ].map((pain) => (
                <div key={pain.issue} className="flex items-start gap-3 text-sm">
                  <Badge variant="secondary" className="shrink-0 mt-0.5 font-mono">{pain.pct}</Badge>
                  <span className="text-muted-foreground">{pain.issue}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Key manufacturing clusters</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { region: "Tsubame-Sanjo", product: "Metalwork & Cutlery" },
                { region: "Arita / Imari", product: "Porcelain & Ceramics" },
                { region: "Imabari", product: "Premium Textiles" },
                { region: "Mino", product: "50%+ of Japan's tableware" },
                { region: "Kiryu", product: "Silk Textiles" },
                { region: "Wajima", product: "Lacquerware" },
                { region: "Fukui", product: "Synthetic Fabrics" },
                { region: "Hokkaido", product: "Food Processing" },
              ].map((c) => (
                <div key={c.region} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                  <span className="font-medium">{c.region}</span>
                  <span className="text-muted-foreground text-xs">— {c.product}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── Competitive Landscape ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Competitive Landscape</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            No one does OEM-direct from Japan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Existing platforms are either wholesale catalogs, general-purpose B2B directories, or trading companies. None offer direct OEM ordering from Japanese factories.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold">Platform</th>
                <th className="text-center py-3 px-2 font-semibold">OEM Orders</th>
                <th className="text-center py-3 px-2 font-semibold">Japan Focus</th>
                <th className="text-center py-3 px-2 font-semibold">Direct to Factory</th>
                <th className="text-center py-3 px-2 font-semibold">Bilingual</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "MiJ", oem: true, japan: true, direct: true, bilingual: true, highlight: true },
                { name: "SUPER DELIVERY", oem: false, japan: true, direct: false, bilingual: true, highlight: false },
                { name: "Alibaba Japan", oem: true, japan: false, direct: false, bilingual: false, highlight: false },
                { name: "Faire", oem: false, japan: false, direct: false, bilingual: false, highlight: false },
                { name: "Trading Companies", oem: true, japan: true, direct: false, bilingual: true, highlight: false },
              ].map((row) => (
                <tr key={row.name} className={`border-b ${row.highlight ? "bg-red-50/50 dark:bg-red-950/10" : ""}`}>
                  <td className={`py-3 px-4 ${row.highlight ? "font-bold text-red-600" : ""}`}>{row.name}</td>
                  <td className="text-center py-3 px-2">{row.oem ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />}</td>
                  <td className="text-center py-3 px-2">{row.japan ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />}</td>
                  <td className="text-center py-3 px-2">{row.direct ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />}</td>
                  <td className="text-center py-3 px-2">{row.bilingual ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold text-sm mb-2">vs. SUPER DELIVERY</h4>
              <p className="text-xs text-muted-foreground">Wholesale catalog only — no custom OEM, no spec management, no factory relationships. 850K+ products but generic browse-and-buy.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold text-sm mb-2">vs. Alibaba</h4>
              <p className="text-xs text-muted-foreground">China-centric. Japan pavilion exists but is a listing page, not a sourcing platform. No quality curation or OEM workflow.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold text-sm mb-2">vs. Trading Companies</h4>
              <p className="text-xs text-muted-foreground">Sogo shosha ignore SME factories. Specialized agents charge 15-30% and add weeks. Neither offers transparency or direct access.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── Business Model ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Business Model</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, aligned pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Free for buyers. 10% commission on successful orders charged to factories — the same fee whether you work with our team or use the platform directly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 mb-16">
          <Card className="border-2 border-green-200 dark:border-green-900">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">For Buyers</h3>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">100% Free</Badge>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Browse verified Japanese factories</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Submit OEM specifications</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Receive factory-direct quotes</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Bilingual communication support</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Quality assurance & order tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 dark:border-red-900">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <Factory className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold">For Factories</h3>
                  <Badge variant="secondary">10% on successful orders</Badge>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Free to list and receive inquiries</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Only pay when you earn</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> We handle all English communication</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> Access to international buyers</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> No export staff needed</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Launch strategy */}
        <Card className="bg-muted/30">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-red-600" />
              Launch Strategy: Concierge First, Platform Second
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-4 rounded-lg bg-background border">
                <Badge variant="secondary" className="mb-2">Phase 1 — Now</Badge>
                <p className="text-sm text-muted-foreground">
                  Our bilingual team personally handles every inquiry — matching buyers with the right factory, managing specs, coordinating production. Same 10% fee. Zero risk for buyers.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-background border">
                <Badge variant="secondary" className="mb-2">Phase 2 — Platform</Badge>
                <p className="text-sm text-muted-foreground">
                  As patterns emerge, we automate. The platform replaces manual matchmaking with intelligent factory discovery, spec management, and order tracking. Fee stays at 10%.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── Go-to-Market ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Go-to-Market</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Supply-side first, then buyers follow
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <Badge className="mb-3 bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300">Months 1-6</Badge>
              <h3 className="font-semibold mb-3">Onboard Factories</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-500" /> Partner with JETRO + DENSAN</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-500" /> Target 3-5 manufacturing clusters</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-500" /> Onboard 50-100 manufacturers via cooperatives</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-500" /> Pitch: &quot;We handle everything — you just make great products&quot;</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Badge className="mb-3 bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">Months 3-9</Badge>
              <h3 className="font-semibold mb-3">Acquire Buyers</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-orange-500" /> Exhibit at MADE in JAPAN EXPORT FAIR</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-orange-500" /> LinkedIn outreach to procurement teams</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-orange-500" /> SEO: &quot;Japanese [product] OEM manufacturer&quot;</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-orange-500" /> JETRO overseas offices (76 offices, 55 countries)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Badge className="mb-3 bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">Months 6-18</Badge>
              <h3 className="font-semibold mb-3">Prove &amp; Scale</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-500" /> Broker-assist first 100 OEM orders</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-500" /> Collect case studies &amp; testimonials</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-500" /> Build consolidated shipping hub</li>
                <li className="flex items-start gap-2"><Target className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-500" /> Transition from concierge to self-serve platform</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* ── Revenue Projection ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Revenue Potential</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Path to $5-20M annual revenue
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { year: "Year 1", gmv: "$500K-1M", rev: "$50-100K", label: "GMV", revLabel: "Revenue (10%)", focus: "Prove model with 50-100 transactions" },
            { year: "Year 3", gmv: "$10-20M", rev: "$1-2M", label: "GMV", revLabel: "Revenue (10%)", focus: "Platform automates 70% of matchmaking" },
            { year: "Year 5", gmv: "$50-200M", rev: "$5-20M", label: "GMV", revLabel: "Revenue (10%)", focus: "Multi-category, multi-country expansion" },
          ].map((proj) => (
            <Card key={proj.year}>
              <CardContent className="pt-6 text-center">
                <Badge variant="secondary" className="mb-3">{proj.year}</Badge>
                <p className="text-2xl font-bold text-red-600">{proj.gmv}</p>
                <p className="text-xs text-muted-foreground mb-2">{proj.label}</p>
                <p className="text-lg font-semibold">{proj.rev}</p>
                <p className="text-xs text-muted-foreground mb-4">{proj.revLabel}</p>
                <p className="text-xs text-muted-foreground border-t pt-3">{proj.focus}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-800" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 sm:py-28 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Japanese quality, direct to you
          </h2>
          <p className="text-lg text-red-100 max-w-2xl mx-auto mb-8">
            Whether you need 100 custom ceramic cups, 10,000 precision-machined parts, or artisan textiles with your branding — MiJ connects you directly to the factory that makes them.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white text-red-700 font-semibold px-6 py-3 text-sm">
              <Handshake className="w-4 h-4" />
              Start Sourcing — It&apos;s Free
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-red-300 text-white font-medium px-6 py-3 text-sm">
              <Factory className="w-4 h-4" />
              List Your Factory
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
        <p>MiJ — Made in Japan | A MOTTO Digital Project | {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
