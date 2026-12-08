# Git Flow

O GeneratorForge usa `main` para o histórico de produção e `develop` para integrar a próxima versão. As duas branches recebem mudanças por pull request com merge commit.

| Branch | Criar a partir de | Destino do PR |
| --- | --- | --- |
| `feature/<descricao>` | `develop` | `develop` |
| `bugfix/<descricao>` | `develop` | `develop` |
| `release/X.Y.Z` | `develop` | `main` |
| `hotfix/X.Y.Z` | `main` | `main` |
| `main` após promoção | Branch permanente | `develop` |

Use letras minúsculas, dígitos e hífens nas descrições. Use versões estáveis SemVer, sem zeros à esquerda. Abra releases, hotfixes e sincronizações a partir do próprio repositório.

## Trabalho diário

```sh
git fetch origin
git switch -c feature/minha-mudanca origin/develop
# Após criar os commits
git push -u origin HEAD
```

Abra o PR para `develop`. Use a mesma sequência com `bugfix/` para uma correção da próxima versão. Apague a branch de trabalho depois do merge. Os comandos usam Git padrão e funcionam sem a extensão `git-flow`.

## Release e hotfix

1. Crie `release/X.Y.Z` a partir de `origin/develop` ou `hotfix/X.Y.Z` a partir de `origin/main`, conforme a tabela. Envie a branch e abra o PR para `main`.
2. Aguarde os checks e use **Create a merge commit**. O merge preserva a ancestralidade usada na sincronização.
3. Na `main` atualizada, crie uma tag anotada no commit da promoção. Confirme o SHA antes de enviar a tag.

   ```sh
   git fetch origin
   git tag -a v1.2.3 <sha-do-merge-na-main> -m "Release v1.2.3"
   git push origin refs/tags/v1.2.3
   ```

4. Abra um PR de `main` para `develop` e faça merge commit para integrar as alterações da promoção.
5. Aguarde a validação da tag e siga o [guia de release e rollback](release-and-rollback.md).

## Proteções no GitHub

O workflow **Git Flow** valida as combinações de origem e destino dos PRs e verifica se as tags são anotadas, seguem `vX.Y.Z` e apontam para commits no histórico de `main`. A política de PR verifica nomes e repositório de origem. A escolha da base inicial da branch segue a tabela acima.

Na inicialização, publique `main` e a nova `develop` com os workflows presentes, habilite merge commits nas configurações do repositório e execute os checks em um PR. Depois, um administrador pode importar estes arquivos em **Settings → Rules → Rulesets**.

- [Branches protegidas](gitflow-rulesets/protected-branches.json) exige PR, conversas resolvidas, merge commit e os checks `build`, `verify` e `git-flow-policy`. Bloqueia exclusão e force push de `main` e `develop`. O mínimo inicial é zero aprovações para permitir manutenção individual.
- [Tags de versão](gitflow-rulesets/release-tags.json) bloqueia atualização e exclusão das tags `v*`. A validação de formato e ancestralidade ocorre após o push. Revise a referência antes de publicar, pois uma tag inválida também fica protegida depois que o ruleset está ativo.

O check `verify` registra a ausência de fixtures enquanto o fluxo de geração está em implementação.

## Referências

- [Regras disponíveis para rulesets do GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
