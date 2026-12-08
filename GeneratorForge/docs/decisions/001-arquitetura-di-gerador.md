# ADR 001 — Geração de registros de injeção de dependência

**Status:** Proposto

## Contexto

O GeneratorForge usa .NET 11 como alvo padrão. A solução ainda está vazia, portanto este ADR propõe a arquitetura inicial. A premissa é que o gerador deve automatizar o registro de serviços de uma aplicação C# no contêiner padrão do .NET.

## Decisão

Usar um gerador incremental do Roslyn (`IIncrementalGenerator`) para produzir uma extensão `AddGeneratedServices(this IServiceCollection services)`. A aplicação chama a extensão no ponto em que configura a injeção de dependência, por exemplo, em `Program.cs`. O contêiner padrão continua responsável pela resolução de dependências, pelos escopos e pelo descarte de instâncias.

Cada registro será declarado explicitamente por um atributo aplicado à classe de implementação. O atributo informa o tipo de serviço e o tempo de vida (`Transient`, `Scoped` ou `Singleton`). A primeira versão cobre tipos fechados e acessíveis ao código gerado dentro da compilação consumidora. Cada par de serviço e implementação terá um único tempo de vida. Implementações distintas para o mesmo serviço serão permitidas para resolução via `IEnumerable<T>`.

### Fluxo de geração

1. Emitir a definição interna do atributo durante a pós-inicialização do gerador e localizar os tipos anotados com `ForAttributeWithMetadataName`.
2. Usar os símbolos do Roslyn para verificar se a implementação é uma classe concreta e se pode ser atribuída ao tipo de serviço. Emitir diagnósticos na anotação para tipos inválidos, tempos de vida inválidos e pares duplicados.
3. Converter os registros válidos em modelos imutáveis com igualdade por valor, contendo os nomes qualificados dos tipos e o tempo de vida.
4. Ordenar os registros por nome qualificado do serviço e da implementação, usando comparação ordinal. Emitir chamadas tipadas a `AddTransient`, `AddScoped` ou `AddSingleton` conforme o tempo de vida declarado. Para serviços com várias implementações, essa ordenação também determina a ordem dentro da coleção resolvida.

O gerador será carregado como analisador durante a compilação. A compatibilidade do projeto do gerador será definida pelo host do Roslyn. O código emitido compila como parte da aplicação consumidora, que fornece a referência às abstrações de DI.

## Alternativas consideradas

- **Registro manual no ponto de composição.** É simples e mantém a ordem dos registros sob controle direto da aplicação. À medida que o número de serviços cresce, exige a atualização manual da lista de chamadas.
- **Descoberta por reflexão na inicialização.** Permite descobrir serviços de assemblies carregados em tempo de execução. A descoberta e a validação dos registros passam a ocorrer na inicialização da aplicação.

## Consequências

- O conjunto de registros gerados fica restrito aos tipos anotados da compilação consumidora. Outros assemblies podem expor suas próprias extensões de registro para composição pela aplicação.
- O gerador valida a declaração do registro. A validação dos construtores, da disponibilidade das dependências e da compatibilidade entre escopos continua a cargo do contêiner.
- Serviços com chave, genéricos abertos e fábricas ficam fora do escopo inicial.
- Os testes da implementação devem compilar o código emitido, verificar diagnósticos e ordem determinística e resolver serviços em escopos distintos para confirmar cada tempo de vida.

## Referências

- [Guia de geradores incrementais do Roslyn](https://github.com/dotnet/roslyn/blob/main/docs/features/incremental-generators.cookbook.md)
- [Injeção de dependência no .NET](https://learn.microsoft.com/dotnet/core/extensions/dependency-injection)
