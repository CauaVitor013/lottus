# Lottus Marketing: Site Institucional e Demonstração Lottus IA

Site institucional e demonstrativo da **Lottus Marketing** para a **Lottus IA** (secretária virtual no WhatsApp para clínicas odontológicas), desenvolvido em **HTML5**, **CSS3** e **JavaScript puro (Vanilla JS)**, com temas claro e escuro, sem cookies de rastreamento.

## Estrutura do projeto

```text
.
├── index.html
├── politica-de-privacidade.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── logo.png             # Logo oficial da Lottus (cabecalho, rodape, favicon e chat)
│   ├── socio-tecnologia.jpg # Foto do Caua (Fundador, tecnologia e implantacao)
│   └── socio-comercial.jpg  # Foto do Gustavo (Fundador, comercial e criacao)
└── README.md
```

## Como executar localmente

- Abra `index.html` diretamente no navegador, ou
- Execute um servidor local na pasta do projeto:

```bash
python -m http.server 8080
```

## Configuração rápida

1. **WhatsApp:** definido no campo único `WHATSAPP_NUMBER` no topo de `js/script.js` (`'5513982336521'`), aplicado automaticamente em todos os links e exibido como `+55 13 98233-6521` no rodapé e na página de Política de Privacidade.
2. **Personalização por URL:** abrir `index.html?clinica=Odonto%20Centro` exibe `"Odonto Centro"` no celular e acrescenta `"Sou da Odonto Centro."` na mensagem do WhatsApp.
3. **Tema claro/escuro:** segue automaticamente a preferência do sistema (`prefers-color-scheme`) e salva a escolha manual no `localStorage`.
