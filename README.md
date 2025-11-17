# Merchant Center Doctor

Ferramenta web que auxilia especialistas em Google Merchant Center a detectar deturpações, checar políticas cruciais e aplicar playbooks de correção direta no site analisado.

## ✨ Funcionalidades

- Diagnóstico automático de trechos HTML com sinais de risco (schema.org, políticas, contato).
- Checklist interativo para mapear gaps conhecidos antes de enviar apelações.
- Biblioteca de riscos com traduções de políticas do Merchant Center em português.
- Playbooks práticos com passos acionáveis para corrigir os problemas mais comuns.

## 🚀 Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:3000` no navegador.

### Scripts úteis

- `npm run build` – Gera a versão de produção.
- `npm start` – Sobe o servidor após o build.
- `npm run lint` – Analisa o projeto com ESLint.
- `npm run test` – Executa os testes end-to-end com Playwright.

## 🧱 Stack

- [Next.js 14 (App Router)](https://nextjs.org/)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/) com plugin Typography
- [Playwright](https://playwright.dev/) para testes
- Biblioteca de conteúdo em Markdown processada com `gray-matter` e `remark`

## 📂 Estrutura

```
app/                # Rotas e UI (App Router)
components/         # Componentes reutilizáveis
lib/                # Lógica de negócio (analisador, dados)
content/playbooks/  # Documentos Markdown com playbooks
tests/              # Testes Playwright
```

## 📘 Próximos passos sugeridos

- Integrar monitoramento contínuo com APIs do Merchant Center.
- Adicionar autenticação para times colaborarem nos diagnósticos.
- Conectar com planilhas ou BigQuery para rastrear histórico de correções.

Sinta-se à vontade para adaptar a ferramenta às necessidades do seu ecommerce.
