# Fluxo de geração

A interface inicial proposta para a CLI recebe um manifesto JSON e um diretório de saída.

```sh
dotnet run --project src/GeneratorForge.CLI -- generate --manifest manifest.json --output ./out
```

1. Ler o manifesto e validar a versão do esquema e os campos obrigatórios.
2. Resolver o par de identificador e versão no catálogo e validar os parâmetros declarados pelo modelo.
3. Renderizar o conteúdo e obter a lista completa de caminhos de saída. Validar que todos são relativos, ficam dentro do destino e são únicos, inclusive em sistemas de arquivos que ignoram diferenças entre maiúsculas e minúsculas.
4. Gravar a saída em um diretório temporário irmão do destino. Publicar o diretório completo por renomeação após a gravação e falhar se o destino já existir. Remover a saída temporária em caso de falha.
5. Informar o destino ou retornar um erro com o campo, o modelo ou o caminho envolvido.

A [decisão sobre determinismo](../decisions/0003-geracao-deterministica.md) define a normalização da saída. Para validar o fluxo no GitHub Actions, adicionar um manifesto por fixture em `tests/fixtures/generated-projects/<caso>/manifest.json` quando a CLI e o catálogo estiverem disponíveis. Cada fixture deve gerar exatamente um `.slnx` na raiz da saída. O workflow gera duas cópias em diretórios novos, compara os arquivos e executa build e testes na primeira cópia.
