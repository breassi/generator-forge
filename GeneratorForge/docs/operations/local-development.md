# Desenvolvimento local

Consulte o [Git Flow](git-flow.md) para criar a branch de trabalho e escolher o destino do PR.

Execute os comandos desta página na pasta que contém `GeneratorForge.slnx`. Use o SDK .NET 11 selecionado por `global.json`. Para execução em contêiner, use Docker com Compose v2 e suporte a contêineres Linux.

## Build e testes

```sh
dotnet restore GeneratorForge.slnx
dotnet build GeneratorForge.slnx --no-restore
dotnet test GeneratorForge.slnx --no-build --no-restore
```

## API e CLI

```sh
dotnet run --project src/GeneratorForge.Api --no-launch-profile -- --urls http://localhost:8080
dotnet run --project src/GeneratorForge.CLI
```

A API inicial responde em `http://localhost:8080/`. A CLI atual imprime uma saudação. O comando `generate` pertence ao [contrato proposto](../architecture/generation-flow.md).

## Docker Compose

```sh
docker compose --env-file deploy/env.example -f deploy/compose.yaml up --build -d
docker compose --env-file deploy/env.example -f deploy/compose.yaml logs api
docker compose --env-file deploy/env.example -f deploy/compose.yaml down
```

O Compose publica a API em `127.0.0.1:8080` por padrão. Para alterar a porta, copie `deploy/env.example` para um arquivo local, defina `GENERATORFORGE_PORT` e passe esse arquivo a `--env-file`. Use `http://127.0.0.1:<porta>/` para testar a resposta HTTP.
