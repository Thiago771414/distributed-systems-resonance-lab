# Systems Resonance Lab — Engineering the Unexpected

Laboratório educacional independente de Thiago Reis Lima. Complementa o [ATLAS AI-103](https://thiago771414.github.io/ai103-architecture-visualization/) e conecta engenharia eletromecânica ferroviária, confiabilidade de sistemas distribuídos e segurança de agentes.

## Executar e publicar

Abra `index.html` no navegador ou execute `python -m http.server 8000` na raiz e acesse `http://localhost:8000`. Não há dependências, build, backend, credenciais ou chamadas pagas. Todos os cálculos ocorrem localmente no navegador. Links de referências são externos.

Sugestão de repositório: `distributed-systems-resonance-lab`.

1. Crie um repositório vazio no GitHub.
2. Extraia o ZIP e envie **os arquivos da raiz** (incluindo `.nojekyll` e `assets/`).
3. Em Settings → Pages, escolha Deploy from a branch → main → /(root) → Save.

```powershell
git init
git add .
git commit -m "feat: introduce systems resonance and agent safety lab"
git branch -M main
git remote add origin https://github.com/Thiago771414/distributed-systems-resonance-lab.git
git push -u origin main
```

O endereço acima é sugerido, não um repositório criado ou publicado. Se usar outro nome, altere o remote.

## Bancadas

- A: oscilador harmônico forçado de um grau de liberdade, resposta estacionária normalizada M = 1/sqrt((1-r²)²+(2ζr)²). Sem dados de um motor real; não é procedimento de manutenção.
- B: replay sintético de emissão/validação de sessão, com ajuste de wall clock e relógio monotônico local. Recria o diferencial reportado de −1.225 ms, não os timestamps originais. A política de gate representa uma hipótese de contenção, não uma correção implementada no MiniShop.
- C: modelo discreto de fila. A cada ciclo, entram N operações novas e as pendências anteriores retornam. O serviço processa até C operações; dois ciclos podem ficar indisponíveis. O modo limitado admite até 2C operações, encaminhando excedentes para revisão. Não modela backoff/jitter real, inferência, exploração, credenciais ou um protocolo de agentes. O total de trabalho permanece contabilizado; não há descarte silencioso. É uma analogia de feedback coletivo.
- D: cinco perguntas de diagnóstico com laudo e explicações.

A coordenação emergente não é sinônimo de ressonância física, clock skew, intenção, consciência ou ataque. O caso MiniShop demonstrou uma rejeição indevida de sessão, não exploração por IA. O episódio Hugging Face é uma referência independente, sem evidência de mecanismo temporal comum. Ver `EVIDENCE.md` e referências na página.

## Testes

`node --test tests/model.test.cjs` testa a lógica pura com Node.js 18+ (sem pacotes externos).

O projeto não modifica o MiniShop, ATLAS, Docker ou WSL, e não inclui logs brutos, segredos ou dados privados do ambiente. Não é produto oficial da Microsoft, Docker ou OpenAI.
