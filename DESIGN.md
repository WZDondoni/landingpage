---
name: Ferreguete & Gregório Advocacia
source: https://www.ferreguetegregorio.adv.br
colors:
  surface: '#ffffff'
  surface-dim: '#f4f4f5'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fafafa'
  surface-container: '#faf4f5'
  surface-container-high: '#f4f4f5'
  surface-container-highest: '#e4e4e7'
  on-surface: '#1c1c1c'
  on-surface-variant: '#434343'
  inverse-surface: '#1c1c1c'
  inverse-on-surface: '#f9f9f9'
  outline: '#666666'
  outline-variant: '#e4e4e7'
  surface-tint: '#4a1521'
  primary: '#4a1521'
  on-primary: '#ffffff'
  primary-container: '#673336'
  on-primary-container: '#f9f9f9'
  inverse-primary: '#f5e8c7'
  secondary: '#1b4557'
  on-secondary: '#f9f9f9'
  secondary-container: '#d5e4d9'
  on-secondary-container: '#1b4557'
  tertiary: '#d4af37'
  on-tertiary: '#1c1c1c'
  tertiary-container: '#f5e8c7'
  on-tertiary-container: '#aa8820'
  error: '#cc4125'
  on-error: '#ffffff'
  error-container: '#fde8e4'
  on-error-container: '#7f1d1d'
  primary-fixed: '#faf4f5'
  primary-fixed-dim: '#722434'
  on-primary-fixed: '#340c15'
  on-primary-fixed-variant: '#4a1521'
  secondary-fixed: '#d5e4d9'
  secondary-fixed-dim: '#b3cdba'
  on-secondary-fixed: '#102a36'
  on-secondary-fixed-variant: '#1b4557'
  tertiary-fixed: '#f5e8c7'
  tertiary-fixed-dim: '#d4af37'
  on-tertiary-fixed: '#3d2f05'
  on-tertiary-fixed-variant: '#aa8820'
  background: '#ffffff'
  on-background: '#1c1c1c'
  surface-variant: '#faf4f5'
  whatsapp-accent: '#25d366'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 66px
    fontWeight: '700'
    lineHeight: 74px
    letterSpacing: -0.015em
  display-md:
    fontFamily: Playfair Display
    fontSize: 45px
    fontWeight: '700'
    lineHeight: 54px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 35px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.005em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: '0'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: '0'
  title-lg:
    fontFamily: Cinzel
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: 0.06em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 30px
    letterSpacing: '0'
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: '0'
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.25rem
  full: 9999px
spacing:
  unit: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  section-y: 56px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 48px
---

# Design System: Ferreguete & Gregório Advocacia

**Site analisado:** `https://www.ferreguetegregorio.adv.br` (site institucional em Google Sites + componente autoral *Simulador de Direitos* embutido)  
**Escritório:** Ferreguete & Gregório Sociedade de Advogados — **Dra. Brena Ferreguete** e **Dra. Eliane Gregório** (parceria desde 2018)  
**Unidades:** Vitória (ES) e Goianésia do Pará (PA) · **Instagram:** `@ferreguetegregorio`  
**Observação sobre a origem da extração:** Os tokens abaixo foram extraídos diretamente do HTML e das folhas de estilo reais servidas por `https://www.ferreguetegregorio.adv.br` (incluindo o `<style>` do tema Google Sites e a configuração Tailwind do Simulador oficial), sem valores inventados.

---

## 1. Visual Theme & Atmosphere

A identidade visual atual do escritório **Ferreguete & Gregório Advocacia** combina a sobriedade clássica da advocacia tradicional com um posicionamento acolhedor, feminino e direto. O site principal constrói uma atmosfera de **contraste dramático em blocos alternados**: abre em uma faixa fotográfica escura seguida por uma abertura em **Bordô Marsala (`#673336`)**, transita para longas seções narrativas sobre **Branco Puro (`#FFFFFF`)** e intercala blocos de alto impacto sobre **Preto/Grafite Profundo (`#000000` / `#1C1C1C`)** para o simulador e relatos institucionais, fechando novamente em **Bordô Marsala (`#673336`)** no rodapé.

Já no componente autoral mais recente da marca — o **Simulador de Direitos** — essa identidade amadurece em uma linguagem mais refinada e coesa: **Bordô Vinho Profundo (`#4A1521`)** como cor assinatura, iluminado por detalhes contidos em **Dourado Imperial (`#D4AF37`)**, sobre superfícies claras em **Branco Puro (`#FFFFFF`)** e **Rosa Bordô Suave (`#FAF4F5`)**, com tipografia serifada clássica (**Playfair Display** + **Cinzel**) em contraste com **Inter** para leitura de interface.

