# DESIGN.md — Landing Aposentadoria — Ferreguete & Gregorio

## Público
Pessoas de 53 anos ou mais, em Espírito Santo e Pará, que querem saber se já
podem se aposentar, revisar o valor do benefício ou recorrer de um benefício
negado pelo INSS. Texto grande e legível, botões grandes, celular em primeiro lugar.

## Tom
Sóbrio, confiável, de escritório de advocacia. Nada de promessa de resultado.
Nada de "garantimos sua aposentadoria", "lutamos pelo seu direito" ou
linguagem de anúncio genérico de IA. Regras da OAB (Provimento 205/2021).

## Layout
- Hero claro: título sobre aposentadoria, subtítulo curto, botão do simulador.
- Seção curta de serviços: aposentadoria por idade, revisão de valores,
  benefício negado, BPC/LOAS e auxílios do INSS.
- Simulador de Direitos em destaque, no centro da página, com passos simples.
- Rodapé com ES e PA, telefones e aviso de que o atendimento é por WhatsApp.

## Tipografia e cor
- Fonte legível, corpo grande (mínimo confortável para 50+), títulos claros.
- Paleta sóbria, contraste alto, sem gradiente chamativo nem fundo escuro
  com texto pequeno.
- Botão principal bem visível, com texto de ação, não só um ícone.

## Regras técnicas (não negociáveis)
- Google Tag no `<head>`: G-C5B13WDPXH + AW-17741704164. Sem iframe.
- Simulador no mesmo documento HTML.
- Botão final do simulador dispara a conversão
  AW-17741704164/HFrPCLuf5MAdEOTX84tC com event_callback + fallback de 800 ms,
  antes de abrir o WhatsApp.
- ES 27997029225 · PA 94991191037 · Mensagem: "Oi, preciso de uma advogada."

## Referência extraída de ferreguetegregorio.adv.br
- Nome oficial: Ferreguete & Gregório Advocacia (Dra. Brena Ferreguete e Dra. Eliane Gregório, desde 2018).
- Paleta oficial: Bordô (`#4A1521` / `#673336`), Dourado (`#D4AF37`), superfície clara (`#FAFAF8`, `#FFFFFF`, `#FAF4F5`), texto grafite (`#1C1C1C`).
- Tipografia oficial: `Playfair Display` (títulos), `Cinzel` (monograma `F&G`) e `Inter` (corpo 18px+ e botões 54px+).
- Unidades: Vitória - ES (`Rua Presidente Epitácio Pessoa, nº 17, República`) e Goianésia do Pará - PA (`Rua São Luís, nº 06, Centro`) · Instagram `@ferreguetegregorio`.
- Filtrado do site antigo (não usar na landing): depoimentos, Direito do Consumidor e expressões de promessa de resultado.
