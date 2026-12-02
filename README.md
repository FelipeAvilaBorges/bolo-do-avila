# 🍰 Bolo do Ávila — Bolos Caseiros por Encomenda

Site de catálogo e encomendas desenvolvido para a confeitaria **Bolo do Ávila** (Brasília – DF). O projeto permite que clientes naveguem pelos sabores, consultem fichas técnicas, montem pedidos personalizados por quilo e enviem tudo diretamente via WhatsApp[cite: 1, 2].

## ✨ Funcionalidades

### 🛒 Loja e Encomendas
* **Catálogo Interativo:** 8 sabores artesanais com filtragem por categoria (*Chocolate*, *Frutas*, *Especiais*, *Tradicionais*), barra de pesquisa por sabor/recheio e ordenação (padrão, menor/maior preço e ordem alfabética)[cite: 1, 2].
* **Favoritos:** Sistema para salvar os bolos preferidos no navegador (`localStorage`).
* **Ficha Técnica Completa:** Modal com ingredientes, conservação, alérgenos e tabela de rendimento/preço por peso (1 kg a 5 kg)[cite: 1, 2].
* **Visualização Dinâmica:** Carregamento automático de fotos (com fallback para API do Wikimedia Commons e ilustrações em SVG) e efeito de visualização 360° ao passar o mouse.
* **Carrinho e Checkout via WhatsApp:**
  * Cálculo automático por peso (kg), quantidade e opção de mensagem personalizada escrita no bolo (+ R$ 15,00).
  * Aplicação de cupons de desconto (`PRIMEIRO10` e `DOCE5`).
  * Cálculo de taxa de entrega por zona ou retirada no ateliê[cite: 2].
  * Validação de prazo mínimo de encomenda conforme o sabor escolhido[cite: 2].
  * Geração automática de mensagem formatada para envio direto pelo WhatsApp[cite: 1, 2].

### ♿ Acessibilidade e Experiência do Usuário
* **Modo Claro / Escuro:** Alternância de tema com detecção automática da preferência do sistema operacional e persistência local[cite: 1, 2].
* **Painel de Acessibilidade:**
  * Ajuste de tamanho da fonte (80% a 150%)[cite: 1, 2].
  * Modo de alto contraste[cite: 1, 3].
  * Redução de animações (pausa o carrossel e efeitos de movimento)[cite: 1, 2].
  * Sublinhado em todos os links e aumento de espaçamento de texto[cite: 1, 3].
* **Navegação por Teclado:** Link *"Pular para o conteúdo"*, indicadores de foco visíveis e controle do carrossel pelas setas do teclado[cite: 1, 2, 3].

### 🎠 Outros Recursos
* **Carrossel de Destaques:** Slider automático com controles manuais, indicadores de página e pausa automática ao passar o mouse ou focar[cite: 1, 2].
* **Formulário de Contato:** Validação personalizada em JavaScript com encaminhamento para o WhatsApp[cite: 1, 2].
* **Área de Login (Simulada):** Tela de autenticação front-end com opção de exibir senha e manter sessão conectada via `localStorage`[cite: 1, 2].

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica, uso de elementos nativos (`<dialog>`) e atributos ARIA para acessibilidade.
* **CSS3:** Variáveis CSS (Custom Properties) para temas, Flexbox, CSS Grid, animações `@keyframes` e design responsivo[cite: 3].
* **JavaScript (Vanilla ES6+):** Manipulação do DOM, `localStorage` para persistência de carrinho/preferências, consumo de API (`fetch`) e integração com links `wa.me`[cite: 2].

## 📁 Estrutura de Pastas

```text
bolo-do-avila/
├── index.html      # Estrutura principal da loja, modais e tela de login
├── style.css       # Estilos, temas claro/escuro, responsividade e acessibilidade
├── app.js          # Lógica do catálogo, carrinho, carrossel, validações e temas
├── fotos/          # (Opcional) Fotos locais dos bolos (ex: choc.jpg, ninho.jpg)
└── giro/           # (Opcional) Sequência de quadros para giro 360° real (ex: giro/choc/1.jpg...)
 
