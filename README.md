# Polinize — App de Floricultura

Trabalho da disciplina **Programação para Dispositivos Móveis** (React Native + Expo).

O Polinize simula o app de uma floricultura de Maringá. O nome vem da polinização: assim como as abelhas levam o pólen de flor em flor, o app leva flores de quem envia para quem recebe. O cliente navega pelo catálogo de flores, plantas e presentes, vê os detalhes de cada item, compra, consulta as encomendas vindas de uma API e cadastra novas encomendas.

## Integrante

| Nome | RA |
| --- | --- |
| Micaela Dorneles Venialgo | 23150068-2 |

## Como instalar e rodar

Pré-requisitos: [Node.js](https://nodejs.org/) (versão LTS) e o app **Expo Go** no celular (Android ou iOS), ou um emulador.

```bash
# 1. Clonar o repositório
git clone https://github.com/wwwwilg/polinize-app.git
cd polinize-app

# 2. Instalar as dependências
npm install
npx expo install react react-native react-native-safe-area-context expo-status-bar @expo/vector-icons

# 3. Iniciar o projeto
npx expo start
```

Depois, é só escanear o QR Code com o Expo Go (Android) ou com a câmera (iOS). Celular e computador precisam estar na mesma rede Wi-Fi. O celular também precisa de internet, porque as fotos dos produtos e as encomendas vêm da web.
Para abrir direto no emulador Android, aperte `a` no terminal.

> O `npx expo install` escolhe automaticamente as versões compatíveis com o SDK do Expo. Se o Expo Go avisar que a versão do SDK é incompatível, rode `npx expo install --fix` e inicie de novo.

## Funcionalidades

**Tela 1 — Boas-vindas**
- Logo centralizada (um favo de mel com uma flor), título "Bem-vindo" e subtítulo explicando o app
- Botão "Começar" fixo no rodapé, que leva para a Home

**Tela 2 — Home**
- Lista horizontal de categorias macro (Flores, Plantas, Presentes)
- Ao tocar numa categoria macro, aparecem as categorias micro dela (ex.: Flores → Rosas, Orquídeas, Do campo), filtradas com `filter()`
- Grade de produtos em 2 colunas (`FlatList` com `numColumns={2}`) com foto, nome e preço
- Selo "Promoção" e preço em destaque (com preço antigo riscado) nos itens em oferta

**Tela 3 — Detalhe do item**
- Imagem no topo, nome, categoria, descrição e preço
- Botão "Comprar" sempre visível no rodapé, que exibe um `Alert` de item comprado

**Tela 4 — Encomendas (API)**
- Busca os dados em `https://jsonplaceholder.typicode.com/posts` com `axios` dentro de `useEffect`
- `ActivityIndicator` enquanto carrega
- Mensagem de erro amigável (sem internet, erro 404, erro 500, tempo esgotado) com botão "Tentar novamente"
- Busca com `TextInput` e botão "Buscar": não busca com o campo vazio e mostra "Nenhum item encontrado" quando não há resultado
- Puxar a lista para baixo recarrega os dados

**Tela 5 — Cadastro**
- Formulário com nome, preço, descrição e categoria
- Validação dos campos obrigatórios com `Alert`
- Envio com `axios.post()`; a nova encomenda aparece no topo da lista
- Formulário limpo após o envio, com mensagem de sucesso ou erro
- **Extra:** edição com `axios.put()` e exclusão com `axios.delete()` (com confirmação via `Alert`)

## Tecnologias e conceitos usados

- React Native + Expo
- Componentes, props, `useState` e `useEffect`
- Ícones da biblioteca Ionicons (`@expo/vector-icons`)
- `StyleSheet.create()` e Flexbox (layouts em `row` e `column`, `justifyContent` e `alignItems`)
- `FlatList` (vertical, horizontal e em grade) com `keyExtractor`
- `ActivityIndicator`, `Alert`, `TextInput`
- Axios (GET, POST, PUT e DELETE)

## Estrutura de pastas

```
├── App.js                  # Controle de navegação e estado compartilhado
├── assets/                 # Logo e ícones do app
└── src/
    ├── components/         # Componentes reutilizáveis
    │   ├── CategoryItem.js   # Chip de categoria (macro, micro e formulário)
    │   ├── CustomButton.js   # Botão com variantes e loading
    │   ├── OrderCard.js      # Card de encomenda
    │   ├── ProductCard.js    # Card de produto da grade
    │   ├── ScreenHeader.js   # Cabeçalho com botão voltar opcional
    │   └── TabBar.js         # Barra de navegação inferior
    ├── screens/            # Telas do app
    │   ├── WelcomeScreen.js
    │   ├── HomeScreen.js
    │   ├── ProductDetailScreen.js
    │   ├── ApiListScreen.js
    │   └── RegisterScreen.js
    ├── data/produtos.js    # Catálogo local (categorias e produtos)
    ├── services/api.js     # Configuração do axios e mensagens de erro
    ├── theme/cores.js      # Paleta de cores e fonte dos títulos
    └── utils/
        ├── formatarPreco.js
        └── fotos.js        # Monta o endereço das fotos do Unsplash
```

## Prints das telas

| Boas-vindas | Home | Home (filtro) |
| --- | --- | --- |
| ![Boas-vindas](docs/prints/01-boas-vindas.png) | ![Home](docs/prints/02-home.png) | ![Filtro](docs/prints/03-home-filtro.png) |

| Detalhe | Compra (Alert) | Encomendas (API) |
| --- | --- | --- |
| ![Detalhe](docs/prints/04-detalhe.png) | ![Compra](docs/prints/04b-comprar.png) | ![API](docs/prints/05-encomendas.png) |

| Cadastro |
| --- |
| ![Cadastro](docs/prints/06-cadastro.png) |

## Créditos das fotos

As fotos dos produtos são do [Unsplash](https://unsplash.com), um banco de imagens gratuito (licença Unsplash: uso livre, inclusive sem atribuição). Mesmo assim, fica o crédito a cada fotógrafo:

| Produto | Fotógrafo(a) | Link |
| --- | --- | --- |
| Rosa Vermelha | dhanya purohit | [foto](https://images.unsplash.com/photo-1644063097724-36447e3aab73) |
| Rosa Rosé | Amelia Cui | [foto](https://images.unsplash.com/photo-1679621634381-3e04db724a67) |
| Orquídea Branca | Harper Sunday | [foto](https://images.unsplash.com/photo-1566553253535-64c91138b407) |
| Orquídea Lilás | Earl Wilcox | [foto](https://images.unsplash.com/photo-1609631546661-9975bf3476d0) |
| Girassol | Cath Smith | [foto](https://images.unsplash.com/photo-1567978581684-802453e2e2af) |
| Lavanda em Vaso | Townsend Walton | [foto](https://images.unsplash.com/photo-1738197112387-c7f920f057d8) |
| Suculenta Echeveria | Andrea Hajdu | [foto](https://images.unsplash.com/photo-1669144457395-0ea4b03edaac) |
| Aloe Mini | Matthew Ball | [foto](https://images.unsplash.com/photo-1621274220348-41dc235ff439) |
| Muda de Jiboia | Kelsey Brown | [foto](https://images.unsplash.com/photo-1599067897079-aedd464866d6) |
| Costela-de-Adão na Água | Sarah Dorweiler | [foto](https://images.unsplash.com/photo-1487700160041-babef9c3cb55) |
| Jiboia Neon | Ehsan ahmadnejad | [foto](https://images.unsplash.com/photo-1587565276451-50341f70b552) |
| Cacto Bola | Ugur Akdemir | [foto](https://images.unsplash.com/photo-1497214068716-571605b05ca8) |
| Mini Cacto | Annie Spratt | [foto](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a) |
| Buquê de Rosas Brancas | Flor Saurina | [foto](https://images.unsplash.com/photo-1618239265038-9e4c865fbd10) |
| Buquê de Tulipas | Hayley Maxwell | [foto](https://images.unsplash.com/photo-1617176756162-447320192d98) |
| Buquê Romântico | Natalie Kinnear | [foto](https://images.unsplash.com/photo-1695309669006-990749c32224) |
| Cesta Flores do Campo | Fiona Murray-deGraaff | [foto](https://images.unsplash.com/photo-1610247673162-4aa582ed741d) |
| Arranjo de Mesa | Natalie Kinnear | [foto](https://images.unsplash.com/photo-1742318693071-2c54dcb60ae2) |
| Caixa Rosa e Carinho | Walls.io | [foto](https://images.unsplash.com/photo-1706515566353-c7435ac1d0fc) |
| Caixa Surpresa | Patrick Perkins | [foto](https://images.unsplash.com/photo-1668463876833-339717e58c4c) |

## Observação sobre a API

O JSONPlaceholder é uma API de testes: ela responde a POST, PUT e DELETE normalmente, mas não grava nada de verdade. Por isso, as alterações ficam salvas apenas no estado do app enquanto ele está aberto. Os textos das encomendas vindas da API estão em latim porque são os dados de exemplo do próprio JSONPlaceholder.
