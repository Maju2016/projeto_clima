# Projeto Clima

---

## 1. Descrição

O **Projeto Clima** é um aplicativo simples de previsão do tempo construído com HTML, CSS e JavaScript puro. A aplicação permite buscar uma cidade, validar sua existência por meio da API de geocodificação do Open‑Meteo e, quando encontrada, exibir a temperatura atual, descrição do clima, um ícone representativo e a data/hora da medição.

Objetivos do projeto:
- Demonstrar consumo de APIs REST (Open‑Meteo).
- Separar a lógica de API (módulo testável) da lógica de UI.
- Manter código testável com Jest.
- Oferecer UX simples: busca → validação → resultado.

---

## 2. Funcionalidades principais

- Validação do nome da cidade via Geocoding (Open‑Meteo).
- Consulta ao endpoint Open‑Meteo (`current_weather=true`) para obter temperatura, weathercode e horário.
- Exibição de:
  - Nome da cidade (e país quando disponível);
  - Temperatura em °C;
  - Descrição do clima em PT‑BR;
  - Ícone meteorológico (Weather Icons);
  - Data e hora formatadas (hora local).
- Uso de `sessionStorage` para transferência segura e temporária entre `index.html` e `result.html`.
- Tratamento de erros: cidade inválida, falha de API e erro de rede.
- Troca de tema (fundo) conforme horário local (dia/noite).
- Testes unitários com Jest para as funções que fazem fetch (mock de `fetch`).

---

## 3. Estrutura do projeto

Exemplo da árvore de arquivos (principais itens):

- index.html
- result.html
- assets/
  - css/
    - style.css
  - js/
    - api.js
  - weather-icons/ (opcional, recomendado)
    - css/weather-icons.min.css
    - font/*.woff2, .woff, .ttf, .svg, .eot
- src/
  - weather-api.js            (módulo testável: getCoordinates, getCurrentWeather)
- tests/
  - api.test.js               (testes Jest)
- package.json
- README.md

Observação: `src/weather-api.js` contém as funções testáveis (isoladas de DOM). `assets/js/api.js` contém a lógica de UI e integra com `src/weather-api.js` indiretamente.

---

## 4. Tecnologias utilizadas

- HTML, CSS, JavaScript (Vanilla)
- API externa: Open‑Meteo (geocoding + forecast)
- Ícones: Weather Icons (local ou CDN)
- Testes: Jest (Node.js)
- Servidor de desenvolvimento: http-server, python -m http.server (recomendado para servir fontes)

---

## 5. Requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- Node.js (para executar testes com Jest)
- (Opcional) Python (para servidor simples)
- Conexão com Internet para chamadas reais à API Open‑Meteo (os testes usam mocks)

---

## 6. Instalação e execução local

1. Clone ou abra a pasta do projeto localmente.
2. (Opcional) Instale dependências de dev para testes:
   ```bash
   npm install --save-dev jest
   ```
3. Servir os arquivos localmente (recomendado para evitar problemas de fontes via `file://`):
   - Com Node.js:
     ```bash
     npx http-server -c-1
     ```
   - Ou com Python:
     ```bash
     python -m http.server 8000
     ```
4. Abra no navegador:
   ```
   http://localhost:8080
   ```
   (ou a porta indicada pelo servidor)

> Observação: abrir `index.html` por duplo clique (protocolo `file://`) pode impedir o carregamento de fontes (Weather Icons). Use um servidor local.

---

## 7. Como usar

1. Abra `index.html`.
2. Digite o nome da cidade no campo de busca e clique em "Buscar".
3. Se a cidade não existir, a aplicação exibirá uma mensagem de erro na mesma tela.
4. Se encontrada, a aplicação salva a localização no `sessionStorage` e redireciona para `result.html`, exibindo:
   - Temperatura (°C);
   - Nome da cidade, país;
   - Descrição do clima em PT‑BR;
   - Ícone meteorológico;
   - Data e hora da medição (formato local).
5. Use o botão "Voltar" na tela de resultado para retornar à busca (limpa `sessionStorage`).

---

## 8. Execução de testes (Jest)

1. Instale o Jest (se ainda não):
   ```bash
   npm install --save-dev jest
   ```
2. Adicione script ao `package.json`:
   ```json
   "scripts": {
     "test": "jest"
   }
   ```
3. Execute os testes:
   ```bash
   npm test
   ```

Arquivos relevantes:
- `src/weather-api.js` — funções testadas (getCoordinates e getCurrentWeather)
- `tests/api.test.js` — testes Jest com mock de `fetch`

Os testes cobrem cenários como cidade válida, cidade inexistente, entrada vazia, falhas da API, erro de rede e mudança no formato de resposta.

---

## 9. Weather Icons (instalação local recomendada)

Para evitar dependência de CDN e problemas de CORS, recomenda-se copiar os arquivos da biblioteca Weather Icons para o projeto:

Estrutura sugerida:
```
assets/weather-icons/
  css/weather-icons.min.css
  font/weathericons-regular-webfont.woff2
  font/weathericons-regular-webfont.woff
  font/weathericons-regular-webfont.ttf
  font/weathericons-regular-webfont.svg
  font/weathericons-regular-webfont.eot
```

- O arquivo `assets/js/api.js` tenta carregar `assets/weather-icons/css/weather-icons.min.css` localmente e usa fallback para CDN se necessário.
- Para testar localmente, sirva o projeto via servidor HTTP.

---

## 10. Boas práticas e recomendações

- Separe responsabilidades: mantenha lógica de API em `src/` e lógica de UI em `assets/js/`.
- Use `AbortController` e timeout para chamadas `fetch` (evita requisições pendentes).
- Normalize erros (HTTP vs network vs timeout) e exiba mensagens amigáveis ao usuário enquanto loga detalhes no console.
- Centralize mapeamentos (weathercode → descrição/ícone) em um arquivo para facilitar manutenção e testes.
- Não armazene segredos no cliente; `sessionStorage` é apenas para dados temporários por aba.

---

## 11. Contribuição

Contribuições são bem-vindas! Fluxo sugerido:

1. Fork o repositório.
2. Crie uma branch:
   ```bash
   git checkout -b feature/nome-da-feature
   ```
3. Faça commits claros.
4. Rode os testes (`npm test`) antes de abrir o PR.
5. Abra um Pull Request explicando as alterações.

Sugestão de branch para documentação/refatoração: `04_doc_review`.

---

## 12. Contato

Desenvolvido por [**Maria Julia**](https://github.com/Maju2016)
Para dúvidas, sugestões ou colaborações: abra uma issue no repositório ou entre em contato pelo GitHub.

