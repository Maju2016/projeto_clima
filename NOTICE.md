# NOTICE / AVISOS DE ATRIBUIÇÃO

Este arquivo contém informações sobre bibliotecas, APIs e recursos de terceiros utilizados no **Projeto Clima**.

This file contains information about third-party libraries, APIs, and resources used in the **Projeto Clima**.

---

## 📋 Índice / Table of Contents

1. [APIs Externas / External APIs](#apis-externas--external-apis)
2. [Bibliotecas e Frameworks / Libraries and Frameworks](#bibliotecas-e-frameworks--libraries-and-frameworks)
3. [Fontes e Tipografia / Fonts and Typography](#fontes-e-tipografia--fonts-and-typography)
4. [Ícones e Recursos Visuais / Icons and Visual Resources](#ícones-e-recursos-visuais--icons-and-visual-resources)
5. [Ferramentas de Desenvolvimento / Development Tools](#ferramentas-de-desenvolvimento--development-tools)

---

## 🌐 APIs Externas / External APIs

### Open-Meteo API

**Descrição / Description**: API gratuita de dados meteorológicos em tempo real / Free real-time weather data API

**Website**: https://open-meteo.com/  
**Licença / License**: [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)

**Serviços Utilizados / Services Used**:
- Geocoding API: Conversão de nome de cidade para coordenadas
- Weather Forecast API: Dados de temperatura, condições climáticas e previsão

**Atribuição Requerida / Required Attribution**:
> Dados meteorológicos fornecidos por Open-Meteo.com sob licença CC BY 4.0  
> Weather data provided by Open-Meteo.com under CC BY 4.0 license

**Termos de Uso / Terms of Use**:
- ✅ Uso comercial permitido / Commercial use allowed
- ✅ Modificação permitida / Modification allowed
- ⚠️ Atribuição obrigatória / Attribution required
- ✅ Sem taxa de uso / No usage fees

**Documentação / Documentation**:
- [Open-Meteo Docs](https://open-meteo.com/en/docs)
- [Geocoding API Docs](https://open-meteo.com/en/docs/geocoding-api)
- [Forecast API Docs](https://open-meteo.com/en/docs)

---

## 📚 Bibliotecas e Frameworks / Libraries and Frameworks

### Weather Icons 2.0.10

**Autor / Author**: Erik Flowers  
**Website**: https://erikflowers.github.io/weather-icons/  
**Repositório / Repository**: https://github.com/erikflowers/weather-icons  
**Licença / License**: [SIL Open Font License 1.1 (OFL 1.1)](https://scripts.sil.org/OFL)

**Descrição / Description**:
Conjunto de ícones meteorológicos em formato de fonte para uso em aplicações web.  
Weather icon font set for use in web applications.

**Arquivos Utilizados / Files Used**:
```
assets/weather-icons/
├── css/weather-icons.min.css
└── font/
    ├── weathericons-regular-webfont.woff2
    ├── weathericons-regular-webfont.woff
    ├── weathericons-regular-webfont.ttf
    ├── weathericons-regular-webfont.svg
    └── weathericons-regular-webfont.eot
```

**Atribuição / Attribution**:
> Weather Icons por Erik Flowers  
> Weather Icons by Erik Flowers  
> Licenciado sob SIL OFL 1.1 / Licensed under SIL OFL 1.1

**Termos da Licença OFL 1.1 / OFL 1.1 License Terms**:
- ✅ Uso comercial permitido / Commercial use allowed
- ✅ Modificação permitida / Modification allowed
- ✅ Distribuição permitida / Distribution allowed
- ⚠️ Fontes devem incluir a licença / Fonts must include the license
- ❌ Não pode ser vendida separadamente / Cannot be sold separately

**Documentação / Documentation**:
- [Weather Icons Cheatsheet](https://erikflowers.github.io/weather-icons/)
- [GitHub Wiki](https://github.com/erikflowers/weather-icons/wiki)

---

### Jest (Dev Dependency)

**Website**: https://jestjs.io/  
**Repositório / Repository**: https://github.com/facebook/jest  
**Licença / License**: [MIT License](https://opensource.org/licenses/MIT)

**Descrição / Description**:
Framework de testes JavaScript com foco em simplicidade.  
JavaScript testing framework with a focus on simplicity.

**Uso / Usage**: Testes unitários apenas (não incluído em produção)  
Unit testing only (not included in production)

**Atribuição / Attribution**:
> Jest - Copyright (c) Meta Platforms, Inc. and affiliates.

---

## 🔤 Fontes e Tipografia / Fonts and Typography

### Google Fonts - Poppins

**Designer**: Indian Type Foundry, Jonny Pinhorn  
**Website**: https://fonts.google.com/specimen/Poppins  
**Licença / License**: [Open Font License (OFL)](https://scripts.sil.org/OFL)

**Descrição / Description**:
Família tipográfica geométrica sans-serif com 18 estilos.  
Geometric sans-serif typeface family with 18 styles.

**Pesos Utilizados / Weights Used**:
- Light (300)
- Regular (400)
- SemiBold (600)
- Bold (700)

**Carregamento / Loading**:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
```

**Atribuição / Attribution**:
> Poppins font family by Indian Type Foundry  
> Licensed under SIL Open Font License

**Termos / Terms**:
- ✅ Uso comercial permitido / Commercial use allowed
- ✅ Modificação permitida / Modification allowed
- ✅ Embedding em websites / Website embedding allowed
- ✅ Sem taxa / No fees

---

## 🎨 Ícones e Recursos Visuais / Icons and Visual Resources

### Ícones de Interface / UI Icons

**Descrição / Description**: Ícones SVG customizados criados para este projeto  
Custom SVG icons created for this project

**Autoria / Authorship**: Maria Julia  
**Licença / License**: MIT (mesma do projeto / same as project)

**Ícones Incluídos / Included Icons**:
- 🏠 Home/Voltar (SVG inline em `result.html`)

---

## 🛠️ Ferramentas de Desenvolvimento / Development Tools

### Node.js & npm

**Website**: https://nodejs.org/  
**Licença / License**: MIT License

**Uso / Usage**: Ambiente de execução para testes e gerenciamento de dependências  
Runtime environment for testing and dependency management

---

### http-server (Opcional / Optional)

**Repositório / Repository**: https://github.com/http-party/http-server  
**Licença / License**: MIT License

**Uso / Usage**: Servidor HTTP local para desenvolvimento  
Local HTTP server for development

---

## 📜 Resumo de Licenças / License Summary

| Componente / Component | Licença / License | Uso Comercial / Commercial Use | Atribuição / Attribution |
|------------------------|-------------------|-------------------------------|-------------------------|
| Open-Meteo API | CC BY 4.0 | ✅ Sim / Yes | ⚠️ Obrigatória / Required |
| Weather Icons | SIL OFL 1.1 | ✅ Sim / Yes | ⚠️ Recomendada / Recommended |
| Google Fonts (Poppins) | OFL | ✅ Sim / Yes | ⚠️ Recomendada / Recommended |
| Jest | MIT | ✅ Sim / Yes | ✅ Opcional / Optional |
| Projeto Clima | MIT | ✅ Sim / Yes | ⚠️ Obrigatória / Required |

---

## ⚖️ Obrigações Legais / Legal Obligations

### Para Uso Deste Projeto / For Using This Project

Ao usar este projeto, você concorda em:  
By using this project, you agree to:

1. **Manter avisos de copyright** em todos os arquivos de código-fonte  
   **Keep copyright notices** in all source code files

2. **Incluir este arquivo NOTICE.md** em distribuições  
   **Include this NOTICE.md file** in distributions

3. **Dar crédito apropriado** à API Open-Meteo conforme CC BY 4.0  
   **Provide appropriate credit** to Open-Meteo API per CC BY 4.0

4. **Não remover atribuições** de bibliotecas de terceiros  
   **Do not remove attributions** from third-party libraries

---

## 🔗 Links Úteis / Useful Links

### Licenças / Licenses
- [MIT License](https://opensource.org/licenses/MIT)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [SIL OFL 1.1](https://scripts.sil.org/OFL)

### Recursos Jurídicos / Legal Resources
- [Choose A License](https://choosealicense.com/)
- [TLDRLegal](https://tldrlegal.com/)
- [SPDX License List](https://spdx.org/licenses/)

---

## 📞 Contato / Contact

Para questões sobre licenciamento e atribuições:  
For licensing and attribution questions:

- 💼 GitHub: [@Maju2016](https://github.com/Maju2016)

---

## 🙏 Agradecimentos / Acknowledgments

Agradecimentos especiais a todos os criadores e mantenedores das bibliotecas e serviços utilizados neste projeto:

Special thanks to all creators and maintainers of the libraries and services used in this project:

- **Open-Meteo Team** - Por fornecer uma API gratuita e de alta qualidade / For providing a free, high-quality API
- **Erik Flowers** - Pelos lindos Weather Icons / For the beautiful Weather Icons
- **Indian Type Foundry** - Pela fonte Poppins / For the Poppins font
- **Comunidade Open Source** - Por tornar projetos como este possíveis / For making projects like this possible

---

## 📅 Histórico de Atribuições / Attribution History

**Versão 1.0.0** (12/11/2025)
- ✅ Adicionadas atribuições iniciais
- ✅ Documentadas todas as dependências
- ✅ Incluídos termos de licença

---

## ⚠️ Aviso Legal / Legal Disclaimer

### Português

Este arquivo NOTICE é fornecido como cortesia e não constitui aconselhamento jurídico. Para questões legais específicas, consulte um advogado qualificado. Os autores deste projeto não são responsáveis por violações de licença por terceiros.

### English

This NOTICE file is provided as a courtesy and does not constitute legal advice. For specific legal questions, consult a qualified attorney. The authors of this project are not responsible for license violations by third parties.

---

**Última Atualização / Last Updated**: 12 de novembro de 2025  
**Versão do Documento / Document Version**: 1.0.0