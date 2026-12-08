# Arquitetura do GeneratorForge

O GeneratorForge é uma solução .NET 11 para gerar projetos a partir de modelos de um catálogo. A solução contém uma API ASP.NET Core, uma CLI e duas bibliotecas. A API inicial responde a `GET /` e a CLI imprime uma saudação. O fluxo descrito aqui orienta a implementação da geração.

| Projeto | Responsabilidade prevista |
| --- | --- |
| `GeneratorForge.Core` | Definir o manifesto, validar parâmetros e coordenar a geração. |
| `GeneratorForge.Infrastructure` | Ler o catálogo local, renderizar modelos e gravar os arquivos. |
| `GeneratorForge.Api` | Adaptar requisições HTTP ao caso de uso e configurar a injeção de dependência. |
| `GeneratorForge.CLI` | Interpretar argumentos, executar o caso de uso e devolver um código de saída. |

API e CLI são pontos de composição. Ambas dependem das abstrações do Core e conectam as implementações de Infrastructure. As dependências de ASP.NET Core, console e sistema de arquivos ficam nas bordas. A [proposta de DI com Roslyn](../decisions/001-arquitetura-di-gerador.md) trata do registro dos serviços no contêiner.

O [fluxo de geração](generation-flow.md) descreve a execução, e o [formato do catálogo](catalog-format.md) define como localizar e versionar os modelos.
