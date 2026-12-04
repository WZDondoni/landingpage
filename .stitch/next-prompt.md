---
page: landing-aposentadoria
---
Etapa final de integração técnica da Landing Aposentadoria (Ferreguete & Gregorio) em `site/public/index.html` e `site/public/landing-aposentadoria.html`, preservando integralmente o design gerado no Stitch (`projects/3709108187439408964`, tela `324c5aaf63ee494a962d98626e6854a3`).

**DESIGN SYSTEM (REQUIRED):**
- Plataforma: Web responsiva, leitura e botões pensados para celular em primeiro lugar (público 53+).
- Tema: Claro, sóbrio, institucional e de alto contraste (OAB — Provimento 205/2021).
- Fundo Principal: Branco Quente (`#FAFAF8`); Cartões: Branco Puro (`#FFFFFF`) com borda `#DCE2EA`; Superfície Secundária: Cinza Claro Suave (`#F2F4F7`).
- Primária: Azul Marinho Profundo (`#1B365D`); Ação / CTA: Verde Musgo Sóbrio (`#1F6F50`) com texto `#FFFFFF`; Detalhe Terciário: Bronze Discreto (`#9A7B4F`).
- Tipografia: Merriweather (títulos) + Source Sans 3 (corpo 18px+ e botões 54px+).

**Page Structure & Next Tasks:**
1. **Google Tag no `<head>`:** Inserir `G-C5B13WDPXH` e `AW-17741704164` diretamente no `<head>`, sem iframe.
2. **Lógica de conversão e WhatsApp no botão final (`#btn-falar-advogada`):** Ao concluir o Simulador de Direitos (Passo 3), disparar o evento de conversão `AW-17741704164/HFrPCLuf5MAdEOTX84tC` com `event_callback` e fallback de `800 ms` antes de abrir o WhatsApp correspondente ao estado escolhido (`ES`: `5527997029225`, `PA`: `5594991191037`) com a mensagem `"Oi, preciso de uma advogada."`.
3. **Validação:** Verificar disparo no Google Tag Assistant e no GA4 em tempo real antes de publicar e apontar `www.ferreguetegregorio.adv.br`.
