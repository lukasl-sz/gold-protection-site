# Gold Protection — novo site (B2C + Revenda)

Redesenho do goldprotection.com.br seguindo a identidade da marca (skill `gold-protection-ads`):
preto/grafite, branco e amarelo `#FFD426`, Poppins, fotos reais dos produtos em "estúdio" claro
com sombra de contato, marca d'água do escudo só no topo, sem neon/glow/partículas.

## Páginas

| Arquivo | Para quem | O que faz |
|---|---|---|
| `index.html` | Consumidor | Home: hero, coleções, mais vendidos, linha UltraPro, películas, depoimentos, chamada para lojistas |
| `loja.html` | Consumidor | Catálogo com filtro por categoria, busca (`?q=`) e ordenação por preço |
| `produto.html?id=…` | Consumidor | Página de produto: galeria, preço, variações de conector, sacola, especificações, dados para o Google (schema.org) |
| `peliculas.html` | Consumidor | Explica a linha Nano Kevlar, comparativo e "onde aplicar" (WhatsApp) |
| `revenda.html` | Lojista (B2B) | Máquina de blindagem, caixas de filmes, insumos, cadastro de revendedor |

## Como editar

Produtos, preços, fotos, WhatsApp e textos ficam em **`assets/js/data.js`**. As fotos vêm da CDN da loja atual.

## Animações

`assets/js/motion.js` usa a GSAP 3.13.0 (com os plugins ScrollTrigger e SplitText), guardada no próprio projeto em `assets/vendor/gsap/`.
A licença é a "standard license" gratuita da GSAP (https://gsap.com/standard-license).
Para atualizar, troque os três arquivos `.min.js` por uma versão nova.

## Ver no computador

```
node serve.js
```
Abra http://localhost:5173

## Compra (B2C)

A sacola funciona no navegador e o "Finalizar" abre o WhatsApp com o pedido e o total.
Para pagamento automático (Pix/cartão), o próximo passo é ligar a sacola a um checkout
(Loja Integrada, Shopify, Nuvemshop, Mercado Pago, etc.).
