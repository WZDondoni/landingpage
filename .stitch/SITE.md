# SITE.md — Landing Aposentadoria

## Stitch Project
- **Project ID:** `3709108187439408964` (`projects/3709108187439408964`)
- **Design System:** `assets/c528e21aff254cb0b55ce86783aeb24a` (*Ferreguete & Gregorio Institucional*)
- **Screen (`landing-aposentadoria`):** `324c5aaf63ee494a962d98626e6854a3`

## Sitemap
- [x] `/` — Landing Aposentadoria (única página, é o escopo deste projeto) — gerada no Stitch e integrada em `site/public/index.html` e `site/public/landing-aposentadoria.html`

## Roadmap
1. [x] Landing principal com hero, serviços e Simulador de Direitos — gerada no Stitch e integrada em `site/public/` (primeiro baton concluído; sem Google Tag nem lógica do WhatsApp).
2. [x] Google Tag (`G-C5B13WDPXH` + `AW-17741704164`, sem iframe) e lógica do botão final do Simulador (`AW-17741704164/HFrPCLuf5MAdEOTX84tC` com `event_callback` + fallback de 800 ms antes de abrir WhatsApp ES/PA) implementados em `site/public/index.html` e `site/public/landing-aposentadoria.html`.
3. [ ] Teste no Tag Assistant + GA4 em tempo real, antes de apontar o domínio.
4. [ ] Publicar em endereço de teste, apontar `www.ferreguetegregorio.adv.br`, validar a conversão em 24 a 48h, e só então criar a campanha de Pesquisa.

## Conteúdo que não pode ser inventado
Serviços: aposentadoria por idade, revisão de valores, benefício negado,
BPC/LOAS e auxílios do INSS. Telefones e mensagem do WhatsApp conforme
DESIGN.md. Não inventar depoimentos, números ou resultados.
