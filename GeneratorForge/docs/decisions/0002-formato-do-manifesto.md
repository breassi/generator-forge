# ADR 0002 — Formato do manifesto de geração

**Status:** Proposto

## Contexto

A geração precisa de uma entrada que possa ser revisada no Git, enviada pela API e reutilizada pela CLI.

## Decisão

Usar JSON em UTF-8 com uma versão inteira do esquema, uma referência exata ao modelo e parâmetros nomeados. Na versão 1, os campos `schemaVersion`, `template.id`, `template.version` e `parameters` são obrigatórios. Rejeitar propriedades desconhecidas ou duplicadas e parâmetros incompatíveis com o descritor do catálogo.

```json
{
  "schemaVersion": 1,
  "template": {
    "id": "dotnet-webapi",
    "version": "1.0.0"
  },
  "parameters": {
    "projectName": "Example.Api"
  }
}
```

O destino é uma opção da CLI ou da infraestrutura da API. A validação do manifesto acontece antes de qualquer gravação. Uma versão de esquema sem suporte produz um erro explícito.

## Alternativas e consequências

YAML facilitaria comentários, mas adicionaria um parser e convenções de tipagem. JSON pode ser lido com `System.Text.Json` e enviado diretamente pela API. Fixar a versão do modelo exige uma atualização explícita no manifesto a cada adoção de uma versão nova.
