# Versionamento

## SemVer

O projeto começa em `0.1.0`. Enquanto estiver em `0.y.z`, a API e a apresentação podem evoluir sem garantia de compatibilidade. Após `1.0.0`, seguem-se as regras de SemVer: `MAJOR` para incompatibilidades, `MINOR` para funcionalidades compatíveis e `PATCH` para correções compatíveis.

## Experimentos visuais

Arquivos adicionados a `styles/variants/` são experimentos imutáveis: não se edita uma variante já registrada. Uma nova hipótese recebe um novo arquivo, preservando o histórico visual e permitindo comparação com a versão publicada.

## Commits e tags

Use commits convencionais, por exemplo `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:` e `chore:`. Cada versão publicada deve ter uma tag Git anotada correspondente, como `v0.1.0`, `v0.2.0` e `v1.0.0`. Atualize o changelog antes de marcar a versão.
