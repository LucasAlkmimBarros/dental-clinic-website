# Consultório do Dr. Fernando Barros

Vite, React, TypeScript e Tailwind. O site público tem início em `/` e um guia em `/como-chegar/`. O build grava HTML com conteúdo, links, metadados e JSON-LD nas duas rotas. O React hidrata as páginas para o menu móvel, cópia e compartilhamento.

## Rodar e conferir

Use Node 22 LTS e npm. Para os testes de navegador, instale Google Chrome.

```sh
npm ci
npm run dev
```

Outra opção é conferir o resultado de produção localmente.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run preview -- --port 4173
```

Abra [início](http://localhost:4173/) e [guia](http://localhost:4173/como-chegar/). Os testes usam somente os arquivos de dist com as requisições interceptadas. Não fazem contato externo. O teste de eventos inspeciona a fila do SDK da Vercel antes do envio. Contabilização depende do plano e da configuração do projeto.

## Manutenção

- `src/clinic.ts` concentra cadastro, destinos, coordenadas da ficha do Maps, metadados e dados estruturados. Ao alterar horários ou cadastro, revise também os textos visíveis, `public/mapa-loja-c.svg`, links, testes, canonical, sitemap, robots e Perfil da Empresa. Preserve a verificação em `index.html`.
- `src/App.tsx` contém as perguntas de clínica geral. Valide mudanças com o profissional. Não use títulos sem registro.
- As fotos originais permanecem disponíveis. No layout use as versões WebP sem metadados, em duas larguras. As fontes vêm dos pacotes Fontsource. Use apenas fotos atuais da fachada após a reforma.
- O mapa simplificado do guia usa o ponto do consultório e o traçado de ruas do [OpenStreetMap](https://www.openstreetmap.org/way/171847498). Mantenha o [crédito e a licença](https://www.openstreetmap.org/copyright) visíveis. O [CEP 30668-320](https://viacep.com.br/ws/30668320/json/) também traz Santa Cecília. A referência a bairros próximos não altera o endereço do Perfil.
- `scripts/render.mjs` roda depois do Vite, sem servidor em produção. Configure build como `npm run build` e saída `dist`. O comando avulso `vite build` pula a geração estática.
- `src/analytics.ts` ativa a medição só no domínio oficial em produção. Não acrescente URL livre, identificadores ou conteúdo de atendimento. O código aceita apenas duas combinações fixas de campanha e ignora origens de referência fora da lista permitida. O contexto de campanha vale apenas para a página de entrada.
- As variantes descartáveis estão somente na branch local `codex/prototipo-jatoba`, em `/?variant=A`, B ou C, via `npm run dev`. A direção escolhida foi a abertura com o retrato.

## Licença

Os textos e as fotos pertencem ao consultório. Dependências e fontes seguem suas respectivas licenças.
