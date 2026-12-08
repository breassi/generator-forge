<script setup>
import { computed, ref } from 'vue'
import { Handle, Position, VueFlow, setupVueFlow } from '@xyflow/vue'
import { projectPreview, template } from './project-preview'

const projectName = ref('Example.Api')
const selectedId = ref('api')
const { fitView, zoomIn, zoomOut } = setupVueFlow()

const name = computed(() => projectName.value.trim())
const validName = computed(() => /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)*$/.test(name.value))
const manifest = computed(() => ({
    schemaVersion: 1,
    template: { id: template.id, version: template.version },
    parameters: { projectName: name.value },
}))
const manifestJson = computed(() => JSON.stringify(manifest.value, null, 2))
const items = computed(() => projectPreview(validName.value ? name.value : 'Meu.Projeto'))
const selected = computed(() => items.value.find((item) => item.id === selectedId.value))

const kindLabels = {
    project: 'Solução',
    component: 'Componente',
    file: 'Arquivo',
    test: 'Teste',
}

const nodes = computed(() => items.value.map((item) => ({
    id: item.id,
    type: 'artifact',
    position: item.position,
    data: item,
})))
const edges = computed(() => items.value.filter((item) => item.parent).map((item) => ({
    id: `${item.parent}-${item.id}`,
    source: item.parent,
    target: item.id,
    type: 'smoothstep',
    style: { stroke: '#8c9bb6', strokeWidth: 1.5 },
})))

function downloadManifest() {
    if (!validName.value) return

    const url = URL.createObjectURL(new Blob([`${manifestJson.value}\n`], {
        type: 'application/json',
    }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'manifest.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
    <header class="topbar">
        <div class="topbar-content">
            <a class="brand" href="./" aria-label="GeneratorForge, início">
                <span class="brand-mark" aria-hidden="true">⌘</span>
                GeneratorForge
            </a>
            <span class="topbar-label">Editor de manifesto</span>
        </div>
    </header>

    <main class="workspace">
        <div class="page-heading">
            <h1>Configurar projeto</h1>
            <p>Defina o manifesto e explore a estrutura prevista para o projeto.</p>
        </div>

        <div class="editor-layout">
            <section class="card configuration" aria-labelledby="configuration-heading">
                <div class="card-heading">
                    <h2 id="configuration-heading">Manifesto</h2>
                    <span class="version">Esquema v1</span>
                </div>

                <form @submit.prevent="downloadManifest">
                    <label for="template">Modelo</label>
                    <select id="template" :value="template.id">
                        <option :value="template.id">{{ template.label }}</option>
                    </select>

                    <label for="template-version">Versão do modelo</label>
                    <select id="template-version" :value="template.version">
                        <option :value="template.version">{{ template.version }}</option>
                    </select>

                    <label for="project-name">Nome do projeto</label>
                    <input
                        id="project-name"
                        v-model="projectName"
                        autocomplete="off"
                        spellcheck="false"
                        required
                        maxlength="100"
                        :aria-invalid="!validName"
                        aria-describedby="project-name-hint"
                    >
                    <p id="project-name-hint" class="hint" :class="{ error: !validName }">
                        {{ validName ? 'Exemplo: MinhaEmpresa.Api' : 'Use segmentos que começam com letra, separados por pontos.' }}
                    </p>

                    <button class="primary" :disabled="!validName" type="submit">
                        Baixar manifesto
                    </button>
                </form>

                <details class="manifest-json">
                    <summary>Ver JSON</summary>
                    <pre>{{ manifestJson }}</pre>
                </details>
            </section>

            <section class="card exploration" aria-labelledby="exploration-heading">
                <div class="card-heading">
                    <div>
                        <h2 id="exploration-heading">Estrutura do projeto</h2>
                        <p class="hint">Prévia do modelo. Selecione um nó para ver seus detalhes.</p>
                    </div>
                </div>

                <div class="diagram" aria-label="Diagrama da estrutura prevista">
                    <VueFlow
                        :nodes="nodes"
                        :edges="edges"
                        :nodes-draggable="false"
                        :nodes-connectable="false"
                        :elements-selectable="false"
                        :min-zoom="0.3"
                        :max-zoom="1.5"
                        fit-view
                    >
                        <template #node-artifact="{ data }">
                            <Handle v-if="data.parent" class="artifact-handle" type="target" :position="Position.Left" />
                            <button
                                type="button"
                                class="diagram-node nopan"
                                :class="['kind-' + data.kind, { 'is-selected': selectedId === data.id }]"
                                :aria-pressed="selectedId === data.id"
                                @click.stop="selectedId = data.id"
                            >
                                <span class="node-kind">{{ kindLabels[data.kind] }}</span>
                                <strong :title="data.title">{{ data.title }}</strong>
                            </button>
                            <Handle
                                v-if="data.kind === 'project' || data.kind === 'component' || data.id === 'tests'"
                                class="artifact-handle"
                                type="source"
                                :position="Position.Right"
                            />
                        </template>
                    </VueFlow>
                    <div class="diagram-controls" role="group" aria-label="Controles do diagrama">
                        <button type="button" aria-label="Aumentar zoom" @click="zoomIn()">+</button>
                        <button type="button" aria-label="Diminuir zoom" @click="zoomOut()">−</button>
                        <button type="button" aria-label="Ajustar à área visível" @click="fitView()">↔</button>
                    </div>
                </div>

                <div v-if="selected" class="selection" aria-live="polite">
                    <span class="selection-kind" :class="'kind-' + selected.kind">
                        {{ kindLabels[selected.kind] }}
                    </span>
                    <div>
                        <h3>{{ selected.title }}</h3>
                        <code>{{ selected.path }}</code>
                        <p>{{ selected.description }}</p>
                    </div>
                </div>
            </section>
        </div>
    </main>
</template>
