 - Catálogo de Doces - Dona Maria

Este projeto foi desenvolvido para a Avaliação Prática 2 de Frontend Web. Trata-se de um sistema de loja de doces com uma área pública de catálogo e uma área administrativa para o gerenciamento (CRUD).

 - Estrutura do Projeto

Plaintext
SiteHTMLprova/
├── index.html              # Página pública: catálogo e carrinho
├── admin.html              # Painel administrativo: CRUD de doces
├── css/
│   └── style.css           # Estilos globais e responsividade
└── js/
    ├── models/
    │   └── SweetModel.js   # Molde do objeto doce (apenas atributos, sem lógica)
    ├── services/
    │   ├── StorageService.js  # Lida com o localStorage (JSON.parse/stringify e try/catch)
    │   ├── SweetService.js    # Regras de negócio e persistência do catálogo
    │   └── CartService.js     # Regras de negócio e persistência do carrinho
    └── controllers/
        ├── AdminController.js    # Manipulação de DOM do painel admin
        ├── CatalogController.js  # Manipulação de DOM da vitrine pública
        ├── CartController.js     # Manipulação de DOM do carrinho
        └── ThemeController.js    # Alternância de tema claro/escuro

 - Organização e Separação de Responsabilidades

O código foi dividido em três camadas seguindo um padrão MVC simplificado:

Model (SweetModel): Define apenas a estrutura estrita do objeto doce (id, name, description, price, image, category). O model não tem lógica nenhuma, só as propriedades.

Services (SweetService, CartService, StorageService): É onde fica a lógica de verdade. O StorageService é o único que lida com o try/catch e a conversão de dados no localStorage.

Controllers: Ficam responsáveis apenas por receber eventos do DOM, invocar os Services e atualizar a interface gráfica.

 - Decisões Técnicas
-Persistência com JSON e LocalStorage
O CRUD utiliza o localStorage como banco de dados simulado. Toda a serialização passa pelo StorageService, usando obrigatoriamente JSON.stringify() e JSON.parse(). Na primeira abertura, o SweetService injeta um produto inicial usando uma imagem com link fixo para evitar quebra em redes com bloqueio.

-Responsividade (Mobile-First no Admin)
Utilizei CSS Grid e Media Queries. Os cards da vitrine se adaptam de 1 até 4 colunas. Para evitar scroll horizontal na tabela do painel pelo celular, o <thead> é ocultado e cada linha da tabela é transformada visualmente em um "card", usando o atributo data-label e o pseudo-elemento ::before.

-Sem ES6 Modules
Para garantir que o projeto funcione via protocolo file:// (apenas com dois cliques no HTML) sem precisar de um servidor local, os scripts são carregados sequencialmente no final dos arquivos, garantindo a ordem: StorageService → SweetModel → Services → Controllers.

-Notificações e Modais Customizados
Para melhorar a usabilidade, removi os alertas nativos do navegador (alert() e confirm()). Criei notificações do tipo "Toast" dinâmicas para os avisos de sucesso e um Modal HTML customizado para confirmar a exclusão de doces, assim fica mais agradável visualmente do que um alert padrão do navegador.

-Funcionalidade Extra: Carrinho e WhatsApp
Implementei um carrinho de compras flutuante com cálculo de total em tempo real. Ao finalizar o pedido, o texto é formatado e enviado via link wa.me direto para o WhatsApp.

-Funcionalidade Extra: Dark Mode
O usuário pode alternar o tema do site. A preferência (claro/escuro) é salva no localStorage para as próximas visitas.

 - Como Executar

O projeto não requer instalação de dependências ou servidor local.

Extraia a pasta do projeto.

Abra o arquivo index.html em qualquer navegador (Chrome, Edge, OperaGX).

Para testar o CRUD, clique na aba "Ateliê (Admin)" no menu superior.