# Cópia offline de frotas.localiza.com

Cópia navegável das 22 páginas institucionais do site de frotas, capturada em 29/12/2026. Serve de referência do site atual para o projeto de redesign.

**Uso interno.** O conteúdo, as imagens e a marca são da Localiza. Não republicar nem hospedar em endereço público.

## Como abrir

- Dê dois cliques em `index.html` (home) ou em `_indice.html` (lista de todas as páginas). Funciona sem internet.
- Opcional, com um servidor local: `python -m http.server 8080` dentro desta pasta e abra `http://localhost:8080/`.
- Para virar repositório: `git init && git add . && git commit -m "Cópia do site em 29/12/2026"`.

## O que é e o que não é

- **É** a página como o navegador a montou: o HTML depois de o JavaScript do site rodar, com todos os estilos que estavam aplicados e as imagens em arquivos locais.
- **Não é** o código-fonte. O site real é feito em Next.js com WordPress como gerenciador de conteúdo; aqui só existe o resultado final. Para implementar mudanças, o caminho é o repositório do time de desenvolvimento.

## Estrutura

| Caminho | O que tem |
|---|---|
| `index.html`, `*.html`, `sistemas-de-gestao/*.html`, `blog/web-stories.html` | As páginas |
| `_estilos/` | Um arquivo de estilos por página, com tudo o que o navegador tinha aplicado |
| `_next/static/media/`, `images/` | Ícones e ilustrações servidos pelo próprio site |
| `wp-content/uploads/` | Fotos e imagens do gerenciador de conteúdo |
| `_externos/` | Imagens de outros endereços (miniatura do vídeo no YouTube) |
| `_offline/menu.js` | Menu simplificado criado para esta cópia (não é código do site) |
| `_original/*.html.txt` | O HTML como o servidor entrega, antes do JavaScript, em texto para não executar nada |
| `_indice.html` | Lista das páginas |
| `paginas.json` | A mesma lista, para scripts e para IA |

## Páginas

| Arquivo | Título | Endereço original |
|---|---|---|
| `index.html` | Localiza Gestão de Frotas / Gestão de Frotas para empresas | https://frotas.localiza.com/ |
| `blog.html` | Blog / Localiza Gestão de Frotas | https://frotas.localiza.com/blog |
| `como-funciona.html` | Terceirização de frotas: o que é, como funciona e benefícios | https://frotas.localiza.com/como-funciona |
| `empresas.html` | Localiza Empresas / Soluções de mobilidade para sua empresa | https://frotas.localiza.com/empresas |
| `fale-conosco.html` | Preencha o formulário que entraremos em contato / Localiza Gestão de Frotas | https://frotas.localiza.com/fale-conosco |
| `gestao-de-frotas.html` | Localiza para Empresas / Gestão e Terceirização da Frota | https://frotas.localiza.com/gestao-de-frotas |
| `login.html` | Localiza Empresas / Login | https://frotas.localiza.com/login |
| `porque-a-localiza.html` | Por que terceirizar frota de carros / Localiza Gestão de Frotas | https://frotas.localiza.com/porque-a-localiza |
| `sistemas-de-gestao.html` | Sistemas de Gestão | https://frotas.localiza.com/sistemas-de-gestao |
| `sofit.html` | Sofit / Localiza Gestão de Frotas | https://frotas.localiza.com/sofit |
| `sustentabilidade.html` | Programa de Sustentabilidade / Localiza Gestão de Frotas | https://frotas.localiza.com/sustentabilidade |
| `vantagens-de-terceirizar.html` | Vantagens de terceirizar a frota / Localiza Gestão de Frotas | https://frotas.localiza.com/vantagens-de-terceirizar |
| `veiculos-eletricos.html` | Veículos Elétricos / Localiza Gestão de Frotas | https://frotas.localiza.com/veiculos-eletricos |
| `veiculos-especiais.html` | Veículos Especiais / Localiza Gestão de Frotas | https://frotas.localiza.com/veiculos-especiais |
| `veiculos-pesados.html` | Veículos Pesados / Localiza Gestão de Frotas | https://frotas.localiza.com/veiculos-pesados |
| `blog/web-stories.html` | Web Stories / Localiza Gestão de Frotas | https://frotas.localiza.com/blog/web-stories |
| `sistemas-de-gestao/consultoria.html` | Consultoria / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/consultoria |
| `sistemas-de-gestao/faturamento-eletronico.html` | Faturamento Eletrônico / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/faturamento-eletronico |
| `sistemas-de-gestao/meu-carro.html` | Àrea do condutor / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/meu-carro |
| `sistemas-de-gestao/multas.html` | Multas / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/multas |
| `sistemas-de-gestao/my-fleet.html` | My Fleet / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/my-fleet |
| `sistemas-de-gestao/telemetria.html` | Telemetria / Localiza Gestão de Frotas | https://frotas.localiza.com/sistemas-de-gestao/telemetria |

