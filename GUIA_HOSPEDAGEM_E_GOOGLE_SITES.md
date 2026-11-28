# 🚀 Guia de Publicação Gratuita & Integração com Google Sites
### Casa Sposi Alfaiataria e Aluguel de Roupas

Este guia contém as instruções passo a passo para colocar o novo site da **Casa Sposi** no ar de maneira **100% gratuita** e como integrá-lo com o **Google Sites**.

---

## 🌟 Opção 1: Netlify (A mais rápida - 30 segundos, Grátis)

O **Netlify** permite publicar a pasta inteira do site apenas arrastando e soltando os arquivos na tela.

### Passo a passo:
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop) (faça login ou crie uma conta gratuita com e-mail ou Google).
2. Arraste a pasta inteira `Site do Julio Frias Alfaiataria Sposi` para a área indicada na tela.
3. **Pronto!** Em poucos segundos, o Netlify gerará um link público grátis e seguro com HTTPS (exemplo: `https://casa-sposi-alfaiataria.netlify.app`).
4. *(Opcional)* Nas configurações do site no Netlify, você pode trocar o subdomínio gratuito para o nome que desejar ou conectar um domínio próprio (ex: `casasposialfaiataria.com.br`).

---

## 🐙 Opção 2: GitHub Pages (100% Gratuito para sempre)

Se você já possui uma conta no GitHub:

### Passo a passo:
1. Crie um novo repositório público chamado `casa-sposi-site`.
2. Envie os arquivos do site (`index.html`, `styles.css`, `script.js`, pasta `Fotos de roupas` e pasta `Logotipo`).
3. Vá em **Settings > Pages**.
4. Em **Build and deployment**, selecione a branch `main` e a pasta `/ (root)`.
5. Clique em **Save**. Em 1 a 2 minutos, seu site estará no ar em `https://seusuario.github.io/casa-sposi-site/`.

---

## 🌐 Opção 3: Como Usar com o Google Sites

O Google Sites é ótimo para páginas simples, mas tem limitações de design de alto padrão (como o efeito luxuoso em azul-marinho e dourado com animações da Casa Sposi). 

Existem **duas formas** de usar este site no Google Sites:

### Método A: Incorporação por Código (Embed HTML) - Recomendado
1. Abra seu projeto no [Google Sites](https://sites.google.com).
2. No menu lateral direito, clique em **Incorporar** (`Embed`) > **Incorporar código** (`Embed Code`).
3. Copie o conteúdo do arquivo `index.html`.
4. Cole no campo de código e ajuste a janela para ocupar toda a largura da tela.

### Método B: Botão de Redirecionamento (Link Direto)
1. Publique o site completo na **Opção 1 (Netlify)** ou **Opção 2 (GitHub Pages)** para obter um link grátis.
2. No Google Sites, adicione um botão elegante apontando para o link gerado (ex: *"Acessar Vitrine & Atendimento Casa Sposi"*).

---

## 📱 Teste de Links e WhatsApp Integrado

Todos os botões do site já foram pré-configurados com o número informado: **(11) 99844-2706** (`https://wa.me/5511998442706`).

* **Botão do Banner Hero**: Envia a mensagem *"Olá! Gostaria de agendar um atendimento na Casa Sposi."*
* **Botões da Vitrine**: Cada traje envia o nome exato da foto clicada (ex: *"Olá! Gostaria de consultar a disponibilidade do Costume Slim Azul Imperial (Foto 1)."*).
* **Botão Flutuante (Canto Inferior)**: Permanece fixo durante toda a navegação com efeito de pulso para maximizar agendamentos.

---

## 📸 Carrossel de Ternos & Estrutura de Pastas

O site foi estruturado especificamente para a organização das pastas criada:

### 📁 Estrutura de Pastas do Projeto:
1. **`Fotos de roupas - carrossel`**:
   - Pasta destinada exclusivamente ao **Carrossel de Ternos**.
   - Coloque as imagens (ex: `foto1.jpg`, `foto2.jpg`) e os documentos com as descrições (ex: `doc1.docx`, `doc2.docx`).
   - Para adicionar um novo terno ao carrossel no `index.html`, basta copiar o bloco `<div class="suits-carousel-slide">`, ajustando o nome da imagem `Fotos de roupas - carrossel/fotoX.jpg` e a descrição correspondente do `docX`.
2. **`Formatura Becas`**:
   - Pasta destinada aos trajes e conjuntos de colação de grau (`18_img_masc.jpeg`, `19_img_masc.jpeg`).
3. **`Perfil de avaliações`**:
   - Fotos dos clientes para os depoimentos reais do Google (`1_img_perfil.png`, `2_img_perfil.png`, `3_img_perfil.png`).
4. **`Logotipo`**:
   - Logotipo oficial sem fundo (`Logo_backgd_rem.png`).

---

## 📍 Endereço & Mapa

O mapa interativo no rodapé aponta diretamente para o endereço:
`Av. Roberto Simonsen, 78 – Jd. Santa Rosália, Sorocaba - SP (CEP: 18090-000)` com o botão **Como Chegar** configurado para abrir diretamente no aplicativo de GPS do celular do cliente.
