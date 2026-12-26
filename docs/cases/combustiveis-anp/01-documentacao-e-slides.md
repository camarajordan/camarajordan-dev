# 01 — Documentação (Etapa 5) e Apresentação Final (Etapa 6)

> Extração textual estruturada dos arquivos binários originais em `downloads/2023-1/`.  
> **Nota de privacidade:** nomes individuais e e-mails institucionais de colegas da equipe foram omitidos; o trabalho é registrado como projeto acadêmico coletivo da PUC Minas — Curso de Tecnologia em Banco de Dados (EAD), 2023/1.

---

## Parte A — Documentação do Projeto (`.docx`, 7 páginas)

**Fonte:** `downloads/2023-1/636896_entrega_da_tarefa_da_etapa_5/t1_8837329_Documentação do Projeto.docx`

### 1. Resumo, Motivação e Objetivos
- **Tema:** Série histórica dos preços de combustíveis praticados no Brasil.
- **Período mencionado no texto:** 2017 a 2022 (ver achado de auditoria em `02-etl-e-auditoria-codigo.md`: o pipeline implementado leu apenas 4 arquivos referentes a jan–fev de 2018 e de 2020).
- **Objetivos declarados:**
  - Compreender a distribuição dos preços entre regiões geográficas, estados, empresas/bandeiras e tipos de combustível.
  - Avaliar impactos de momentos de instabilidade econômica e política, especificamente a **greve dos caminhoneiros (2018)** e a **pandemia de Covid-19 (2020)**.
  - Contexto descrito: relevância do preço dos combustíveis no orçamento individual, papel da Petrobras e interdependência com o mercado internacional de óleo e gás, somado à estratégia comercial de cada posto revendedor.

### 2. Descrição da Base de Dados
- **Fonte:** Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP), via Portal de Dados Abertos do Governo Federal.
- **Formato:** Arquivos CSV mensais, de domínio público.
- **Cobertura citada no documento:** 459 localidades; produtos gasolina C, etanol hidratado, óleo diesel B, GNV e GLP P13.

#### Dicionário de dados documentado (16 colunas)

| Coluna | Descrição | Tipo |
| :--- | :--- | :--- |
| `Região` | Região da revenda pesquisada | Caractere |
| `Estado` | UF | Caractere |
| `Município` | Nome do município | Caractere |
| `Revenda` | Nome da empresa responsável pela revenda | Caractere |
| `CNPJ da revenda` | Número do Cadastro Nacional de Pessoa Jurídica | Caractere |
| `Nome da Rua` | Logradouro | Caractere |
| `Número` | Número do logradouro | Caractere |
| `Complemento` | Complemento do logradouro | Caractere |
| `Bairro` | Nome do bairro | Caractere |
| `CEP` | Código do Endereço Postal do logradouro | Caractere |
| `Produto` | Nome do combustível pesquisado | Caractere |
| `Data da coleta` | Data da coleta do(s) preço(s) | Caractere |
| `Valor de venda` | Preço de venda ao consumidor final praticado pelo revendedor | Numérico real |
| `Valor de compra` | Preço de distribuição (venda da distribuidora para o posto revendedor) | Numérico real |
| `Unidade de medida` | Unidade de medida do preço pela quantidade de produto (ex.: `R$/litro`) | Caractere |
| `Bandeira` | Nome da bandeira da revenda | Caractere |

### 3. Arquitetura Pretendida (Figura 1, página 4)

Fluxo representado no diagrama original:

1. **Base de Dados** (arquivos CSV públicos da ANP)
2. **Extração dos dados do arquivo `.CSV` para ambiente de desenvolvimento**
3. **Carga da tabela SoR em banco de dados relacional de um serviço de nuvem pública**
4. **Agregação dos dados por estado, bandeira e tipo de combustível para cálculo do preço médio**
5. **Carga da tabela SoT em um banco de dados relacional**
6. **Criação de dashboard com a visualização dos dados tratados**

> **Observação:** o diagrama menciona banco relacional em nuvem pública, mas na implementação efetiva (seção 5 do próprio `.docx`) optou-se por instalação **local** do PostgreSQL. A ordem desenhada também coloca a agregação antes da carga da SoT, enquanto o código Python primeiro grava `dados_combustiveis_sor`, depois `dados_combustiveis_sot` e por fim tenta gravar `dados_combustiveis_spec`.

### 4. Metodologia (8 indicadores selecionados)
- Região
- Estado
- Revenda
- Produto
- Data da coleta
- Valor de venda
- Valor de compra *(posteriormente descartado na SoT por excesso de valores nulos)*
- Unidade de medida

