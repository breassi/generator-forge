export const template = {
    id: 'dotnet-webapi',
    version: '1.0.0',
    label: 'ASP.NET Core Web API',
}

export function projectPreview(projectName) {
    return [
        {
            id: 'project',
            kind: 'project',
            title: projectName,
            path: `${projectName}.slnx`,
            description: 'Solução que reúne o projeto da API e o projeto de testes.',
            position: { x: 0, y: 118 },
        },
        {
            id: 'api',
            parent: 'project',
            kind: 'component',
            title: 'API',
            path: `src/${projectName}/${projectName}.csproj`,
            description: 'Projeto ASP.NET Core que hospeda os endpoints HTTP.',
            position: { x: 236, y: 55 },
        },
        {
            id: 'tests',
            parent: 'project',
            kind: 'test',
            title: 'Testes',
            path: `tests/${projectName}.Tests/${projectName}.Tests.csproj`,
            description: 'Projeto de testes automatizados da API.',
            position: { x: 236, y: 182 },
        },
        {
            id: 'program',
            parent: 'api',
            kind: 'file',
            title: 'Program.cs',
            path: `src/${projectName}/Program.cs`,
            description: 'Ponto de entrada da API e configuração do host ASP.NET Core.',
            position: { x: 472, y: 0 },
        },
        {
            id: 'settings',
            parent: 'api',
            kind: 'file',
            title: 'appsettings.json',
            path: `src/${projectName}/appsettings.json`,
            description: 'Configuração padrão da aplicação.',
            position: { x: 472, y: 100 },
        },
        {
            id: 'smoke-test',
            parent: 'tests',
            kind: 'test',
            title: 'ApiSmokeTests.cs',
            path: `tests/${projectName}.Tests/ApiSmokeTests.cs`,
            description: 'Teste inicial previsto para verificar a resposta da API.',
            position: { x: 472, y: 200 },
        },
    ]
}
