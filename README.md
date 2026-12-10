# Dark Souls Archive

Site estático em HTML, CSS e JavaScript para explorar a história e as classes iniciais da trilogia Dark Souls.

## Como abrir

Abra `darksouls/index.html` em um navegador. O projeto não requer instalação de dependências nem etapa de build.

## Navegação

- **Início:** apresentação da trilogia e galeria.
- **História:** selecione um jogo no submenu lateral para ler sua história.
- **Classes:** selecione um jogo e uma classe para ver atributos e equipamento inicial.

As seleções de jogo em História e Classes são independentes e ficam nos parâmetros da URL.

## Estrutura

- `darksouls/data/`: dados históricos e de classes separados por jogo.
- `darksouls/js/components/`: sidebar, seletores e painéis reutilizáveis.
- `darksouls/js/`: inicialização específica de cada página.
- `darksouls/styles/`: estilos globais, componentes, navegação e páginas.
- `darksouls/img/`: artes dos jogos, decoração e retratos estáticos provisórios.

Os arquivos `ds1.html`, `ds2.html` e `ds3.html` mantêm compatibilidade com os endereços antigos e encaminham para a página de História correspondente.
