# LP Dra. Giovanna Passerini

Protótipo para aprovação da landing page da Dra. Giovanna Passerini, feito a partir da copy aprovada e do logo oficial.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lp-dra-giovanna/
- LP: https://aprovacoes.3ads.com.br/lp-dra-giovanna/dra-giovanna/

A página tem `noindex, nofollow` e não aparece em buscadores.

## Estrutura

- `build.mjs`: conteúdo da página e geração do HTML. Para mudar texto, edite nele e rode `node build.mjs`.
- `layout-v2.mjs`: modelos das seções (mesmo padrão da LP do Dr. Arthur).
- `assets/v2.css`: layout e cores (verde do logo `#1b332a`, areia `#e0bd8f`; fontes Gilda Display e Open Sans). Ao alterar, aumente o `cssVersion` no `build.mjs`.
- `assets/main.js`: animação de entrada, máscara de telefone e mensagem de envio do formulário.
- `copy/`: copy original (fora do repositório).

## Pendências antes de ir ao ar

- Relatos reais autorizados pelas pacientes (marcados em amarelo).
- Confirmar autorização para o retrato do topo fornecido no Figma e o quadro do Instagram usado em “Quem sou eu”.
- Confirmar o número do WhatsApp (veio do link da bio do Instagram).
- Ligar o formulário a um destino real; hoje ele só mostra a mensagem de confirmação.
