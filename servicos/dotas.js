/**
 * DOTAS SISTEMAS — Núcleo universal | 1.0.0
 * 01. FINALIDADE: registro e acesso direto a serviços independentes.
 * 02. AGENTE: leia este cabeçalho e a documentação da extensão antes de editar.
 * Preserve assinaturas públicas; mantenha código, documentação e testes juntos.
 * Não introduza Observer, dependências externas ou arquivos auxiliares sem autorização.
 * Cada extensão deve documentar finalidade, versão, ambientes, dependências,
 * assinaturas, parâmetros, retornos, erros, exemplos, limitações e testes.
 * Registre dependências antes dos consumidores; evite dependências circulares.
 * Separe recursos universais, navegador e Node. Nunca inclua segredos neste arquivo.
 * Não execute operações de negócio na carga; inicialização explícita.
 * Atualize versão e histórico a cada mudança funcional; teste ambos os ambientes.
 * 03. API: dotas(nome): serviço ou undefined; extend(nome, objeto|função):
 * registra e retorna serviço, rejeita nomes inválidos ou reservados/duplicados.
 * has(nome): boolean; list(): array de nomes em ordem de registro.
 * version: string; environment: browser, node, worker ou unknown.
 * 04. USO: dotas.extend("math", {sum:(a,b)=>a+b}); dotas.math.sum(1,2).
 * Browser: script clássico; Node: require("./dotas.js") (CommonJS).
 * 05. LIMITES: registro em memória por contexto; sem sincronização entre contextos.
 * SQLite e AJAX ainda não migrados. Não substitui a biblioteca existente nesta etapa.
 * 06. HISTÓRICO: 1.0.0 — núcleo inicial, sem extensões de negócio.
 */
(function (root) {
    "use strict";

    // 01 — Núcleo universal
    const services = new Map();
    const environment = typeof process !== "undefined" && process.versions?.node
        ? "node" : typeof window !== "undefined" && typeof document !== "undefined"
        ? "browser" : typeof WorkerGlobalScope !== "undefined" && root instanceof WorkerGlobalScope
        ? "worker" : "unknown";

    function dotas(name) {
        return services.get(name);
    }

    function extend(name, service) {
        if (typeof name !== "string" || !/^[a-z][a-z0-9_]*$/.test(name))
            throw new TypeError("Nome de extensão inválido");
        if (name in dotas || name === "then")
            throw new Error("Nome reservado ou extensão existente: " + name);
        if (service === null || !["object", "function"].includes(typeof service))
            throw new TypeError("Serviço inválido");
        Object.defineProperty(dotas, name, {value: service, enumerable: true});
        services.set(name, service);
        return service;
    }

    Object.defineProperties(dotas, {
        version: {value: "1.0.0", enumerable: true},
        environment: {value: environment, enumerable: true},
        extend: {value: extend, enumerable: true},
        has: {value: name => services.has(name), enumerable: true},
        list: {value: () => Array.from(services.keys()), enumerable: true}
    });

    // 02 — Serviços universais (futuras extensões)

    // 03 — Front-end (futuras extensões)
    if (environment === "browser") {
        // Registrar somente serviços compatíveis com navegador.
    }

    // 04 — Back-end (futuras extensões)
    if (environment === "node") {
        // Registrar somente serviços compatíveis com Node.js.
    }

    // 05 — Exportação
    if (typeof module !== "undefined" && module.exports) {
        module.exports = dotas;
    } else {
        if ("dotas" in root) throw new Error("Dotas já carregado");
        Object.defineProperty(root, "dotas", {value: dotas, enumerable: true});
    }
})(globalThis);
