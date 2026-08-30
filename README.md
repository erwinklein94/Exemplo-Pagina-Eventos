# PULSO 2026 · Exemplo de página de eventos

Site demonstrativo para apresentar o serviço de criação de páginas para conferências, congressos, workshops e encontros corporativos.

**Site:** https://erwinklein94.github.io/Exemplo-Pagina-Eventos/

**Tudo é fictício:** evento, convidados, local, agenda, preços e ingressos. Não existe pagamento, reserva, emissão de ingresso, envio de e-mail ou armazenamento de dados de formulário. As imagens são originais geradas com IA; veja [créditos e prompts](CREDITS.md).

## Experiência

- Identidade editorial em creme, carvão, laranja e verde suave.
- Página responsiva com apresentação, diferenciais, convidados e local.
- Programação em abas de manhã e tarde, operável por teclado.
- Dois ingressos com inscrição simulada e confirmação local.
- Download de calendário explicitamente identificado como demonstração.
- Perguntas frequentes, atalhos internos, foco visível e movimento reduzido.
- Metadados de compartilhamento, imagem social e página 404 personalizada.
- `noindex` evita anunciar um evento fictício nos buscadores.

## Organização

```text
app/event-page.tsx         Página e interações
app/globals.css            Identidade e estilos responsivos
app/layout.tsx             Metadados e idioma
app/page.tsx               Entrada da exportação estática
lib/event.ts               Conteúdo, programação e ingressos
components/ui/             Primitivos acessíveis utilizados
public/                    Imagens e arquivos públicos
scripts/                   Preparação e verificação de publicação
tests/event.test.ts        Testes de conteúdo, caminhos e calendário
.github/workflows/         Deploy automático ao atualizar main
```

React + TypeScript sobre Vinext, com CSS separado e componentes shadcn/Base UI. O GitHub Pages recebe somente HTML, CSS, JavaScript e imagens estáticos; não há servidor de aplicação.

## Desenvolvimento

Use Node.js 22.13+ e pnpm 11.19.0:

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm validate
pnpm build
pnpm prepare:pages
node scripts/validate.mjs --dist
```

Em Windows, determinadas versões de Vinext/workerd podem apresentar uma falha de encerramento depois de gerar a exportação. O deploy é construído e validado no Linux pelo GitHub Actions; não se deve ignorar falhas reais de compilação.

## Publicação

O repositório usa **Settings → Pages → Source: GitHub Actions**. Cada push na `main` instala dependências fixadas, executa testes, compila, prepara os assets e verifica todos os caminhos antes de publicar `dist/client`.

`assetPrefix` usa `/Exemplo-Pagina-Eventos`. A etapa `prepare:pages` remove a pasta física duplicada criada pelo exportador, preservando o prefixo das URLs. Isso evita publicar HTML sem CSS/JavaScript.

Depois de publicar, `node scripts/validate.mjs --live` confere a página e todos os arquivos CSS/JS, imagens e calendário via HTTP e valida os tipos de conteúdo.

Para criar um projeto real, personalize `lib/event.ts`, imagens, textos, metadados e identidade. Substitua as simulações por integrações autorizadas e configure tratamento de dados, inscrição e pagamentos adequados ao projeto. O portfólio existente não é alterado por este repositório.
