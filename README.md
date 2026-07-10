# Feliz Aniversário — Viltcha Yolene Mateus Correia

Website surpresa de aniversário, feito em HTML5, CSS3 e JavaScript puro (sem frameworks), pronto para hospedar no GitHub Pages.

## Estrutura

```
aniversario-viltcha/
├── index.html          → página de desbloqueio (senha)
├── surpresa.html        → página da carta, poema, fotos e efeitos
├── css/
│   └── style.css
├── js/
│   ├── login.js          → lógica do desbloqueio
│   └── app.js             → lógica da página da surpresa
├── img/                   → fotos do casal
└── audio/                 → música de fundo
```

## 1. Como trocar as fotos

1. Coloca as tuas fotos dentro da pasta `img/`, com os nomes `foto1.jpg`, `foto2.jpg`, `foto3.jpg`, etc.
2. Abre `surpresa.html` e localiza a secção `<div class="carousel-track" id="carousel-track">`.
3. Para cada foto extra, duplica um bloco como este e ajusta o nome do ficheiro e o texto do `alt`:

```html
<div class="carousel-slide">
  <img src="img/foto4.jpg" alt="Momento especial 4" loading="lazy" />
  <span class="carousel-caption">Momento 04</span>
</div>
```

Não precisas de tocar no JavaScript — o carrossel (setas, pontos, autoplay e swipe) adapta-se automaticamente ao número de fotos.

> Sugestão: usa fotos com proporção próxima de 4:5 (retrato) para o melhor enquadramento.

## 2. Como trocar a música

1. Substitui o ficheiro `audio/musica.mp3` pela tua música em formato `.mp3` (mantém exatamente esse nome, ou atualiza o `src` no `surpresa.html`).
2. O elemento de áudio está em `surpresa.html`:

```html
<audio id="bg-audio" src="audio/musica.mp3" loop preload="auto"></audio>
```

3. A maioria dos navegadores só permite reprodução automática após alguma interação do utilizador. Se a música não começar sozinha, o site tenta automaticamente assim que a Viltcha tocar em qualquer ponto da página.

## 3. Como alterar a senha

1. Abre `js/login.js`.
2. Localiza a linha:

```javascript
const SENHA_CORRETA = '696';
```

3. Substitui `'696'` pela nova senha desejada (mantém as aspas).

## 4. Como publicar no GitHub Pages

1. Cria um repositório novo no GitHub (por exemplo, `aniversario-viltcha`).
2. Faz upload de todos os ficheiros e pastas deste projeto para a raiz do repositório.
3. No repositório, vai a **Settings → Pages**.
4. Em **Branch**, seleciona `main` (ou `master`) e a pasta `/ (root)`.
5. Guarda. Após alguns minutos, o GitHub mostra o link público, algo como:

```
https://o-teu-utilizador.github.io/aniversario-viltcha/
```

6. Esse é o link que podes enviar à Viltcha. A primeira página (`index.html`) é o que ela vai ver ao abrir o link.

## Notas finais

- Todo o código está comentado para facilitar ajustes futuros.
- O site é totalmente responsivo (telemóvel, tablet e computador).
- Não depende de nenhuma biblioteca externa além das fontes do Google Fonts.
- Recomenda-se testar o link num telemóvel antes de o enviar, para confirmar que a música e as animações correm bem na ligação da Viltcha.

Feito com dedicação, para uma ocasião que merece o melhor. ❤️
