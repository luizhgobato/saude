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
  gasosa (não consegue arrotar). Liberação para esforço intenso (limiar/tiros) ainda
  **não confirmada** — perguntar de novo quando houver chance.
- Objetivo de corrida em andamento: voltar a correr 10 km em 50 min (ver planilha em
  `tab-treino-alt`). Prefere correr em jejum.
- **Volume de corrida (11/12/2026):** quer progressão **agressiva**, não conservadora.
  Metas: 40 → 45 → 50 → 40 (descarga) → 55 → 60 → 65 → 50 km/sem, depois 60–65.
  5 corridas/semana (seg, ter, qui, sex, dom), dias seguidos liberados por ele.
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

Metas adotadas (suposições de trabalho, ajustar se o Luiz pedir): **2.000 kcal/dia fixas**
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

## Estado em 11/12/2026 (dia 25 de pós-operatório)

- Semana 07–13/12: Seg Treino A + tiros; Ter descanso; Qua corrida 8,01 km; Qui limiar
  (4 km a 6'33", 175 bpm, mais forte que o prescrito) + Treino B (costas/bíceps);
  Sex Treino C (perna) às 07:53 (62 min), corrida de 4 km ainda sem registro; Sáb longão
  15–16,5 km Z2 (teto +10% sobre 15,03 km de 14/11; atenção ao joelho); Dom descanso.
  Meta da semana: 40 km.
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

- Confirmar com o cirurgião a liberação de esforço intenso e de peito pesado.
- Qual iogurte foi o "1 pote" de 10/12 (assumido natural desnatado 170 g) e se o Batavo
  de 122 g (assumido grego zero) é outro pote; quantidade de frango/sobrecoxa (peso pronto
  assumido); passos de 09/12–11/12 não registrados.
- Exercícios e cargas das musculações (A seg, B qui, C sex) não informados.
- Antigos: corrigir M&M's de 04/12 em ~13 kcal; cardápio de 2.000 kcal "seguro" na aba
  Dieta; Treino B de 04/12 não registrado; lanche da tarde de 02/12; marca do whey em
  dias antigos; peso do temaki; detalhes do Frappuccino.

## Ferramentas

- `tools/validate.sh` — validação completa antes de commitar (`check.js` carrega o HTML no
  jsdom e lista erros; `balanco.js` imprime os KPIs e os dias da aba Balanço).
