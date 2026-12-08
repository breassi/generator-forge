# Release e rollback

O CI executa build e testes. A publicação da imagem da API é manual e requer acesso a um registro OCI. Execute os comandos a partir da pasta da solução e substitua o endereço de exemplo pelo registro do projeto.

## Publicação

1. Siga o [Git Flow](git-flow.md) para promover a versão e criar a tag anotada. Confirme os checks de CI e de validação da tag e revise o resumo do workflow de projetos gerados.
2. Gere e publique a imagem usando uma tag única por release.

   ```sh
   docker build -f deploy/Dockerfile -t registry.example.com/team/generatorforge-api:1.0.0 .
   docker push registry.example.com/team/generatorforge-api:1.0.0
   ```

3. Registre o commit, a configuração aplicada e o digest reportado pelo registro. Guarde a referência e a configuração da versão anterior.
4. Crie um arquivo de configuração fora do controle de versão com os valores de `deploy/env.example`. Defina `GENERATORFORGE_IMAGE` com a referência publicada por digest no formato `registro/repositório@sha256:<digest>`.
5. No host de deploy, obtenha a imagem e aplique a configuração com o Compose.

   ```sh
   docker compose --env-file /etc/generatorforge/release.env -f deploy/compose.yaml pull api
   docker compose --env-file /etc/generatorforge/release.env -f deploy/compose.yaml up -d --no-build --pull never api
   docker compose --env-file /etc/generatorforge/release.env -f deploy/compose.yaml logs --tail 100 api
   ```

6. Verifique `GET /` na porta configurada e confirme que a API permanece em execução.

## Rollback

Restaure a referência por digest e a configuração da release anterior em `/etc/generatorforge/release.env`. Repita `pull`, `up` e as verificações da publicação. Registre o digest restaurado e o motivo da reversão.
