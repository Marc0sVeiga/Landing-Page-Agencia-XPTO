# Landing Page — Agência XPTO

Este projeto é um **portfolio/landing page** para a fictícia **Agência XPTO**, com foco em um layout moderno, responsivo e organizado conforme melhores práticas de CSS (BEM, modularização e reset).

## 🧩 O que está incluso

- **HTML semântico** estruturado para seções principais (hero, quem somos, contato)
- **CSS modularizado**:
  - `reset.css` — reset de estilos básico
  - `variaveis.css` — variáveis CSS (cores, espaçamentos, transições)
  - `estilos.css` — principais estilos do layout e componentes
  - `responsivo.css` — media queries (responsividade)
- **JavaScript simples** para controle de slideshow no hero (arquivo `src/js/painel.js`)
- Uso de **FontAwesome** para ícones de redes sociais

## 📁 Estrutura do projeto

```
├── index.html
├── README.md
├── src/
│   ├── css/
│   │   ├── reset.css
│   │   ├── variaveis.css
│   │   ├── estilos.css
│   │   └── responsivo.css
│   ├── imagens/
│   └── js/
│       └── painel.js
└── …
```

## 🚀 Executando localmente

Basta abrir o `index.html` em um navegador moderno. Nenhum servidor ou build é necessário.

### Alternativa (servidor local)

Se quiser rodar com um servidor local (recomendado para evitar problemas de CORS com fontes):

```bash
# Python 3
python -m http.server 3000
```

Acesse: `http://localhost:3000`

## 🛠️ Como adaptar para seu portfolio

- Substitua textos e imagens nos arquivos:
  - `index.html` (conteúdo das seções)
  - `src/imagens/` (assets do projeto)
- Ajuste cores e tipografia em `src/css/variaveis.css`
- Se quiser criar novos componentes, siga a nomenclatura **BEM** (ex: `meu-componente__elemento--modificador`)

## ✨ Notas sobre o BEM usado aqui

O projeto segue a convenção BEM para deixar classes previsíveis:

- Bloco: `.cabecalho`, `.hero`, `.quem-somos`, `.rodape`
- Elemento: `.hero__slide`, `.quem-somos__titulo`, `.rodape__rede`
- Modificador: `.hero__slide--1`, `.hero__seta--voltar`

## 📌 Licença

Use livremente como base para seu portfólio pessoal.
