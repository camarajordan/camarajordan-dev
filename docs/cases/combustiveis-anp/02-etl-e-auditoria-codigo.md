# 02 — Código ETL e Auditoria Técnica

**Fonte:** `downloads/2023-1/codigo-fonte-para-inspecao.zip`  
*(Versão de inspeção: bases CSV, histórico `.git` e credenciais sensíveis foram removidos ou redigidos.)*

---

## 1. Inventário do Pacote ZIP

| Arquivo | Tamanho | Observação |
| :--- | :---: | :--- |
| `LEIA-ME.txt` | 152 B | Nota informando remoção de CSVs, `.git` e credenciais |
| `etapa-1/README.md` | 227 B | Descrição curta do repositório acadêmico |
| `etapa-1/main.py` | 3.222 B | Primeira versão do pipeline (SoR + SoT) |
| `etapa-2/README.md` | 225 B | Descrição curta do repositório acadêmico |
| `etapa-2/requirements.txt` | 99 B | Lista de dependências Python |
| `etapa-2/._requirements.txt` | 188 B | Metadado oculto do macOS (lixo de empacotamento) |
| `etapa-2/main.py` | 3.974 B | Versão final do pipeline (adiciona criação automática do banco, cast `float32` e tentativa de camada `spec`) |

---

## 2. Dependências (`etapa-2/requirements.txt`)

```text
psycopg2==2.9.2
pandas>=1.3.5
numpy>=1.21.5
sqlalchemy>=1.3.24
pyyaml>=6.0
sqlalchemy-utils==0.41.1
```

---

## 3. Fluxo Implementado em `etapa-2/main.py`

1. **Configuração e conexão:** lê `config.yaml` (credenciais de banco e caminhos dos CSVs) e instancia engine SQLAlchemy para PostgreSQL. Se o database não existir, cria automaticamente via `sqlalchemy_utils.create_database`.
2. **Definição dos períodos:**
   ```python
   ano = ["2018", "2020"]
   semestre = ["01", "02"]
   periodos = list(product(ano, semestre))
   ```
   Gera as 4 chaves: `2018-01`, `2018-02`, `2020-01`, `2020-02`.
3. **Leitura e concatenação:** carrega os 4 CSVs com `pd.read_csv(..., header=0, sep=";")`, adiciona a coluna `periodo = TIME_MARK` e concatena com `pd.concat`.
4. **Carga SoR (`dados_combustiveis_sor`):** grava o DataFrame bruto no PostgreSQL com `if_exists="replace", index=False`.
5. **Limpeza e harmonização:**
   - Substitui vírgula por ponto em `Valor de Venda` (ignorando `float`/`NaN`).
   - Normaliza nomes de colunas para minúsculas e tenta remover o sufixo `" - sigla"` via `strip(" - sigla")`.
   - Converte colunas iniciadas por `"valor"` para `np.float32`.
   - Seleciona 7 colunas: `["regiao", "estado", "revenda", "produto", "valor de venda", "bandeira", "periodo"]`.
   - Descarta `valor de compra` (~70% de valores nulos, segundo o log do próprio script).
6. **Carga SoT (`dados_combustiveis_sot`):** grava o DataFrame limpo com `if_exists="replace", index=False`.
7. **Tentativa de agregação e carga Spec (`dados_combustiveis_spec`):**
   ```python
   tabela_agregada = (
       df.groupby(["regiao", "estado", "produto", "bandeira", "periodo"])["valor de venda"]
       .mean()
       .reset_index()
   )

   TB_SPEC = "dados_combustiveis_spec"
   df.to_sql(f"{TB_SPEC}", con=engine, if_exists="replace", index=False)
   ```

### Principais diferenças de `etapa-1/main.py` → `etapa-2/main.py`
- `etapa-1` não usa `sqlalchemy_utils` para criar o banco automaticamente.
- `etapa-1` não executa o `astype(np.float32)` (apenas loga `"Convertendo as colunas para o tipo float:"` sem converter).
- `etapa-1` mantém `"valor de compra"` na lista `COLUMNS` (embora também logue que ela não foi incluída).
- `etapa-1` não usa `index=False` no `to_sql` e não possui a etapa de criação de `dados_combustiveis_spec`.

---

## 4. Achados de Auditoria Técnica no Código

### Achado 1 (Crítico) — Gravação da variável errada na camada Spec
Na última linha de `etapa-2/main.py`, o código calcula corretamente a média em `tabela_agregada`, mas envia `df` (granular, linha por linha) para `dados_combustiveis_spec`:

```python
# Atual (bug):
df.to_sql(f"{TB_SPEC}", con=engine, if_exists="replace", index=False)

# Correção esperada:
tabela_agregada.to_sql(f"{TB_SPEC}", con=engine, if_exists="replace", index=False)
```

**Impacto:** o Power BI recebeu os registros individuais de cada posto/coleta em vez da tabela já agregada por média. Somado ao uso de `Sum` nos visuais (ver `03-estrutura-pbix.md`), isso distorceu completamente os valores exibidos.

### Achado 2 (Crítico) — Janela temporal insuficiente para as hipóteses causais
A variável é nomeada `semestre = ["01", "02"]`, mas os 4 arquivos CSV efetivamente processados representam **janeiro e fevereiro** de 2018 e de 2020.
- A greve dos caminhoneiros ocorreu em **maio de 2018**.
- As restrições de *lockdown* da Covid-19 no Brasil começaram em **março de 2020**.

**Impacto:** não há base empírica nesse recorte para atribuir variações de preço à greve de 2018 nem à pandemia/lockdown de 2020.

### Achado 3 (Moderado, sem efeito na SoT final) — Sobrescrita de `Valor de Compra`
Tanto em `etapa-1/main.py` quanto em `etapa-2/main.py`:
```python
df[venda] = df[venda].apply(lambda x: x.replace(",", ".") if type(x) != float else x)
df[compra] = df[venda].apply(lambda x: x.replace(",", ".") if type(x) != float else x)
```
O código copiava `df[venda]` para `df[compra]` em vez de tratar `df[compra]`. Em `etapa-2`, o erro não contaminou `dados_combustiveis_sot` apenas porque `valor de compra` foi removida em `COLUMNS`. Já em `etapa-1`, `valor de compra` permaneceu em `COLUMNS` com valores clonados de venda.

### Achado 4 (Notas de reprodutibilidade e higiene)
- **Caminhos locais absolutos** hardcoded para `config.yaml` (um Windows em `etapa-1`, outro macOS em `etapa-2`).
- **`str.strip(" - sigla")`** remove *qualquer caractere* do conjunto `{' ', '-', 's', 'i', 'g', 'l', 'a'}` das extremidades do nome da coluna — uma prática frágil (o ideal seria `removesuffix(" - sigla")`).
- **`if_exists="replace"`** substitui integralmente as tabelas a cada execução (sem carga incremental nem controle de idempotência por período).
- **Precisão numérica:** conversão para `np.float32` em vez de `float64` ou `Decimal` (para preços monetários, ideal evitar ponto flutuante simples).
- **Arquivo residual no zip:** `etapa-2/._requirements.txt` (AppleDouble macOS).
