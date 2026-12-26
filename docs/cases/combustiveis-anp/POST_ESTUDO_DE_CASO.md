# Combustíveis: ETL e Análise Comparativa de Preços (ANP)

> **Versão consolidada** (espelha o artigo publicado no `camarajordan.dev`, fiel à entrega de 2023/1).  
> **Contexto:** Projeto acadêmico desenvolvido em equipe na PUC Minas (Tecnologia em Banco de Dados, Eixo 1, 2023/1).

---

## 1) Por que preços de combustíveis?

No primeiro semestre de Tecnologia em Banco de Dados na PUC Minas (2023/1), nossa equipe precisava construir a primeira aplicação real de tratamento de dados. Escolhemos a série histórica pública da ANP por ser um tema que todo mundo sente no bolso: quanto o preço na bomba muda entre regiões, estados e bandeiras?

Trabalhamos com quatro arquivos CSV da ANP referentes a 2018 e 2020 (janeiro e fevereiro de cada ano), deixando de fora a coluna `Valor de Compra` por concentrar cerca de 70% de valores nulos.

> **Imagem (largura total):** `assets/combustiveis-dashboard-original.png`

---

## 2) Como levamos os CSVs da ANP até o PostgreSQL

*(Layout 2 colunas: texto e arquitetura à esquerda, bloco de código real à direita.)*

Baixamos os arquivos mensais da ANP no Portal de Dados Abertos (separados por ponto e vírgula, com 16 colunas originais) e desenhamos um fluxo em camadas no PostgreSQL: dados brutos na tabela SoR, base limpa na SoT e uma tabela final para leitura no Power BI.

Em Python com Pandas e SQLAlchemy, o script lia as credenciais de um `config.yaml` e criava o banco automaticamente via `sqlalchemy_utils`. Depois de concatenar os quatro períodos (`2018-01`, `2018-02`, `2020-01` e `2020-02`) em `dados_combustiveis_sor`, trocava vírgula por ponto, convertia para `float32` e gravava sete colunas em `dados_combustiveis_sot`.

> **Diagrama (coluna esquerda):** `assets/combustiveis-arquitetura-original.png`

Na etapa final do `etapa-2/main.py`, agrupamos os dados por região, estado, produto, bandeira e período para calcular o preço médio e preparamos a tabela `dados_combustiveis_spec` para exportação ao Power BI.

```python
# etapa-2/main.py (trecho final)
tabela_agregada = (
    df.groupby([
        "regiao", "estado", "produto",
        "bandeira", "periodo"
    ])["valor de venda"]
    .mean()
    .reset_index()
)

TB_SPEC = "dados_combustiveis_spec"
df.to_sql(TB_SPEC, con=engine, if_exists="replace", index=False)
```

---

## 3) Como organizamos o painel no Power BI

*(Layout 2 colunas: texto à esquerda, zoom dos cartões à direita.)*

Exportamos `dados_combustiveis_spec` do PostgreSQL em CSV e importamos o arquivo no Power BI. A página única (1280 × 720) foi pensada para responder três perguntas em sequência:

- **Cartões de 2018, 2020 e Diferença:** mostram o comparativo entre os dois anos logo no topo esquerdo.
- **Colunas agrupadas por região e por estado:** comparam os dois períodos nas cinco regiões e nas 27 UFs.
- **Treemap por bandeira:** distribui as 70 bandeiras da amostra, com destaque para bandeira branca, Petrobras Distribuidora, Ipiranga e Raízen.

Na apresentação final da disciplina (Etapa 6), a equipe demonstrou esse arquivo ao vivo e registrou nos slides quedas de 20% no geral e 24% na gasolina, levantando a hipótese do lockdown. Toda a entrega original está preservada nos downloads ao final desta página.

> **Imagem (coluna direita):** `assets/combustiveis-zoom-cartoes.png`

---

## 4) Próximos passos

A entrega original de 2023/1 está preservada intacta aqui para documentar fielmente como o projeto foi construído. Na apresentação final (Etapa 6), a equipe mapeou a evolução natural da arquitetura:

- Substituir o PostgreSQL local pelo AWS Redshift para maior escalabilidade.
- Executar o script Python no AWS Glue com orquestração via AWS Step Functions para automatizar coleta e tratamento.
- Explorar a camada de visualização com Amazon QuickSight.
- Ampliar a série histórica em uma futura versão para cobrir períodos completos.

### Embed Power BI (espaço reservado)
Espaço reservado para o futuro embed sob demanda via *Publish to web* (Microsoft 365 E5 Developer). Enquanto a refatoração não é publicada, o arquivo original `Tarefa 5.pbix` segue disponível na seção de downloads.
