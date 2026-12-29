# saude — dashboard pessoal de saúde

Single-file HTML (`index.html`) com abas: Exames de Sangue, Genética, Bioimpedância,
Dieta, Treinos (periodização), Treino Alternativo (musculação + corrida), Diário de
Treino, Balanço do dia, Endoscopia, Sono, Qualidade de Vida, Medicações. Publicado via
GitHub Pages (`master`). O site é **público por decisão do Luiz**.

## Preferências do usuário (Luiz)

- **Prioridade atual: perder gordura, não ganhar massa.** Ao dar recomendações de
  dieta/treino, otimizar para perda de gordura — não sugerir abordagens de
  recomposição corporal ou ganho de massa como se fossem o objetivo, a menos que o
  usuário peça explicitamente para mudar de prioridade.
- Condição relevante: **condromalácia patelar grau 2 bilateral** — sempre considerar
  impacto/ROM ao sugerir exercícios de perna.
- **Fundoplicatura robótica total em 16/11/2026.** O cirurgião liberou treinar, "só não
  forçar abdômen": sem exercício abdominal, sem Valsalva (expirar no esforço), sem bebida
  gasosa (não consegue arrotar). **Esforço intenso (limiar/tiros) e peito pesado liberados**
  pelo cirurgião (informado em 11/12/2026); as restrições de abdômen continuam.
- Objetivo de corrida em andamento: voltar a correr 10 km em 50 min (ver planilha em
  `tab-treino-alt`). Prefere correr em jejum.
- **Volume de corrida (11/12/2026):** quer progressão **agressiva**, não conservadora.
  Metas: 40 → 45 → 50 → 40 (descarga) → 55 → 60 → 65 → 50 km/sem, depois 60–65.
  5 corridas/semana: seg fácil · ter tiros · qui limiar · sex fácil · **sáb longão**
  (domingo se não der); dias seguidos liberados por ele. Musculação: seg A · ter B · qua C ·
  qui A · sex B · dom C (sábado sem musculação; se o longão for no domingo, a perna sai).
  Janeiro/2027: viagem — metas viram teto, ele vai tentar correr.
  Limite que não muda: longão ≤ +10% da maior corrida dos últimos 30 dias (Frandsen, BJSM 2025).
- Quem decide é o Luiz. Estilo: português, direto, sem enrolação, tela de celular.

## Fluxo de trabalho (padrão desta sessão contínua)

O Luiz manda prints do Apple Fitness (treinos), relatos de refeições (texto/foto) e
perguntas. **A cada registro: editar o HTML e publicar em `master` sem pedir confirmação**
(salvo se ele pedir para segurar). Passos:

1. `git pull --rebase -q`.
2. Editar `index.html` por script Python que preserva CRLF (`\r\n`) e usa substituições
   com `assert` de unicidade (`rep(old, new)`).
3. Validar: `./tools/validate.sh` (sintaxe dos `<script>`, carga no jsdom → `errors: []`,
   e a aba Balanço do dia).
4. `git add index.html && git commit` (com as linhas de atribuição pedidas pelo ambiente)
   → `git pull --rebase -q` → `git push origin master`.

- **Pesos informados são do alimento cozido/pronto**, salvo quando ele avisar que é cru.
  Quando não passar o peso é porque não sabe: **estimar** (sem perguntar).
- Iogurte "da fazenda" = **Fazenda Bela Vista natural desnatado** 170 g (confirmado em
  11/12): ~72 kcal · ~6,5 g proteína · ~10 g carbo · 0 g gordura.
- Saúde (11/12/2026): clomifeno ~12,5 mg/dia, vai subir para **25 mg/dia**; urologista já
  consultado, retorno após os 40 anos; cirurgia de **desvio de septo e garganta** em 2027
  (apneia leve na polissonografia de 19/08/2026). Não registrar exercícios/cargas da
  musculação (ele não quer).

## Formato da resposta no chat (preferências permanentes)

Respostas curtas e organizadas, nesta ordem:
1. Última refeição/treino em uma linha (kcal + macros).
2. **"Dia: X de 2.000 kcal (faltam Y)"** com bullets Proteína / Carboidrato / Gordura /
   Fibras no formato `Ng (meta M) · % · g/kg`.
3. Uma única **"Próxima refeição"**.
4. **"Atenção"** (no máximo uma linha).
5. **"Premissas"** (estimativas e suposições; pergunta só se for necessária).

Regras: quando faltar rótulo/tabela de um produto, **pesquisar na internet antes de
estimar**. Rótulo manda mais que TACO. Citar fontes de busca com tags de citação só no
chat, nunca nos arquivos. Sugestões de "o que falta para as 2.000 kcal" ficam no chat,
não no site.

