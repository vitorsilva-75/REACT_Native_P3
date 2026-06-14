# 🚴‍♂️ Strava Clone - Tela de Login

Uma recriação fiel da tela de boas-vindas/login do aplicativo Strava desenvolvida em **React Native** utilizando o ecossistema **Expo**. O projeto aplica conceitos fundamentais de estilização com Flexbox, componentes customizados e gerenciamento de ativos locais (assets).

![Demonstração do App](./assets/PRINT_ORIGINAL.jpg)

## 📱 Demonstração Visual

A interface conta com:
*   **Imagem de fundo em tela cheia**: Utilização do componente `ImageBackground`.
*   **Identidade Visual**: Logomarca oficial e paleta de cores característica do Strava (Laranja `#FF5722`).
*   **Interface Limpa**: Exibição de mockup centralizado e botões de ação ("Entrar gratuitamente" e "Fazer login") com cantos arredondados na base da tela.
*   **Indicador de Carrossel**: Simulação visual dos pontos de paginação ativos.

---

## 🛠️ Tecnologias Utilizadas

*   **React Native** (Componentes nativos)
*   **Expo SDK** (Ambiente de desenvolvimento rápido)
*   **TypeScript** (Tipagem estática e segurança de código)

---

## 📁 Estrutura de Pastas Essencial

A organização dos arquivos segue o padrão de caminhos relativos corrigido para o carregamento de imagens:

```text
├── assets/
│   ├── background.png      # Foto de fundo da tela
│   ├── strava_logo.png     # Logo oficial no topo
│   └── print_app.png       # Print do app no centro
└── src/
    └── screens/
        └── LoginScreen.tsx # Código principal da tela
```

---

## 🚀 Como Executar o Projeto

Para clonar e testar este projeto localmente no seu dispositivo ou emulador, siga os passos abaixo:

### 1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:
*   [Node.js](https://nodejs.org)
*   Gerenciador de pacotes `npm` ou `yarn`
*   Aplicativo **Expo Go** instalado no seu celular ([Android](https://google.com) / [iOS](https://apple.com))

### 2. Clonar o repositório
```bash
git clone https://github.com
cd seu-projeto
```

### 3. Instalar as dependências
```bash
npm install
# ou se usar yarn:
yarn install
```

### 4. Iniciar o servidor do Expo
```bash
npx expo start
# ou se usar yarn:
yarn expo start
```

### 5. Visualizar no dispositivo
1. Abra o aplicativo **Expo Go** no seu smartphone.
2. Escaneie o **QR Code** exibido no terminal utilizando a câmera (iOS) ou a ferramenta de escaneamento do próprio app (Android).
3. Aguarde o processo de *bundling* terminar para interagir com a tela.

---

## 📄 Licença

Este projeto é de fins puramente didáticos para estudo de interfaces e componentes em React Native.
