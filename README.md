# 🍰 Bolo do Ávila — Bolos Caseiros por Encomenda

> **"Transformando a escolha de um bolo artesanal em uma experiência doce, acessível e sem complicações — do primeiro clique até o envio no WhatsApp."**

### 📌 O que é?
O **Bolo do Ávila** é uma vitrine digital e plataforma de encomendas sob medida desenvolvida para uma confeitaria artesanal em Brasília – DF. Construído 100% com tecnologias nativas da web (**HTML5, CSS3 e JavaScript puro**), o site funciona de forma leve, rápida e responsiva diretamente no navegador, sem depender de frameworks ou servidores externos.

### 🎯 Para que serve?
Ele resolve o gargalo do atendimento manual em encomendas de confeitaria. Em vez de trocar dezenas de mensagens para explicar sabores, preços por quilo, rendimento e taxas de entrega, o cliente navega pelo catálogo, consulta a ficha técnica de cada bolo (ingredientes, alérgenos e conservação), personaliza o peso e a mensagem no topo, aplica cupons de desconto e envia o pedido já calculado e formatado direto para o WhatsApp da loja.

### 💎 O valor do projeto
* **Para o negócio:** Automatiza o orçamento, reduz erros de cálculo (peso × valor/kg + adicionais + frete por zona), valida prazos mínimos de preparo e entrega um resumo pronto para fechamento no WhatsApp.
* **Para o cliente:** Oferece transparência total (tabela de rendimento por fatias/pessoas e lista de alérgenos) e uma jornada de compra intuitiva, com filtros, favoritos e visualização dinâmica dos produtos.
* **Inclusão e Engenharia Front-End:** Vai além do visual ao priorizar **acessibilidade real** (painel com ajuste de fonte, alto contraste, redução de animações, navegação completa por teclado e tema claro/escuro automático) aliado a código limpo, semântico e persistência de dados local via `localStorage`.

---

## ✨ Funcionalidades

### 🛒 Loja e Encomendas
* **Catálogo Interativo:** 8 sabores artesanais com filtragem por categoria (*Chocolate*, *Frutas*, *Especiais*, *Tradicionais*), barra de pesquisa por sabor/recheio e ordenação (padrão, menor/maior preço e ordem alfabética).
* **Favoritos:** Sistema para salvar os bolos preferidos no navegador (`localStorage`).
* **Ficha Técnica Completa:** Modal com ingredientes, conservação, alérgenos e tabela de rendimento/preço por peso (1 kg a 5 kg).
* **Visualização Dinâmica:** Carregamento automático de fotos (com fallback para API do Wikimedia Commons e ilustrações em SVG) e efeito de visualização 360° ao passar o mouse.
* **Carrinho e Checkout via WhatsApp:**
  * Cálculo automático por peso (kg), quantidade e opção de mensagem personalizada escrita no bolo (+ R$ 15,00).
  * Aplicação de cupons de desconto (`PRIMEIRO10` e `DOCE5`).
  * Cálculo de taxa de entrega por zona ou retirada no ateliê.
  * Validação de prazo mínimo de encomenda conforme o sabor escolhido.
  * Geração automática de mensagem formatada para envio direto pelo WhatsApp.

### ♿ Acessibilidade e Experiência do Usuário
* **Modo Claro / Escuro:** Alternância de tema com detecção automática da preferência do sistema operacional e persistência local.
* **Painel de Acessibilidade:**
  * Ajuste de tamanho da fonte (80% a 150%).
  * Modo de alto contraste.
  * Redução de animações (pausa o carrossel e efeitos de movimento).
  * Sublinhado em todos os links e aumento de espaçamento de texto.
* **Navegação por Teclado:** Link *"Pular para o conteúdo"*, indicadores de foco visíveis e controle do carrossel pelas setas do teclado.

### 🎠 Outros Recursos
* **Carrossel de Destaques:** Slider automático com controles manuais, indicadores de página e pausa automática ao passar o mouse ou focar.
* **Formulário de Contato:** Validação personalizada em JavaScript com encaminhamento para o WhatsApp.
* **Área de Login (Simulada):** Tela de autenticação front-end com opção de exibir senha e manter sessão conectada via `localStorage`.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica, uso de elementos nativos (`<dialog>`) e atributos ARIA para acessibilidade.
* **CSS3:** Variáveis CSS (Custom Properties) para temas, Flexbox, CSS Grid, animações `@keyframes` e design responsivo.
* **JavaScript (Vanilla ES6+):** Manipulação do DOM, `localStorage` para persistência de carrinho/preferências, consumo de API (`fetch`) e integração com links `wa.me`.

---

## 📁 Estrutura de Pastas

```text
bolo-do-avila/
├── index.html      # Estrutura principal da loja, modais e tela de login
├── style.css       # Estilos, temas claro/escuro, responsividade e acessibilidade
├── app.js          # Lógica do catálogo, carrinho, carrossel, validações e temas
├── fotos/          # (Opcional) Fotos locais dos bolos (ex: choc.jpg, ninho.jpg)
└── giro/           # (Opcional) Sequência de quadros para giro 360° real (ex: giro/choc/1.jpg...)
```

---

## 🚀 Como Executar o Projeto

Como o projeto foi construído puramente com tecnologias front-end sem dependências externas:

1. Clone este repositório:
   ```bash
   git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
   ```
2. Abra o arquivo `index.html` diretamente no seu navegador ou utilize uma extensão como o **Live Server** no VS Code.

---

## ⚙️ Personalização

No início do arquivo `app.js`, você pode configurar facilmente:
* **Número do WhatsApp:** Altere a constante `WHATSAPP` para o número de destino (com DDI e DDD).
* **Catálogo e Preços:** Edite o array `BOLOS` e o objeto `EXTRA`.
* **Cupons e Taxas:** Ajuste os objetos `CUPONS` e `TAXAS`.

---

Desenvolvido como projeto acadêmico/portfólio — **Bolo do Ávila** © 2026.
