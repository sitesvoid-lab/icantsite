# ICANT — Loja funcional para Netlify

Projeto de e-commerce responsivo inspirado na composição visual aprovada, com identidade própria da ICANT.

## Publicar
1. Extraia o ZIP e envie todos os arquivos para a raiz de um repositório GitHub privado.
2. No Netlify, importe o repositório.
3. O `netlify.toml` configura automaticamente build, pasta `dist` e Functions.
4. Execute o deploy.

## Primeiro acesso ao painel
Abra `https://SEU-SITE.netlify.app/admin`.

- Modo: **Primeira ativação**
- Código: `x8x7x7x5x`
- E-mail: `briangabrielfsoares@gmail.com`
- Crie uma senha com no mínimo 8 caracteres.

Após ativar, use o modo **Entrar**. A senha é armazenada somente como hash no Netlify Blobs.

## Recursos
- Produtos: criar, editar e excluir.
- Nome, marca, preço, preço antigo, selo, estoque, descrição, tamanhos e duas imagens.
- Identidade: nome, logo em texto ou imagem, cores, frase e redes.
- Home: banner, textos, imagem, benefícios e atendimento.
- Carrinho e finalização pelo WhatsApp.
- Layout responsivo com barra inferior no celular.
- Persistência real com Netlify Blobs e backend por Netlify Functions.

## Desenvolvimento local
```bash
npm install
npm run dev
```

Para testar o backend local, use `npm run dev`, que inicia o Netlify Dev.

## Segurança
O modo ZeroEnv evita configuração manual, mas o código de ativação está no backend do repositório. Mantenha o GitHub privado. Depois da primeira ativação, o código não substitui a senha e não recria o administrador.