## O que foi alterado em relação ao site

1. **Scripts removidos.** Nenhum código do site roda na cópia. Com isso não há envio de formulário, chamada de análise de dados nem teste A/B disparados a partir dela.
2. **Rastreadores removidos.** Saíram Google Tag Manager, Bing, Facebook, Criteo, Hotjar, reCAPTCHA e o aviso de cookies.
3. **Caminhos reescritos.** Imagens e estilos apontam para arquivos locais. Links entre as 22 páginas apontam para os arquivos locais.
4. **Formulário inerte.** O formulário de `fale-conosco.html` aparece, mas não envia.
5. **Menu simplificado.** No site, os painéis do menu só existem depois de um clique e dependem de JavaScript. A cópia recria os mesmos links em um painel simples (`_offline/menu.js`).
6. **Atalho para o índice.** O botão escuro no canto inferior direito de cada página leva a `_indice.html`. Para tirar, apague o elemento com o atributo `data-copia-offline`.

## Limites

- **Versão de computador.** A captura foi feita em uma janela de 2560 px de largura. As regras de estilo para telas menores estão nos arquivos, mas o que o site decide por JavaScript conforme o tamanho da tela ficou no estado de computador.
- **Sem interação.** Perguntas frequentes não abrem, carrosséis não giram, o vídeo não toca e o cabeçalho não muda de cor ao rolar.
- **Fonte.** O site pede a fonte Inter sem distribuí-la; em máquinas sem ela instalada o texto aparece em Arial, como no site.
- **Fora da cópia.** Posts do blog, páginas de cidade, web stories, `/ajudaempresas` e `/novomyfleet/login`. Esses links continuam apontando para o site na internet.
- **Retrato de um dia.** Se o site tinha um teste A/B ativo, a cópia mostra a versão que este navegador recebeu em 29/12/2026.

## Achados da captura

- **Imagens inexistentes.** As páginas referenciam 5 imagens que o servidor não entrega (erro 404). Na cópia elas continuam apontando para o endereço original:
- `https://localizafrotas-prd.azurewebsites.net/wp-content/uploads/Group-3299-1.png`
- `https://localizafrotas-prd.azurewebsites.net/wp-content/uploads/Group-3300-1.png`
- `https://localizafrotas-prd.azurewebsites.net/wp-content/uploads/Group-3474.png`
- `https://localizafrotas-prd.azurewebsites.net/wp-content/uploads/Group-3475.png`
- `https://localizafrotas-prd.azurewebsites.net/wp-content/uploads/Group-3980.png`
- **HTML inicial desatualizado.** O HTML que o servidor entrega (pasta `_original/`) cita 22 imagens que não existem mais; o JavaScript troca a maior parte por versões válidas depois de carregar. Quem lê a página sem JavaScript, como alguns robôs de busca, recebe as imagens quebradas.
- **Links com erro.** Cada subpágina de Sistemas de gestão tem um link para o seu endereço curto (`/my-fleet`, `/telemetria`, `/meu-carro`, `/consultoria`, `/faturamento-eletronico` e `/multas`), e esses endereços respondem erro 500 no site. Na cópia eles apontam para as subpáginas certas.
- **Ícone do site.** `/images/favicon.ico` responde erro 403.

## Como foi feita

As páginas foram abertas no Chrome, roladas até o fim e salvas com os estilos aplicados. Os arquivos foram baixados do próprio site e do endereço de mídia `localizafrotas-prd.azurewebsites.net`. Nenhum formulário foi enviado.
