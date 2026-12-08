# Formato do catálogo

O catálogo proposto usa diretórios versionados no Git. Cada versão oferece um descritor `template.json` e uma árvore `files/` com os arquivos de entrada.

```text
catalog/
└── dotnet-webapi/
    └── 1.0.0/
        ├── template.json
        └── files/
```

```json
{
  "schemaVersion": 1,
  "id": "dotnet-webapi",
  "version": "1.0.0",
  "parameters": {
    "projectName": {
      "type": "string",
      "required": true
    }
  }
}
```

O identificador usa letras ASCII minúsculas, dígitos e hífens. A versão usa SemVer e deve coincidir com o diretório. Na versão 1 do descritor, os parâmetros aceitam os tipos `string` e `boolean`. Um parâmetro opcional pode fornecer `default` do tipo declarado. O consumidor seleciona uma versão exata pelo [manifesto](../decisions/0002-formato-do-manifesto.md).

O descritor, os arquivos e os valores padrão de uma versão publicada são imutáveis. Qualquer mudança que possa alterar a saída requer uma nova versão do modelo.
