# Gerador de Diagrama Elétrico

Ferramenta web (um único `index.html`, sem build e sem servidor) que transforma uma tabela **de-para de circuitos** em um **diagrama unifilar**. Gera também a folha de engenharia em PDF e faz verificações de pré-dimensionamento.

Esta é a versão elétrica do Gerador de Topologia de rede.

![Tela do gerador](docs/tela.png)

## Como usar

1. Abra o `index.html` no navegador ou publique pelo GitHub Pages (Settings → Pages → branch `main`, pasta `/`).
2. Na aba **Ligações (de-para)**, preencha cada linha: origem, saída, disjuntor (A), curva, sistema (1F+N, 2F, 3F, 3F+N), cabo (mm²), comprimento (m), tensão (V), carga (kW), destino e entrada.
3. O diagrama é montado ao lado. Equipamentos novos são criados automaticamente, e o tipo é deduzido pelo nome (QD-, TR-, GMG, UPS, QTA…). Você pode ajustar o tipo na aba **Equipamentos**.
4. Para começar com dados prontos, clique em **Carregar exemplo** ou importe `exemplos/exemplo-unifilar.json`.

## Funcionalidades

- **Diagrama unifilar com símbolos:** rede, transformador, gerador, QTA/ATS, quadro, UPS, retificador, motor, iluminação, tomadas, rack e ar-condicionado.
- **Desenho dos circuitos:** disjuntor no ramal, traços com o número de condutores e espessura da linha proporcional à seção. Quadros com mais de uma alimentação (por exemplo, normal e emergência) mostram cada chegada separada.
- **Verificações:**
  - corrente de projeto (Ib), queda de tensão por circuito e queda acumulada desde a fonte;
  - Ib ≤ In ≤ Iz, usando a NBR 5410, cobre/PVC, método B1, sem fatores de correção;
  - cargas de quadros somadas a partir do que está a jusante;
  - detecção de ciclos.
- **Folha de engenharia (PDF):**
  - formatos A4 a A0, em paisagem ou retrato;
  - moldura com zonas de referência;
  - carimbo com logo, nº do desenho, revisão, escala, folha e responsáveis;
  - tabela de revisões, legenda e notas;
  - lista de circuitos nas folhas seguintes;
  - impressão colorida ou em preto e branco;
  - SVG vetorial da folha.
- **Exportação:** JSON, CSV, SVG e PNG.
- **IA (opcional, Ollama Cloud):**
  - gera as ligações a partir de uma descrição em texto ou de imagens: print, foto do quadro, unifilar antigo, croqui;
  - imagens podem ser coladas com Ctrl+V;
  - modelo de texto `gpt-oss:120b` e modelo de imagens `qwen3-vl:235b`, ambos configuráveis;
  - a API key fica só no `localStorage` do navegador.

## Formato dos dados

```json
{
  "equipamentos": [{ "nome": "QGBT", "tipo": "quadro", "tensao": "380/220 V", "obs": "" }],
  "ligacoes": [{
    "origem": "QGBT", "saida": "C1", "disj": "32", "curva": "C", "sistema": "3F+N",
    "cabo": "6", "comp": "35", "tensao": "380", "kw": "", "destino": "QD-Ilum", "entrada": ""
  }]
}
```

Tipos aceitos: `rede`, `transformador`, `gerador`, `ats`, `quadro`, `ups`, `retificador`, `motor`, `iluminacao`, `tomada`, `rack`, `hvac`, `carga`.

O CSV usa `;` como separador e tem as mesmas colunas das ligações.

## Limitações

- Os cálculos servem para **triagem e pré-dimensionamento**. Eles não consideram fatores de agrupamento e temperatura, reatância, curto-circuito ou seletividade, e não substituem o projeto de um responsável técnico.
- O PDF é gerado como imagem em alta resolução (300 dpi em A4/A3). Para ter vetor, use o **SVG da folha**.
- Para gerar o PDF, o navegador precisa acessar o CDN `cdnjs.cloudflare.com`, de onde o jsPDF é carregado.
- A chamada à API do Ollama sai direto do navegador. Se ela for bloqueada por CORS ou rede, use **Copiar prompt** e cole a resposta JSON na aba IA.

## Licença

MIT. Veja [LICENSE](LICENSE).
