import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import especialistasTela from "@/assets/hq_d_especialistas.png.asset.json";
import foguete from "@/assets/foguete_dourado.png.asset.json";
import hero from "@/assets/hq_d_plano.png.asset.json";
import home from "@/assets/hq_d_home.png.asset.json";
import estrategias from "@/assets/hq_d_estrategias.png.asset.json";
import claroPlano from "@/assets/hq_l_plano.png.asset.json";
import claroHome from "@/assets/hq_l_home.png.asset.json";
import claroMateriais from "@/assets/hq_l_materiais.png.asset.json";
import claroEstrategias from "@/assets/hq_l_estrategias.png.asset.json";
import renato from "@/assets/renato.jpg.asset.json";
import felipe from "@/assets/felipe.jpg.asset.json";
import logo from "@/assets/rocket_logo_dourado.png.asset.json";

const telas = {
  escuro: [
    { src: home.url, t: "Tela inicial", d: "Seu ponto de partida" },
    { src: hero.url, t: "Plano de 14 dias", d: "Os dias em ordem e o acesso ao guia" },
    { src: estrategias.url, t: "Estratégias", d: "O que aplicar no seu negócio" },
    { src: especialistasTela.url, t: "Especialistas", d: "Quem criou o método" },
  ],
  claro: [
    { src: claroHome.url, t: "Tela inicial", d: "Seu ponto de partida" },
    { src: claroPlano.url, t: "Plano de 14 dias", d: "Os dias em ordem e o acesso ao guia" },
    { src: claroEstrategias.url, t: "Estratégias", d: "O que aplicar no seu negócio" },
    { src: claroMateriais.url, t: "Materiais de apoio", d: "O guia completo para baixar" },
  ],
};

