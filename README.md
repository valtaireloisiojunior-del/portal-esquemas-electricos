# Portal de Esquemas Elétricos Automotivos

Biblioteca colaborativa de esquemas elétricos automotivos em PDF, hospedada gratuitamente no **GitHub Pages**. Usuários contribuem via GitHub Issues e a publicação é automática.

## Estrutura

```
portal-esquemas-electricos/
├── index.html              # Portal (grid, busca, filtros, modal de contribuição)
├── css/
│   └── style.css           # Estilos
├── js/
│   └── app.js              # Lógica (carregar, filtrar, contribuir)
├── data/
│   └── data.json           # Lista de esquemas (gerada/atualizada)
├── esquemas/              # PDFs (opcional — se usar publicação automática)
├── scripts/
│   └── gerar_dados.py      # Gera data.json a partir de esquemas/
└── .github/
    ├── workflows/
    │   └── atualizar-dados.yml   # Action: regenera data.json no push
    └── ISSUE_TEMPLATE/
        └── contribuicao.yml      # Template de contribuição
```

## Configuração (obrigatório)

1. No `js/app.js`, troque:
   ```js
   const REPO = "valtaireloisiojunior-del/portal-esquemas-electricos";
   ```
   pelo seu repositório real.

2. No `scripts/gerar_dados.py`, troque:
   ```python
   REPO_RAW = "valtaireloisiojunior-del/portal-esquemas-electricos"
   ```

3. No `data/data.json`, substitua os links de exemplo `SEU_USUARIO/...` pelos seus.

## Deploy no GitHub Pages

1. Crie o repositório no GitHub e suba esses arquivos.
2. Vá em **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/ (root)`.
4. Aguarde o deploy. O portal estará em `https://valtaireloisiojunior-del.github.io/portal-esquemas-electricos/`.

## Como usuários contribuem

**Modo A — Via formulário (Issue)**
- Clicam em "Contribuir" no portal.
- Fazem upload do PDF em um issue do GitHub, copiam o link.
- Preenchem marca/modelo/ano/sistema/link.
- Um issue é aberto automaticamente. Um mantenedor valida e adiciona ao `data.json`.

**Modo B — Publicação automática (recomendado)**
- Basta soltar o PDF na pasta `esquemas/` com o nome no padrão:
  ```
  marca-modelo-ano-sistema.pdf
  Ex: fiat-palio-2012-injecao-eletronica.pdf
  ```
- A GitHub Action `atualizar-dados.yml` regenera o `data.json` sozinha.
- O esquema aparece no portal em minutos, sem aprovação.

## Moderação

Como escolhemos **publicação automática**, a qualidade é mantida por **denúncia**:
- Cada card tem um botão de denúncia que abre um issue pré-preenchido.
- O mantenedor revisa e remove o arquivo/entrada se necessário.

Para ativar aprovação manual, desligue a Action e processe os issues à mão.

## Personalização

- **Cores/tema:** edite as variáveis CSS em `css/style.css` (`:root`).
- **Campos extras:** adicione ao objeto de cada esquema em `data.json` e ao `render()` em `js/app.js`.
- **Busca:** já indexa marca, modelo, ano, sistema e observações.

## Licença

Conteúdo enviado pela comunidade. Recomenda-se licença explícita (ex: CC-BY) nos PDFs. O código do portal é MIT.
