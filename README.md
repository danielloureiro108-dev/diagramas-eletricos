# Gerador de Diagrama Elétrico

Ferramenta web (um único `index.html`, sem build e sem servidor) que transforma uma tabela **de-para de circuitos** em um **diagrama unifilar**. Gera também a folha de engenharia em PDF e faz verificações de pré-dimensionamento.

Esta é a versão elétrica do Gerador de Topologia de rede.

![Tela do gerador](docs/tela.png)

## Como usar

1. Publique pelo GitHub Pages (Settings → Pages → branch `main`, pasta `/`) e acesse `https://danielloureiro108-dev.github.io/diagramas-eletricos/`. Também funciona abrindo o `index.html` direto, mas sem instalação nem modo offline.
2. Na aba **Ligações (de-para)**, preencha cada linha: origem, saída, disjuntor (A), curva, sistema (1F+N, 2F, 3F, 3F+N), cabo (mm²), comprimento (m), tensão (V), carga (kW), destino e entrada.
3. O diagrama é montado ao lado. Equipamentos novos são criados automaticamente, e o tipo é deduzido pelo nome (QD-, TR-, GMG, UPS, QTA…). Você pode ajustar o tipo na aba **Equipamentos**.
4. Para começar com dados prontos, clique em **Carregar exemplo** ou importe `exemplos/exemplo-unifilar.json`.

## Instalar como aplicativo (PWA)

O gerador é um PWA: depois de publicado em HTTPS (GitHub Pages, por exemplo), pode ser instalado e funciona **offline**.

- **Windows, Linux, macOS (Chrome ou Edge):** clique em **⬇ Instalar app** no topo ou no ícone de instalar da barra de endereço. Instalado, ele abre em janela própria e aceita abrir arquivos `.json`/`.csv` pelo sistema ("Abrir com").
- **Android (Chrome):** use **⬇ Instalar app** ou o menu ⋮ → *Instalar aplicativo*.
- **iPhone/iPad (Safari):** Compartilhar → *Adicionar à Tela de Início*. A página mostra essa dica uma vez.

Os dados ficam no armazenamento do navegador do aparelho; para levar de um aparelho a outro, use Exportar → JSON. Quando houver versão nova publicada, aparece o aviso **Nova versão disponível → Atualizar**.

Ao publicar uma mudança, altere `VERSAO` em `sw.js` (ex.: `gde-v1.1.1`) para que os aparelhos instalados baixem a atualização.

O PDF usa o jsPDF de `cdnjs.cloudflare.com`. Ele é guardado em cache na instalação; se a instalação aconteceu sem acesso ao CDN, gere um PDF uma vez com internet e depois ele funciona offline.

## Funcionalidades

- **Estilo técnico (CAD):** desenho no padrão de projeto (AutoCAD Electrical/EPLAN), com simbologia IEC 60617, quadros como barramentos, linhas ortogonais de espessura única, derivações com ponto, texto em maiúsculas e ramais sem cruzamento. Em Parâmetros dá para voltar ao estilo *cartões*, colorir por verificação ou por tensão.
- **Símbolos:** rede (fonte c.a.), transformador, gerador, QTA/ATS (chave reversível com posição aberta tracejada), UPS e retificador (conversor), motor, luminária, tomada, rack, ar-condicionado e carga genérica.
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
- **IA (opcional):**
  - provedores: Anthropic (Claude), OpenAI, Google Gemini, Ollama Cloud e qualquer servidor compatível com OpenAI (Ollama local, LM Studio, Azure…);
  - gera as ligações a partir de texto ou de imagens (print, foto do quadro, unifilar antigo, croqui; Ctrl+V cola);
  - modelo configurável por provedor; a API key vai só ao provedor escolhido e só é guardada no navegador se você marcar "Lembrar a chave";
  - a chamada sai direto do navegador. Se for bloqueada (prévia, CORS), use **Copiar prompt** e cole o JSON de volta. Em servidor local, libere o CORS (Ollama: `OLLAMA_ORIGINS=*`).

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
