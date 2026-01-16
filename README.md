# Aplicativo React Native – Navegação Avançada

Este projeto consiste em um aplicativo simples desenvolvido em React Native, com foco na utilização de navegação avançada e aplicação de boas práticas de UX.

## Navegação do aplicativo

O aplicativo utiliza navegação aninhada com React Navigation:

* Bottom Tabs com as telas Home e Profile
* Stack Navigation dentro da aba Home, contendo as telas Home e Detalhes


## Tratamento de carregamento

O estado de carregamento é tratado com o componente ActivityIndicator, exibindo feedback visual enquanto os dados são carregados.

## Tratamento de empty

O aplicativo controla o estado dos dados para evitar exibição de informações vazias, garantindo que o conteúdo só seja mostrado quando disponível.

## Tratamento de erro

Quando ocorre erro na busca dos dados, o aplicativo:

* Exibe mensagem de erro
* Oferece a opção de tentar novamente

## Tecnologias utilizadas

* React Native
* React Navigation
* JavaScript