**Ativos de marca observados no site:**
- Favicon e imagens institucionais hospedadas internamente no Google Sites (`lh7-us.googleusercontent.com/sitesv-images-rt/...`, protegidas contra hotlink externo — erro `403` fora do domínio Google Sites; precisam ser exportadas como arquivos locais para uso fora do Google Sites).
- Ícones vetoriais próprios (SVG) das bandeiras do **Espírito Santo (ES)** e do **Pará (PA)** e do ícone do **WhatsApp (`#25D366`)** no Simulador de Direitos.

---

## 2. Color Palette & Roles

A paleta real do site une os tokens do tema Google Sites com a paleta autoral do Simulador de Direitos. Cores quase duplicadas foram consolidadas mantendo a correspondência exata com o código publicado.

### Primary Foundation (Fundos e Superfícies)
- **Pure Canvas White (`#FFFFFF`)** — Fundo principal das seções narrativas institucionais (`.yaqOZd`, `.M63kCb`) e do cartão central do Simulador.
- **Soft Porcelain Off-White (`#F9F9F9` / `#FAFAFA`)** — Superfície neutra de apoio (`zinc-50` na área interna do Simulador) e cor de texto claro sobre fundos escuros e bordô.
- **Blush Bordeaux Surface (`#FAF4F5`)** — Superfície rosada muito suave (`bordo-surface`) usada para destacar o bloco final de roteamento ES/PA sem perder leveza.
- **Neutral Mist (`#F4F4F5`)** — Fundo secundário discreto (`zinc-100`) usado no rodapé de conformidade ética do Simulador.
- **Obsidian Charcoal (`#1C1C1C`, com áreas em `#000000`)** — Faixas escuras de contraste (`.qeLZfd`), barra superior fixa (`.zDUgLc`) e fundo das seções de destaque no Google Sites.

### Brand, Accent & Interactive (Marca, Destaques e Ações)
- **Signature Deep Bordeaux (`#4A1521`)** — Cor assinatura da marca no Simulador (`bordo.DEFAULT`): cabeçalho do simulador, bordas de hover/seleção, cartões de opção selecionados e botões principais de atendimento ES e PA.
- **Velvet Burgundy Dark (`#340C15`)** — Tom mais profundo do bordô (`bordo.dark`) usado nas extremidades de profundidade do cabeçalho do Simulador.
- **Warm Wine Light (`#722434`)** — Estado hover dos botões bordô (`bordo.light`).
- **Marsala Wine (`#673336`)** — Tom bordô institucional aplicado pelo tema Google Sites na abertura (`.lQAHbd`), no banner principal (`.O13XJf`) e no rodapé.
- **Imperial Gold (`#D4AF37`)** — Acento nobre da marca (`dourado.DEFAULT`): barra de progresso ativa, selo *"Triagem Eletrônica"*, borda de seleção ativa e anel de carregamento.
- **Champagne Gold (`#F5E8C7`)** — Dourado claro (`dourado.light`) usado em legendas secundárias sobre fundo bordô.
- **Antique Gold (`#AA8820`)** — Dourado escurecido (`dourado.dark`) usado em rótulos de categoria sobre fundo claro para manter contraste.
- **Deep Petrol Teal (`#1B4557`)** — Cor primária de botões e links do tema Google Sites (`.QmpIrf`, `.aw5Odc`, `.CbiMKe`).
- **Sage Mint Divider (`#D5E4D9`)** — Cor de filetes e divisores horizontais em seções escuras do Google Sites (`.qeLZfd .iwQgFb`).
- **WhatsApp Action Green (`#25D366`)** — Círculo de destaque do ícone do WhatsApp nos botões finais de roteamento ES e PA.

### Typography & Text Hierarchy (Hierarquia de Texto)
- **Deep Charcoal Ink (`#18181B` / `#1C1C1C`)** — Títulos principais, rótulos fortes e texto de destaque em superfícies claras (`zinc-900`, `.tpmmCb`).
- **Editorial Slate Body (`#27272A` / `#434343`)** — Corpo de texto principal (`zinc-800`, `.qnVSj`, `.zfr3Q`).
- **Muted Gray (`#666666`)** — Textos auxiliares, legendas e metadados (`.Glwbz`, `.TMjjoe`).
- **Inverse Crisp White (`#FFFFFF` / `#F9F9F9`)** — Títulos e textos sobre faixas bordô (`#4A1521` / `#673336`) e escuras (`#1C1C1C`).

