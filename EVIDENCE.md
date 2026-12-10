# Registro de evidências e limites

Fonte primária: relato técnico fornecido pelo autor sobre a Phase 8C1 do MiniShop. Este resumo é preparado para publicação; o arquivo de conversa original, caminhos locais e detalhes desnecessários não foram incluídos. Não houve auditoria independente dos logs.

## Observações reportadas

- Inicialmente: uma sessão não expirada e não revogada aparentou estar emitida 1.225 ms no futuro; HTTP 428 `SESSION_REQUIRED` antes da validação da resposta.
- Emissão e validação usavam `clock_timestamp()` após obter o lock de controle. `now()`/`transaction_timestamp()` não explicaram o resultado. Diferença de precisão medida inferior a 1 ms.
- PostgreSQL com tsc: 4 retrocessos em 1.200 amostras, máximo 2.477 ms. Linux independente: 3 em 800. Com hyperv_clocksource_tsc_page: 4 em 1.200, máximo 3.502 ms. tsc foi restaurado.
- Uma reversão registrou PostgreSQL −2.461 ms e avanço monotônico Node +115 ms.

| Condição | Duração (s) | Retrocessos | Máximo (ms) |
|---|---:|---:|---:|
| Docker ligado | 80.179 | 3 | 2147.870 |
| Docker parado | 80.196 | 0 | não observado |
| Docker religado | 80.182 | 3 | 2149.455 |

800 amostras por condição, intervalo aproximado de 100 ms. Intervalos entre saltos ~30 s. Um trace registrou chamadas `settimeofday` bem-sucedidas em três intervalos, atribuídas a `initd-services` por nomes de threads recuperados após a captura. A fonte imediata é bem sustentada no host; a origem do horário-alvo divergente não está estabelecida. Atividade de outros sincronizadores e Windows Time não sincronizado são observações, não confirmação de causalidade. Outra janela de 80 segundos não mostrou saltos.

## Separação de falhas e verificação posterior

Rodada instável: 75/100 lifecycle, 986/1.012 backend, 391/391 frontend e 4/4 ingress. O HTTP 428 foi explicado. O checkpoint perdido, 23 recusas de conexão e a discrepância de dispatch não tiveram causa comum demonstrada. Rodada posterior: 100/100 lifecycle e 1.012/1.012 backend, sem reversões observadas em 2.400 amostras pré-teste e 9.278 sob carga. A estabilidade definitiva do host não foi comprovada. O defeito de navegação Back foi tratado separadamente; não atribuímos esse defeito a relógios. O estudo focaliza a investigação de tempo, não o estado atual de todas as fases do MiniShop.

## Separação epistêmica

1. Relato profissional: experiência com oscilações e diagnóstico embarcado em locomotivas, sem modelo de motor, técnica exata ou dados de instrumentação identificados.
2. Evidência de desenvolvimento: resultados reportados acima, não reexecutados aqui.
3. Referência pública: incidente Hugging Face/ExploitGym descrito pela OpenAI em 26/08/2026. Não há nexo causal demonstrado com o caso MiniShop.
4. Hipóteses didáticas: relógios inconsistentes podem afetar coordenação, disponibilidade e ordenação; assincronia amplia interleavings e exposição a falhas, mas não necessariamente as causa. A simulação de fila é abstrata e não ensina exploração de sistemas.

## Referências externas

- OpenStax, Forced Oscillations: https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations
- PostgreSQL 16, Date/Time Functions: https://www.postgresql.org/docs/16/functions-datetime.html
- Node.js, process.hrtime.bigint: https://nodejs.org/api/process.html#processhrtimebigint
- Lamport (1978), Time, Clocks, and the Ordering of Events in a Distributed System: https://doi.org/10.1145/359545.359563
- Docker issue #761: https://github.com/docker/desktop-feedback/issues/761 (relato relacionado, não prova isolada da causa neste host)
- Canonical, WSL time sync: https://ubuntu.com/wsl/docs/stable/explanation/time-sync/
- Microsoft, Agent orchestration patterns: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns/
- AWS, Control and limit retry calls: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_mitigate_interaction_failure_limit_retries.html
- OpenAI, The Hugging Face incident and the road ahead: https://openai.com/pt-BR/index/hugging-face-incident-and-the-road-ahead/