### 5. Captura dos Dados (PostgreSQL + Python)
- Ingestão dos CSVs brutos em uma tabela `dados_combustiveis_sor` (*Source of Record*) no database `combustíveis`.
- Parâmetros de banco e caminhos de arquivos parametrizados via `config.yaml`.
- Tratamentos descritos no texto:
  1. Substituição de vírgula por ponto nos decimais de `Valor de Venda` e `Valor de Compra`, ignorando valores nulos (`NaN`). Nota explícita de que `Valor de Compra` é majoritariamente nulo.
  2. Conversão de tipo `object` para `float`.
  3. Formatação dos nomes das variáveis (padronização para facilitar manipulação).
  4. Seleção das colunas desejadas para as análises.
  5. Carga dos dados harmonizados na tabela `dados_combustiveis_sot` (*Source of Truth*).
- Previsão de construir uma tabela especializada na etapa seguinte com cálculos estatísticos.

### 6. Limpeza e Transformação dos Dados
- O script `main.py` agrega a tabela SoT por `regiao`, `estado`, `produto`, `bandeira` e `periodo` para calcular a média de `valor de venda`.
- Objetivo analítico declarado: avaliar a evolução do preço médio entre 2018 e 2020 e observar disparidades por região, estado e bandeira.
- Reprodutibilidade: usuário precisa instalar o PostgreSQL localmente e preencher usuário/senha no `config.yaml`; o database `combustíveis` é criado automaticamente pelo código.

### 7. Visualização de Dados (Power BI)
- Escolha pelo Power BI pela experiência prévia do grupo.
- Fluxo descrito: exportar um arquivo CSV a partir do banco de dados e carregar no Power BI.
- Visuais descritos para o comparativo 2018 vs. 2020:
  - Dois contadores (cartões) com os valores de 2018 e 2020 e um terceiro cartão abaixo com a diferença entre eles.
  - Um gráfico de barras por **região** e outro por **estado**, comparando 2018 e 2020.
  - Um visual mosaico (**treemap**) para comparar as principais bandeiras/empresas de combustível.

---

## Parte B — Apresentação Final (`.pptx`, 7 slides)

**Fonte:** `downloads/2023-1/636877_entrega_da_tarefa_da_etapa_6/t1_8971928_ANÁLISE DE DADOS DE PREÇOS DE COMBUSTÍVEIS.pptx`

| Slide | Título | Conteúdo registrado |
| :---: | :--- | :--- |
| **1** | **Capa** | *ANÁLISE DE DADOS DE PREÇOS DE COMBUSTÍVEIS — Desenvolvimento de Aplicação para Tratamento de Dados* (créditos coletivos da equipe). |
| **2** | **Proposta** | Análise da série histórica dos preços de combustíveis no Brasil. Objetivo: compreender o comportamento dos preços em diferentes estados comparando **2020 (início e primeiro pico da pandemia)** com **2018**. Base: ANP. |
| **3** | **Desenvolvimento** | Pipeline descrito em 3 passos: consumo de CSVs → tratamento em Python, ingestão e harmonização (*Source of Truth — SoT*) em PostgreSQL → visualização final no Power BI. |
| **4** | **Apresentação do Dashboard** | Slide divisor com fundo escuro (gráfico genérico decorativo), **sem print estático do dashboard embutido** — a demonstração foi feita ao vivo abrindo o `.pbix`. |
| **5** | **Conclusões** | Números exibidos na época: **`−20%`** no preço médio de venda dos combustíveis em relação a 2018 e **`−24%`** no preço médio de venda da gasolina no mesmo período. Hipóteses levantadas: queda na mobilidade em função do *lockdown* e desaceleração econômica atrelada à pandemia. |
| **6** | **Próximos Passos** | Evolução planejada para nuvem AWS: substituir PostgreSQL por **AWS Redshift**; fazer deploy do script Python no **AWS Glue** com orquestração via **AWS Step Functions**; substituir visualização por **Amazon QuickSight**. |
| **7** | **Encerramento** | *Tecnologia em Banco de Dados — EAD*. |

> **Confronto direto com a auditoria:** as conclusões do Slide 5 (`−20%` geral e `−24%` na gasolina) e as hipóteses de *lockdown* não se sustentam após inspecionar o código ETL e o `.pbix`. Ver detalhamento em [`02-etl-e-auditoria-codigo.md`](./02-etl-e-auditoria-codigo.md) e [`03-estrutura-pbix.md`](./03-estrutura-pbix.md).