### Functional States (Estados e Bordas)
- **Subtle Neutral Border (`#E4E4E7` / `rgba(0,0,0,0.10)`)** — Bordas padrão de cartões e divisores em fundos claros (`zinc-200`, `.Mt0nFe`).
- **Terracotta Accent / Alert (`#CC4125`)** — Cor de destaque/alerta aplicada em divisores sobre seções bordô (`.lQAHbd .iwQgFb`).
- **Focus Ring (`#1B4557` / `#4A1521`)** — Anel de foco duplo (`2px` branco + `4px` cor institucional) observado nos links do tema Google Sites.
- **Estados funcionais não observados no código ao vivo:** `success` (além do verde WhatsApp `#25D366`) e `warning` explícitos não estão definidos no site atual (*unknown*).

---

## 3. Typography Rules

O site combina a tradição editorial de serifas clássicas nos títulos com a neutralidade geométrica da família **Inter** para leitura de interface e textos corridos.

### Font Families
1. **Playfair Display (Títulos e Display):** Serifa de alto contraste inspirada na tipografia editorial clássica. Transmite autoridade jurídica, elegância e feminilidade sóbria. Carregada em `600`, `700`, `900` e itálico (`600i`).
2. **Cinzel (Display / Monograma):** Serifa lapidar em caixa alta carregada no Simulador (`600`, `700`), ideal para monogramas (`F&G`), selos e assinaturas institucionais.
3. **Inter (Corpo, Navegação e Controles):** Sans-serif limpa e funcional (`400`, `500`, `600`, `700`), usada nos parágrafos, itens de menu, opções clicáveis e rodapé.

### Hierarchy & Weights
| Papel | Família | Desktop | Tablet | Mobile | Peso | Uso real no site |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`.duRjpb`)** | Playfair Display | `50pt` (~67px) | `43pt` (~57px) | `34pt` (~45px) | `700` | Título principal de impacto |
| **Section Heading (`.JYVBee`)** | Playfair Display | `26pt` (~35px) | `24pt` (~32px) | `21pt` (~28px) | `700` | Abertura de blocos temáticos |
| **Subheading (`.OmQG5e`)** | Playfair Display | `18pt` (~24px) | `17pt` (~23px) | `17pt` (~23px) | `600` | Subtítulos e cabeçalho do Simulador (`24px`) |
| **Body Destaque (inline)** | Inter | `15pt` (~20px) | `15pt` (~20px) | `15pt` (~20px) | `400` | Blocos narrativos institucionais |
| **Body Padrão / Botões** | Inter | `12pt–14pt` (16–18px) | `12pt–14pt` | `12pt–14pt` | `400 / 600` | Textos de apoio, opções do simulador (`16–18px`) |
| **Navegação (`.PsKE7e`)** | Inter | `12pt` (~16px) | `12pt` (~16px) | `12pt` (~16px) | `400 / 700` | Itens de navegação no topo |
| **Labels / Badges** | Inter | `12px` | `12px` | `12px` | `600 / 700` | Badges em caixa alta com tracking aberto (`tracking-widest`) |

### Spacing Principles
- **Títulos:** tracking levemente fechado (`-0.015em` a `-0.005em`) e entrelinha justa (`1.15`–`1.25`) para presença editorial.
- **Corpo:** no site Google Sites atual há uso recorrente de `text-align: justify` (11 ocorrências) e `text-align: center` (12 ocorrências). **Recomendação de evolução:** preferir alinhamento à esquerda com largura máxima de `60–65ch` e entrelinha `1.5`–`1.6` para melhor leitura em telas móveis (especialmente público 53+).
- **Rótulos em caixa alta:** sempre acompanhados de `letter-spacing` amplo (`0.06em` a `0.10em`).

---

## 4. Component Stylings

### Buttons
- **Botão Institucional Google Sites (`.QmpIrf`):** preenchimento sólido em **Deep Petrol Teal (`#1B4557`)** ou **Marsala Wine (`#673336`)** em faixas claras, texto `#F9F9F9`, altura compacta (`27pt` / `36px`), fonte `Inter 12pt`.
- **Botões de Opção do Simulador (`.tap-btn`):** largura total (`w-full`), preenchimento generoso (`16px–20px`), cantos arredondados (`12px` / `rounded-xl`), borda `2px` em `#E4E4E7` sobre `#FFFFFF`, hover para borda `#4A1521` e feedback tátil ao toque (`active: scale(0.97)` em `150ms cubic-bezier(0.4, 0, 0.2, 1)`).
- **Estado Selecionado (`.chip-selected`):** fundo **Signature Deep Bordeaux (`#4A1521`)**, texto `#FFFFFF`, borda **Imperial Gold (`#D4AF37`)** e sombra difusa bordô (`0 4px 10px rgba(74, 21, 33, 0.25)`).
- **Botão de Roteamento WhatsApp (ES / PA):** fundo `#4A1521` (hover `#722434`), texto branco em duas linhas (título + subtítulo em `#F5E8C7`), borda sutil dourada (`rgba(212, 175, 55, 0.30)`), bandeira SVG do estado à esquerda e selo circular verde `#25D366` (`40x40px`) com ícone do WhatsApp à direita.

