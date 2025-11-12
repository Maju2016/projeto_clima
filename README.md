# 🌤️ Projeto Clima

> Aplicação web para consulta de previsão do tempo em tempo real

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Demonstração](#demonstração)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Execução](#instalação-e-execução)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Usar](#como-usar)
- [Testes](#testes)
- [Segurança e Privacidade](#segurança-e-privacidade)
- [Licenciamento](#licenciamento)
- [Contribuindo](#contribuindo)
- [Contato](#contato)

---

## 🎯 Sobre o Projeto

O **Projeto Clima** é uma aplicação web moderna e responsiva que permite aos usuários consultar informações meteorológicas em tempo real de qualquer cidade do mundo. Desenvolvido com HTML5, CSS3 e JavaScript vanilla, o projeto demonstra boas práticas de desenvolvimento front-end, consumo de APIs REST e arquitetura testável.

### Objetivos

- 🌍 Fornecer informações climáticas precisas e atualizadas
- 🧪 Demonstrar código testável e manutenível com Jest
- 🎨 Oferecer interface moderna e intuitiva
- 🔒 Implementar práticas de segurança e privacidade
- ♿ Garantir acessibilidade e responsividade

---

## ✨ Funcionalidades

### Principais Recursos

- ✅ **Busca de Cidades**: Validação em tempo real via API de geocodificação
- 🌡️ **Temperatura Atual**: Exibição da temperatura com mínima do dia
- 📅 **Previsão 5 Dias**: Visualização dos próximos 5 dias com máx/mín
- 🎨 **Tema Dinâmico**: Troca automática de cores entre dia/noite
- 🌐 **Internacionalização**: Interface e dados em Português (PT-BR)
- ⚡ **Performance**: Carregamento rápido e otimizado
- 🔐 **Privacidade**: Dados temporários em sessionStorage (não persistidos)

### Informações Exibidas

- 📍 Nome da cidade, estado e país
- 🌡️ Temperatura atual em °C
- 🌡️ Temperatura mínima do dia atual
- ☁️ Condição climática (ex: Nublado, Chuva, Céu limpo)
- 🎨 Ícone meteorológico representativo
- 📅 Data e hora da medição (fuso local)
- 📊 Previsão estendida de 5 dias

---

## 🖼️ Demonstração

### Tela de Busca
```
┌─────────────────────────────────┐
│     Previsão do Tempo           │
│                                 │
│  ┌─────────────────┐ ┌──────┐   │
│  │ Digite a cidade │ │Buscar│   │
│  └─────────────────┘ └──────┘   │
│                                 │
│ 🔒 Privacidade garantida        │
│ 📡 API Open-Meteo (CC BY 4.0)   │
└─────────────────────────────────┘
```

### Tela de Resultado
```
┌─────────────────────────────────┐
│     Previsão do Tempo           │
│                                 │
│      ☁️  22° / 18°              │
│                                 │
│     São Paulo, Brasil           │
│         Nublado                 │
│  domingo, 2 de novembro 2025    │
│                                 │
│      Próximos Dias              │
│  ┌───────────────────────────┐  │
│  │ Segunda │ ⛈️  │ 23° / 19° │  │
│  │ Terça   │ 🌫️  │ 28° / 18° │  │
│  │ Quarta  │ 🌧️  │ 29° / 17° │  │
│  │ Quinta  │ 🌧️  │ 21° / 15° │  │
│  └───────────────────────────┘  │
│          🏠 Voltar              │
└─────────────────────────────────┘
```

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilização moderna com gradientes e sombras
- **JavaScript ES6+**: Lógica de aplicação e consumo de API

### APIs Externas
- **Open-Meteo API**: Dados meteorológicos gratuitos
  - Geocoding API: Validação e coordenadas de cidades
  - Forecast API: Dados de temperatura e condições climáticas

### Bibliotecas
- **Weather Icons 2.0.10**: Ícones meteorológicos (Licença SIL OFL 1.1)
- **Google Fonts - Poppins**: Tipografia moderna

### Testes
- **Jest**: Framework de testes unitários
- **Node.js**: Ambiente de execução para testes

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Navegador moderno** (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+)
- **Node.js 14+** (apenas para executar testes)
- **npm ou yarn** (gerenciador de pacotes)
- **Conexão com Internet** (para chamadas à API Open-Meteo)

### Opcional
- **Python 3.x** ou **http-server** (para servidor local)

---

## 🚀 Instalação e Execução

### 1. Clone o Repositório

```bash
git clone https://github.com/Maju2016/projeto-clima.git
cd projeto-clima
```

### 2. Instale as Dependências (para testes)

```bash
npm install
```

### 3. Execute o Servidor Local

#### Opção A: Com Node.js (http-server)
```bash
npx http-server -c-1 -p 8080
```

#### Opção B: Com Python
```bash
python -m http.server 8080
```

#### Opção C: Com PHP
```bash
php -S localhost:8080
```

### 4. Acesse no Navegador

Abra seu navegador e acesse:
```
http://localhost:8080
```

> ⚠️ **Importante**: Não abra o arquivo `index.html` diretamente via duplo clique (protocolo `file://`). Isso pode causar problemas com CORS e carregamento de fontes. Use sempre um servidor HTTP local.

---

## 📁 Estrutura do Projeto

```
projeto-clima/
├── index.html              # Página de busca
├── result.html             # Página de resultados
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos globais
│   ├── js/
│   │   └── api.js          # Lógica de UI e integração
│   └── weather-icons/      # Biblioteca de ícones (local)
│       ├── css/
│       │   └── weather-icons.min.css
│       └── font/
│           ├── *.woff2
│           ├── *.woff
│           ├── *.ttf
│           └── *.svg
├── src/
│   └── weather-api.js      # Módulo testável (funções puras)
├── tests/
│   └── api.test.js         # Testes unitários com Jest
├── package.json            # Configuração do projeto
├── LICENSE                 # Licença MIT
├── NOTICE.md               # Atribuições de terceiros
└── README.md               # Este arquivo
```

---

## 📖 Como Usar

### Passo a Passo

1. **Acesse a aplicação** no navegador
2. **Digite o nome da cidade** no campo de busca (ex: "São Paulo", "Lisboa", "Tokyo")
3. **Clique em "Buscar"** ou pressione Enter
4. **Aguarde a validação**: A aplicação verifica se a cidade existe
5. **Visualize os resultados**:
   - Temperatura atual e mínima do dia
   - Condição climática com ícone
   - Data e hora da medição
   - Previsão para os próximos 5 dias
6. **Retorne à busca** clicando no botão 🏠 (Voltar)

### Tratamento de Erros

A aplicação exibe mensagens amigáveis em casos de:
- ❌ Cidade não encontrada
- 🌐 Erro de conexão com a API
- ⚠️ Falha temporária do serviço
- 📝 Campo de busca vazio

---

## 🧪 Testes

### Executar Todos os Testes

```bash
npm test
```

### Executar Testes em Modo Watch

```bash
npm test -- --watch
```

### Cobertura de Código

```bash
npm test -- --coverage
```

### Testes Implementados

O projeto inclui testes unitários para:

- ✅ Validação de entrada (cidade vazia, caracteres especiais)
- ✅ Busca de coordenadas via Geocoding API
- ✅ Consulta de dados meteorológicos
- ✅ Tratamento de erros HTTP (404, 500, 429)
- ✅ Tratamento de erros de rede (timeout, offline)
- ✅ Mudança de formato de resposta da API

**Arquivo de testes**: `tests/api.test.js`  
**Módulo testado**: `src/weather-api.js`

---

## 🔒 Segurança e Privacidade

### Medidas Implementadas

#### Privacidade de Dados
- 🔐 **Sem armazenamento persistente**: Dados são salvos apenas em `sessionStorage` (por sessão)
- 🗑️ **Limpeza automática**: Dados são removidos ao fechar a aba ou voltar à busca
- 🚫 **Sem cookies**: A aplicação não utiliza cookies
- 🌐 **Sem rastreamento**: Não há analytics ou rastreadores de terceiros

#### Segurança de API
- ✅ **API pública**: Open-Meteo não requer chaves de API
- 🔒 **HTTPS obrigatório**: Todas as chamadas usam protocolo seguro
- ⏱️ **Timeout configurado**: Evita requisições pendentes
- 🚦 **Validação de entrada**: Previne injeção de código

#### Conformidade
- 📋 **LGPD**: Não coleta dados pessoais identificáveis
- 🇪🇺 **GDPR**: Não armazena ou processa dados de usuários
- 📄 **Transparência**: Avisos de privacidade visíveis na interface

### Avisos ao Usuário

A aplicação exibe avisos claros:
- 🔒 "Esta aplicação não coleta, armazena ou compartilha dados pessoais"
- 📡 "Dados meteorológicos fornecidos por Open-Meteo.com sob licença CC BY 4.0"

Para mais detalhes, consulte o [Relatório de Segurança](docs/SECURITY_AUDIT.md) (se disponível).

---

## 📜 Licenciamento

### Licença do Projeto

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

### Dependências e Atribuições

#### APIs Utilizadas
- **Open-Meteo API**: Licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
  - Geocoding API
  - Weather Forecast API

#### Bibliotecas de Terceiros
- **Weather Icons 2.0.10**: Licença [SIL OFL 1.1](https://scripts.sil.org/OFL)
  - Autor: Erik Flowers
  - Website: https://erikflowers.github.io/weather-icons/

#### Fontes
- **Poppins**: Google Fonts (Licença Open Font License)

Para atribuições completas, consulte [NOTICE.md](NOTICE.md).

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas! 🎉

### Como Contribuir

1. **Fork** o repositório
2. **Crie uma branch** para sua feature:
   ```bash
   git checkout -b feature/minha-feature
   ```
3. **Commit suas mudanças**:
   ```bash
   git commit -m 'Adiciona nova feature'
   ```
4. **Push para a branch**:
   ```bash
   git push origin feature/minha-feature
   ```
5. **Abra um Pull Request**

### Diretrizes

- ✅ Siga o estilo de código existente
- ✅ Adicione testes para novas funcionalidades
- ✅ Atualize a documentação conforme necessário
- ✅ Certifique-se de que todos os testes passam (`npm test`)
- ✅ Escreva mensagens de commit claras e descritivas

### Código de Conduta

Este projeto adota o [Contributor Covenant](https://www.contributor-covenant.org/). Ao participar, você concorda em seguir seus termos.

---

## 📞 Contato

**Desenvolvido por**: [Maria Julia](https://github.com/Maju2016)

### Canais de Comunicação

- 💼 **GitHub**: [@Maju2016](https://github.com/Maju2016)

---

## 📚 Recursos Adicionais

- [Documentação Open-Meteo](https://open-meteo.com/en/docs)
- [Weather Icons - Documentação](https://erikflowers.github.io/weather-icons/)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Jest - Documentação](https://jestjs.io/docs/getting-started)

---


**⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório! ⭐**

Feito com ❤️ por [Maria Julia](https://github.com/Maju2016)
