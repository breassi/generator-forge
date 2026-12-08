# ADR 0003 — Geração determinística

**Status:** Proposto

## Contexto

Desenvolvedores e CI precisam reproduzir uma saída para revisar alterações nos modelos e investigar falhas de build.

## Decisão

Para a mesma versão do gerador, versão do modelo e parâmetros efetivos, produzir os mesmos caminhos relativos e bytes. Ordenar caminhos e coleções derivadas por comparação ordinal. Usar cultura invariável e gravar arquivos de texto gerados em UTF-8 sem BOM, com LF. Copiar arquivos binários byte a byte.

O renderizador só recebe os dados normalizados do manifesto e do catálogo. Datas, identificadores e demais valores variáveis que façam parte do projeto gerado devem vir de parâmetros explícitos. O diretório absoluto de saída, a configuração regional e a ordem de enumeração do sistema de arquivos ficam fora do conteúdo gerado.

## Alternativas e consequências

Snapshots podem revisar saídas conhecidas, mas uma execução isolada pode deixar passar variações entre execuções. O workflow compara duas gerações antes de compilar a saída. A garantia cobre caminhos e conteúdo dos arquivos gerados. A reprodução do build também depende do SDK e das dependências declaradas pelo modelo.