### Cards & Containers
- **Contêiner Principal do Simulador:** largura máxima contida (`max-w-lg` / `512px`), fundo `#FFFFFF`, borda `1px` `#E4E4E7`, cantos generosos (`16px` / `rounded-2xl`), sombra elevada (`shadow-xl`), cabeçalho em gradiente bordô (`#340C15` → `#4A1521` → `#340C15`) com linha inferior dourada (`border-dourado/30`).
- **Caixa de Análise Prévia:** fundo `#FFFFFF`, borda esquerda espessa de `4px` em `#4A1521`, cantos arredondados à direita (`rounded-r-xl`), sombra sutil (`shadow-sm`) e badge de categoria em fundo bordô translúcido (`rgba(74, 21, 33, 0.10)`).
- **Bloco de Roteamento Final:** superfície `#FAF4F5` com borda sutil bordô (`rgba(74, 21, 33, 0.10)`) e `rounded-xl` (`12px`).

### Navigation
- **Site atual:** barra superior fixa (`position: fixed`, `z-index: 100`) sobre fundo escuro (`#1C1C1C`, transparente no topo do hero e sólida ao rolar), com tipografia `Inter` em `#F9F9F9` e estado ativo em negrito (`.M9vuGd`). Como o site atual é página única (*one-page*), não possui menu complexo de subpáginas.

### Domain-Specific Component: Simulador de Direitos
- Fluxo guiado em **5 camadas sequenciais (`.view-layer`)** com transição de entrada suave (`opacity 0→1`, `translateY 10px→0`, `300ms ease-out`):
  1. Seleção de área (no site antigo: Previdenciário e Consumidor; na nova landing de campanha: foco exclusivo em Previdenciário/Aposentadoria).
  2. Seleção da situação específica em cartões verticais de toque amplo.
  3. Contexto de tempo / perfil em grade responsiva (`1` coluna no mobile → `3` colunas em `sm+`).
  4. Tela de processamento com indicador circular dourado (`#D4AF37`).
  5. Análise prévia + roteamento para **WhatsApp ES (`5527997029225`)** ou **WhatsApp PA (`5594991191037`)** com disparo prévio de conversão Google Ads (`AW-17741704164/HFrPCLuf5MAdEOTX84tC`) via `event_callback` e fallback de `800 ms`.
- Rodapé interno de conformidade: faixa `#F4F4F5` com ícone informativo e selo *"Atuação conforme Código de Ética da OAB"*.

---

## 5. Layout Principles

### Grid & Structure
- **Site Google Sites:** arquitetura *one-page* vertical com **17 seções empilhadas**, alternando 3 temas de fundo (`#FFFFFF`, `#000000`/`#1C1C1C`, `#673336`) para criar ritmo visual entre texto institucional, galerias de fotos (3 pares de imagens lado a lado nas seções 10–12), o Simulador centralizado (seção 5) e o rodapé institucional (seção 17).
- **Largura e Breakpoints observados no CSS:**
  - Mobile estreito: `<= 479px` (banner `250px`, margem lateral `3.75%`)
  - Mobile largo / Phablet: `480px – 767px` (`max-width: 544px`, margem lateral `2.5%`)
  - Tablet / Laptop: `768px – 1279px`
  - Desktop largo: `>= 1280px`

### Whitespace Strategy
- Ritmo vertical principal em seções: `56px` (`padding-top` e `padding-bottom` em `.LB7kq`), reduzido para `24px` (`1.5rem`) em blocos intermediários.
- No Simulador: espaçamento interno consistente em múltiplos de `4px` (`p-5` = `20px` no mobile, `p-6` = `24px` em `sm+`, `gap-3` / `gap-4` entre botões).

### Alignment & Visual Balance
- Abertura e Simulador centralizados; narrativa institucional distribuída em colunas balanceadas com fotografia real das advogadas e da atuação em Vitória (ES) e Goianésia do Pará (PA).
- Rodapé institucional em bloco único de alto contraste com os dois endereços completos, telefones diretos e link `@ferreguetegregorio`.