function Telas() {
  const [modo, setModo] = useState<"escuro" | "claro">("claro");
  const lista = telas[modo];
  return (
    <div className="mt-8">
      <div className="inline-flex rounded-full border border-border bg-background p-1">
        {(["escuro", "claro"] as const).map((m) => (
          <button key={m} type="button" onClick={() => setModo(m)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${modo === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {m === "escuro" ? "Versão escura" : "Versão clara"}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {lista.map((x) => (
          <figure key={modo + x.t} className="overflow-hidden rounded-2xl border border-border bg-background">
            <img src={x.src} alt={`${x.t} — ${modo === "escuro" ? "versão escura" : "versão clara"}`} loading="lazy" className="aspect-[16/10] w-full" />
            <figcaption className="border-t border-border px-5 py-4">
              <p className="font-display text-sm font-bold">{x.t}</p>
              <p className="text-sm text-muted-foreground">{x.d}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

const CHECKOUT_URL = "#oferta";

type Tema = "escuro" | "claro";

function Logo({ tema, className = "h-10 w-auto" }: { tema: Tema; className?: string }) {
  const img = <img src={logo.url} alt="Rocket Soluções" loading="lazy" className={className} />;
  return tema === "claro" ? <span className="inline-flex rounded-xl bg-ink px-3 py-2">{img}</span> : img;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Rocket — Marketing local em 14 dias | 12x R$ 5,89" },
      { name: "description", content: "O passo a passo da agência Rocket Assessoria para seu negócio atrair clientes em 14 dias. R$ 57,90 ou 12x de R$ 5,89." },
      { property: "og:title", content: "Método Rocket — Marketing local em 14 dias" },
      { property: "og:description", content: "O passo a passo da agência Rocket Assessoria por 12x de R$ 5,89." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ label = "Quero acessar agora", full = false }: { label?: string; full?: boolean }) {
  return (
    <a href={CHECKOUT_URL} className={`${full ? "flex w-full" : "inline-flex"} items-center justify-center rounded-xl bg-primary px-8 py-5 text-base font-extrabold uppercase tracking-wide text-primary-foreground transition hover:brightness-110 active:scale-[0.98]`}>
      {label}
    </a>
  );
}

function Price() {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-3">
      <p className="whitespace-nowrap font-display text-4xl font-bold text-primary md:text-5xl"><span className="text-lg">12x</span> R$ 5,89</p>
      <p className="whitespace-nowrap text-sm text-muted-foreground sm:pb-1">ou R$ 57,90 à vista</p>
    </div>
  );
}

function Label({ children }: { children: string }) {
  return <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">{children}</p>;
}

const dores = [
  "Posta no Instagram e ninguém chama no WhatsApp",
  "Não aparece quando procuram seu serviço no Google",
  "Já pensou em agência, mas o valor não cabe agora",
  "Não sabe por onde começar e acaba deixando para depois",
];

const entregas = [
  ["14 dias de ação guiada", "Um passo por dia: do WhatsApp Business à sua primeira campanha."],
  ["170 tarefas com checklist", "Marque o que fez e veja seu progresso. Nada de ficar perdido."],
  ["Estratégias da agência", "O que a Rocket aplica nos clientes, adaptado para você fazer sozinho."],
  ["Tutoriais e fichas", "Materiais de apoio para cada plataforma e para medir seus resultados."],
];

const faq = [
  ["Preciso entender de marketing?", "Não. O método foi feito para quem vai divulgar o próprio negócio pela primeira vez."],
  ["Quem criou o sistema?", "Renato Cifuentes e Felipe Nunes, especialistas e donos da agência de marketing Rocket Assessoria."],
  ["Como recebo o acesso?", "Logo após a compra você recebe o convite para entrar no portal."],
  ["Quanto tempo leva por dia?", "Poucos minutos. Cada dia tem tarefas curtas e objetivas."],
  ["É mensalidade?", "Não. Pagamento único de R$ 57,90, ou em até 12x de R$ 5,89."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. Pediu, devolvemos 100% do valor."],
];

function Index() {
  const [tema, setTema] = useState<Tema>("escuro");

  useEffect(() => {
    document.documentElement.classList.toggle("claro", tema === "claro");
  }, [tema]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-background pb-24 text-foreground md:pb-0">
      <div className="bg-primary px-4 py-2 text-center text-xs font-bold text-primary-foreground md:text-sm">
        Pagamento único · Acesso imediato · Garantia de 7 dias
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
        <Logo tema={tema} />
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-full border border-border bg-card p-1" role="group" aria-label="Versão da página">
            {(["escuro", "claro"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setTema(t)} aria-pressed={tema === t} className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${tema === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {t === "escuro" ? "Escura" : "Clara"}
              </button>
            ))}
          </div>
          <a href={CHECKOUT_URL} className="hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground md:inline-block">Garantir acesso</a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:pt-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <span className="inline-block rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">Criado pelos donos da agência Rocket Assessoria</span>
          <h1 className="mt-6 font-display text-[1.9rem] font-bold leading-[1.1] tracking-tight md:text-6xl">
            Seu negócio atraindo clientes <span className="text-primary">em 14 dias.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            O mesmo método que a agência usa com os clientes, num passo a passo simples para você aplicar sozinho, mesmo sem entender de marketing.
          </p>
          <div className="mt-8 space-y-5">
            <Price />
            <Cta />
            <p className="text-xs text-muted-foreground">🔒 Compra segura · Acesso liberado logo após o pagamento</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-10 rounded-full bg-primary/15 blur-3xl" />
          {tema === "claro" ? (
            <div className="relative overflow-hidden rounded-3xl border border-border bg-ink p-4 sm:p-8">
              <img src={foguete.url} alt="Foguete dourado decolando" fetchPriority="high" width={1024} height={1024} className="w-full mix-blend-lighten [mask-image:radial-gradient(circle_at_center,black_62%,transparent_82%)]" />
            </div>
          ) : (
            <img src={foguete.url} alt="Foguete dourado decolando" fetchPriority="high" width={1024} height={1024} className="relative w-full mix-blend-lighten [mask-image:radial-gradient(circle_at_center,black_55%,transparent_75%)]" />
          )}
        </div>
      </section>

      {/* DOR */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Label>Se identifica?</Label>
          <h2 className="font-display text-2xl font-bold md:text-4xl">Você trabalha muito, mas o cliente não te encontra.</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {dores.map((d) => (
              <li key={d} className="flex gap-3 rounded-xl border border-border bg-background p-4"><span className="text-destructive">✕</span>{d}</li>
            ))}
          </ul>
          <p className="mt-8 text-lg">A boa notícia: <strong className="text-primary">não falta talento, falta um plano.</strong> E é isso que você recebe.</p>
        </div>
      </section>

      {/* O QUE RECEBE */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Label>O que você recebe</Label>
        <h2 className="font-display text-2xl font-bold md:text-4xl">Tudo pronto. Você só segue o passo a passo.</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            {entregas.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-xl border border-border bg-card p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">{i + 1}</span>
                <div><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <img src={home.url} alt="Tela inicial do portal" loading="lazy" className="rounded-xl border border-border" />
            <img src={estrategias.url} alt="Estratégias do portal" loading="lazy" className="rounded-xl border border-border" />
          </div>
        </div>
        <div className="mt-12 text-center"><Cta label="Quero começar hoje" /></div>
      </section>

      {/* TELAS DO SISTEMA */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Label>Por dentro do sistema</Label>
          <h2 className="max-w-3xl font-display text-2xl font-bold md:text-4xl">Você entra e vê <span className="text-primary">exatamente isto.</span></h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">O portal tem versão escura e versão clara. Escolha a que preferir e veja cada tela.</p>
          <Telas />
        </div>
      </section>

      {/* ESPECIALISTAS */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Label>Quem está por trás</Label>
          <h2 className="max-w-3xl font-display text-2xl font-bold md:text-4xl">Desenvolvido por especialistas, donos da agência <span className="text-primary">Rocket Assessoria</span>.</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Mais de R$ 10 milhões investidos em tráfego pago pela agência. Agora o método está organizado para você aplicar no seu negócio.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              [renato.url, "Renato Cifuentes", "Estratégia & Tráfego", "Marketing digital e gestão de tráfego para conectar negócios aos clientes certos."],
              [felipe.url, "Felipe Nunes", "Tecnologia & Vendas", "Sistemas, automações e estratégia de vendas para escalar resultados."],
            ].map(([img, n, r, d]) => (
              <div key={n} className="overflow-hidden rounded-2xl border border-border bg-background">
                <img src={img} alt={n} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">{r}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{n}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="px-5 py-20">
        <div className="mx-auto max-w-md">
          <h2 className="text-center font-display text-2xl font-bold md:text-3xl">Comece hoje por menos de <span className="text-primary">R$ 0,20 por dia</span></h2>
          <div className="mt-8 overflow-hidden rounded-2xl border-2 border-primary bg-card">
            <div className="bg-primary py-3 text-center text-sm font-extrabold uppercase tracking-widest text-primary-foreground">Acesso completo</div>
            <div className="p-7">
              <ul className="space-y-3 text-sm">
                {["Plano completo de 14 dias", "170 tarefas com checklist", "Estratégias da Rocket Assessoria", "Tutoriais e materiais de apoio", "Garantia de 7 dias"].map((x) => (
                  <li key={x} className="flex gap-3"><span className="font-bold text-primary">✓</span>{x}</li>
                ))}
              </ul>
              <div className="my-7 border-t border-border pt-7 text-center">
                <p className="text-sm text-muted-foreground">12x de</p>
                <p className="font-display text-6xl font-bold text-primary">R$ 5,89</p>
                <p className="mt-2 text-muted-foreground">ou <strong className="text-foreground">R$ 57,90</strong> à vista</p>
              </div>
              <Cta label="Quero meu acesso" full />
              <p className="mt-4 text-center text-xs text-muted-foreground">🔒 Pagamento seguro · Pix, cartão ou boleto</p>
            </div>
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
          <div className="flex size-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-primary text-primary"><span className="font-display text-3xl font-bold leading-none">7</span><span className="text-xs font-bold">DIAS</span></div>
          <div><h3 className="font-display text-lg font-bold">Risco zero para você</h3><p className="mt-2 text-sm text-muted-foreground">Entre, teste e aplique. Se em até 7 dias achar que não é para você, devolvemos 100% do valor. Sem perguntas.</p></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-center font-display text-2xl font-bold md:text-3xl">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-border bg-card p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">{q}<span className="text-primary transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center"><Cta label="Garantir meu acesso" /></div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <span className="mb-3 flex justify-center"><Logo tema={tema} className="h-8 w-auto" /></span>
        Rocket Assessoria · Todos os direitos reservados
      </footer>

      {/* Barra fixa no celular */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border bg-background/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="min-w-0"><p className="font-display text-lg font-bold text-primary">12x R$ 5,89</p><p className="text-xs text-muted-foreground">ou R$ 57,90 à vista</p></div>
        <a href={CHECKOUT_URL} className="shrink-0 rounded-lg bg-primary px-5 py-3 text-sm font-extrabold uppercase text-primary-foreground">Comprar</a>
      </div>
    </main>
  );
}