Metas adotadas (exibidas no card "🎯 Metas vigentes" da aba Dieta; ajustar se o Luiz pedir): **2.000 kcal/dia fixas**
(desde 30/11/2026); peso de referência 86,5 kg (bioimpedância 01/12); proteína **173 g**
(2,0 g/kg); gordura **~60 g** (~27%); carboidrato **~190 g** (resto); fibras **~28 g**
(14 g/1.000 kcal). Sintomas × alimentos são acompanhados; suspeitos de estufamento:
volume/velocidade, gordura à noite, lactose (leite, whey, iogurte, requeijão, leite
condensado), trigo, maçã, inulina (bebida vegetal), água de coco >150 ml, sorbitol e
efervescência (comprimidos).

## Estrutura do HTML (onde editar)

- Abas: `.tab[data-tab]` ↔ `.tabpane#tab-*`. Sub-abas do Treino: `sub-treino-alt` (semana),
  `sub-diario` (sessões + narrativas), `sub-dash` (dashboard). Chart.js 4.4.1.
- **Card "Semana atual"** (`#sub-treino-alt`): `<li class="ex done|todo">` por dia com
  `ex-name`, `ex-sets`, `ex-det` (`.act` por atividade + `.act.kcl[.plan]` com
  `🔥 Exercício ~X kcal` e `Dia ~Y kcal`). `wk-sum` = `wk-stats` (km planejado/realizado)
  + `wk-bar` + `wk-types` (Planejado × Realizado). Dia = 2.190 + exercício.
- **Tabela "Sessões registradas"** (`sub-diario`, 9 colunas: Data, Atividade, Duração,
  Distância, Cal. ativas — estimativa ajustada, Ritmo, BPM, Esforço, Passos). Linhas novas
  entram ao fim do bloco do dia; narrativas ✅ (`div.disc` verde) vão depois da anterior.
- **Diário alimentar** (aba Dieta, `#refeicoes-registradas`): `<details class="daygroup"
  id="dia-AAAA-MM-DD"><summary>dd/mm/aaaa (dia) — Total: ~X kcal · Saldo: ~Y kcal</summary>`
  com blocos `.meal` (`.mt`, `<li>… <span class="kc">~N kcal</span>`, `.mtot`).
  Grupos novos entram antes de `<!-- fim-refeicoes-registradas -->`; refeição nova antes do
  `</details>` do grupo. Saldo = 2.000 − Total. Atualizar o `summary` a cada refeição.
- **Peso** (aba Balanço, `#ps-kpis`/`#ps-c1`): array `PESOS` no último `<script>` —
  acrescentar `['AAAA-MM-DD', kg, 'balança']` a cada pesagem que ele mandar (média de 7 dias
  e gráfico são automáticos). Meta 78 kg com 14% de gordura (`META_PESO`; definida em 29/12/2026).
- **Pendências** (aba Balanço, card "📌 Próximos passos e pendências"): lista estática;
  atualizar quando algo for resolvido ou surgir data nova.
- **Metas de volume** (`#lg-teto` + `#vol-meta` no card "📈 Metas de volume semanal"): teto do
  longão e gráfico calculados das corridas dos cards semanais; metas no objeto `META`
  (segunda-feira da semana → km) no último `<script>`.
- **Macros por dia** no diário alimentar: calculados automaticamente das linhas `.mtot`
  (formato `· ~N g proteína · ~N g carbo · ~N g gordura · ~N g fibra`). Sempre escrever o
  subtotal nesse formato.
- Análises antigas do Diário de Treino são recolhidas automaticamente (anteriores à
  segunda-feira da semana atual).
- **Aba Balanço (15/12/2026):** sem gráficos; `#bd-weeks` é gerado por JS em blocos por **mês → semana → dia** (treino + dieta do dia, lidos dos cards semanais e do diário). Os gráficos (peso `ps-c1` e comi × gasto `bd-c1`) ficam no sub-tab **Dashboard** do Treino.
- **Balanço do dia / Dashboard**: JS lê `.qcard li.ex`, `.kcl` e as regex
  `/Exerc[ií]cio\s*~?([\d.]+)/` e `/Dia\s*~?([\d.]+)/`; dias `.kcl.plan` são futuros.
  O acumulado conta só dias fechados (déficit em kg ≈ kcal/7.700).

## Convenções de cálculo

- Zonas de FC (Apple Watch): Z1 <137 · Z2 138–148 · Z3 149–159 · Z4 160–170 · Z5 171+.
- Gasto: corrida ≈ ×0,90 das calorias ativas do Watch; musculação ≈ ×0,70–0,80 (uso ~0,75).
  Basal: TMB 1.868 + NEAT ~290 = **2.190 kcal em dia de repouso**.
- TACO: arroz branco cozido 128 kcal/100 g; pão francês 300/100 g; peito de frango
  grelhado 159/100 g (P 32, G 2,5); sobrecoxa sem pele assada 233/100 g; ovo ~72 kcal
  (clara ~17, gema ~55); batata inglesa assada 86/100 g; laranja baía 45/100 g;
  whey isolado New Millen Zero Lactose 30 g = 103 kcal (P 26); requeijão light ≈ 150/100 g;
  chocotone Lindt 386/100 g (P 6,9 · C 44 · G ~20); catchup zero ≈ 44/100 g.