### Diagnóstico de Evolução (Identidade Atual → Landing 53+ & OAB)
Ao transpor a identidade do site atual para novas páginas de captação (como a Landing Aposentadoria), manter e ajustar os seguintes pontos:
1. **Unificar os dois tons de bordô:** consolidar `#673336` (Google Sites) e `#4A1521` (Simulador) em uma hierarquia intencional (`#4A1521` como primária e `#673336` como variação secundária), eliminando o conflito com o azul petróleo `#1B4557` quando não for necessário.
2. **Atenuar blocos pretos puros (`#000000`):** substituir faixas pretas chapadas por superfícies claras quentes (`#FFFFFF` / `#FAF4F5` / creme `#F7F3EC`) para maximizar conforto de leitura em 53+.
3. **Eliminar `iframe` e trava de zoom:** no Simulador atual (`embed_2.html`), o `<meta viewport>` usava `maximum-scale=1.0, user-scalable=no` dentro de um iframe do Google Sites — na nova arquitetura, manter o simulador no mesmo HTML e sempre permitir zoom de pinça.
4. **Conformidade OAB (Provimento 205/2021):** o site institucional antigo contém depoimentos de clientes e expressões de resultado (*"Lutamos pelos seus direitos"*, *"garante o melhor valor"*). Em páginas de captação/anúncios, manter apenas a identidade visual e os fatos institucionais (história desde 2018, Dra. Brena Ferreguete, Dra. Eliane Gregório, Vitória/ES e Goianésia do Pará/PA, atuação urbana e rural), sem depoimentos, sem preço/gratuidade e sem promessas de resultado.

---

## 6. Design System Notes for Stitch Generation

### Language to Use
Descreva o visual como: *"escritório de advocacia boutique liderado por duas mulheres, elegante, sóbrio, acolhedor e confiável, com contraste nítido para leitura confortável de público 53+, superfícies claras quentes, tipografia serifada clássica nos títulos e detalhes contidos em bordô profundo e dourado fosco — sem aparência de startup SaaS, sem gradientes neon e sem excesso de ícones genéricos."*

### Color References
- **Deep Bordeaux (`#4A1521`)** — Cor assinatura institucional para títulos principais, cabeçalho do simulador, estados ativos e elementos de confiança.
- **Marsala Wine (`#673336`)** — Tom bordô secundário para faixas institucionais ou rodapé de contraste.
- **Imperial Gold (`#D4AF37`)** e **Antique Gold (`#AA8820`)** — Acento editorial único e contido para divisores finos, barra de progresso e destaque sutil.
- **Pure White (`#FFFFFF`)** e **Blush Bordeaux Surface (`#FAF4F5`)** — Superfícies principais claras e respiráveis.
- **Deep Charcoal Ink (`#1C1C1C`)** e **Editorial Slate (`#434343`)** — Textos de altíssimo contraste sobre fundo claro.
- **WhatsApp Action Green (`#25D366` / versão sóbria `#1B7A43` para botão preenchido com texto branco)** — Elemento de reconhecimento imediato do canal de atendimento no WhatsApp.

### Component Prompts
1. **Hero Institucional:** *"Asymmetric editorial hero on a warm light canvas (`#FFFFFF` / `#FAF4F5`) with a classic Playfair Display serif headline in Deep Bordeaux (`#4A1521`), subtle Antique Gold (`#AA8820`) accent line, generous 18–20px Inter body copy in Deep Charcoal (`#1C1C1C`), a single high-contrast primary CTA button, and a large real portrait frame of the two female lawyers with a solid caption card underneath."*
2. **Simulador de Direitos:** *"Centered interactive legal triage card (`max-width 560px`, `16px` rounded corners, subtle shadow) with a Deep Bordeaux (`#4A1521`) header bar and Imperial Gold (`#D4AF37`) step progress bar, large 56px full-width selection buttons on crisp white with `2px` neutral borders turning Deep Bordeaux with gold highlight when selected, ending on a Blush Bordeaux (`#FAF4F5`) summary panel with ES and PA WhatsApp routing buttons."*
3. **Rodapé Institucional:** *"Clean high-contrast footer listing Ferreguete & Gregório Advocacia, both regional units (Vitória - ES and Goianésia do Pará - PA) with addresses and WhatsApp phone numbers, Instagram handle `@ferreguetegregorio`, and a discreet OAB Provimento 205/2021 compliance notice."*

### Incremental Iteration
- Priorize fotografia real das advogadas e tipografia espaçada antes de adicionar novos blocos decorativos.
- Em edições futuras no Stitch, ajuste uma dimensão por vez (ex.: contraste de botões ou escala tipográfica mobile) sem alterar a estrutura do Simulador de Direitos nem a paleta central bordô + dourado sobre fundos claros.
