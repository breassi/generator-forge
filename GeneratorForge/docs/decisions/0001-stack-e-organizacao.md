# ADR 0001 — Stack e organização da solução

**Status:** Proposto

## Contexto

A solução já usa C# e .NET 11 e possui projetos separados para API, CLI, Core e Infrastructure. As duas interfaces precisam compartilhar as mesmas regras de geração.

## Decisão

Manter ASP.NET Core para a API, um executável .NET para a CLI e xUnit para testes. A coordenação e a validação pertencem ao Core. Infrastructure implementa os adaptadores de catálogo e de gravação. API e CLI configuram as dependências no ponto de entrada usando o contêiner padrão do .NET quando necessário.

O SDK é selecionado pelo `global.json`. As propriedades de build e as versões NuGet ficam nos arquivos `Directory.*.props`. O deploy em contêiner publica a API. A CLI é executada sob demanda durante desenvolvimento ou validação.

## Alternativas e consequências

Concentrar tudo na API simplificaria o início, mas exigiria que a CLI chamasse a API ou duplicasse regras. Manter um Core compartilhado permite testar o caso de uso isoladamente e executar a CLI sem iniciar o servidor HTTP. Cada ponto de entrada precisa configurar seus adaptadores.