## Estado em 12/12/2026 (dia 26 de pós-operatório)

- Semana 07–13/12 fechada em **37,19 km** (meta 40): Seg tiros; Qua 8,01 km; Qui limiar 4 km
  a 6'33" (175 bpm); Sex Treino C (corrida opcional não feita); **Sáb longão 15,00 km**
  (9'14"/km, 149 bpm, deriva de 139 → 163–166 bpm na segunda metade; calor úmido + cerveja
  na véspera) + 1,17 km de aquecimento; DUX Energy Kick antes e 1 gel Integralmédica no meio.
  Dom descanso. Próximo longão (19/12): teto **16,5 km** (referência 15,00 km de 12/12).
- 11/12 fechou em ~2.673 kcal (churrasco + 6 tulipas de cerveja + lanche + chocolate).
- 12/12 fechou em ~1.903 kcal (beliscos da tarde estimados em ~940 kcal, sem quantidades).
- 13/12 (dom): bike leve ~1:40 com a família (sem relógio, ~400 kcal estimadas) + força 50 min
  (grupo não informado); em jejum até 13:17. Padrão observado: chega à tarde com pouca comida
  e belisca muito. Pergunta em aberto: tirar Treinos A e B para diminuir o tronco (ele
  perguntou como diminuir músculos do tronco em 13/12; ainda não decidiu).
- **Semana 14–20/12** (meta 45 km; card "Semana atual" criado, 07–13/12 arquivada em "Semanas
  anteriores"): Seg 14/12 corrida 10,00 km (8'48"/km, 154 bpm — planejada fácil, mas 64 min
  acima da Z2) + Treino B 48 min (A e B trocados nesta semana). Ter 15/12 tiros 10/10 (9,24 km no
  dia; sem musculação — A não feito). Qua 16/12 Treino C 49 min (assumido). Plano: · Qui limiar + B · Sex fácil 5 km + A · Sáb longão 16,5 km · Dom C. Padrão recorrente: corridas "fáceis" saindo da Z2.
- **Semana 21–27/12** (meta 50 km; 14–20/12 arquivada com Qui–Sáb sem registro e bike 15,36 km no Dom 20/12):
  Seg 21/12 corrida "fácil" 7,88 km a 9'03"/km com 166 bpm e 40 min em Z5 (27°C, sol) + Treino A 43 min.
  Plano: Ter tiros + B · Qua C · Qui limiar + A · Sex fácil 8 km + B · Sáb longão 16,5 · Dom C.
  Em 17/12 ele pediu treino de força de manutenção (A e B com 2 séries, longe da falha) e perna (C) para
  crescer (3 séries, 1–2 RIR) — só no chat, sem mudar o HTML.
- 13/12 fechou em ~2.323 kcal (muito doce à noite: wafer, Chocottone, M&M's).
- Dias fechados: acumulado −9.965 kcal em 10 dias (≈ −1,29 kg, só ordem de grandeza).
  10/12 fechou em 1.917 kcal com ~925 kcal de exercício (déficit ~1.200/dia — maior que o
  planejado). 11/12 em andamento (whey + 4 ovos às 10:34; almoço será festa da empresa).
- Diagnóstico combinado: o déficit real (bioimpedância 22/09→01/12: −1,8 kg de gordura,
  ~200 kcal/dia) ficou bem abaixo do calculado (~700). Causas prováveis: dias muito
  oscilantes (324 a 3.299 kcal), registros incompletos, gasto do relógio superestimado,
  cirurgia/retenção e pouco estímulo de força. Próxima bioimpedância: **29/12–05/01**, de
  manhã, em jejum, sem exercício antes. Pesar todo dia pela manhã e olhar a média de 7 dias.
- Padrão que ajuda a fome: whey isolado + 4 ovos (2 com gema) de manhã.
- Eletrólito escolhido: **Ocean Drop em pó** (sem sorbitol, não efervescente; 3 g em 350 ml;
  260 mg Na, 240 mg K). Água pura até 1 h de corrida; gel de carboidrato dispensável no
  longão de 10 km (se usar: sem cafeína, sem polióis, testar antes; risco de dumping).

## Pendências / perguntas em aberto

- Batavo de 122 g de 10/12 assumido grego zero; passos de 09/12–11/12 não registrados.
- Doses atuais de zinco, D3+K2, metilfolato e B12; reforço da hepatite B (anti-HBs 8,8).
- Antigos: corrigir M&M's de 04/12 em ~13 kcal; cardápio de 2.000 kcal "seguro" na aba
  Dieta; Treino B de 04/12 não registrado; lanche da tarde de 02/12; marca do whey em
  dias antigos; peso do temaki; detalhes do Frappuccino.

## Ferramentas

- `tools/validate.sh` — validação completa antes de commitar (`check.js` carrega o HTML no
  jsdom e lista erros; `balanco.js` imprime os KPIs e os dias da aba Balanço).
