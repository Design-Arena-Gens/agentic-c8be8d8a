---
title: "Playbook: Diferença de preço"
category: "Dados"
effort: "Baixo"
---

## Objetivo
Sincronizar preços entre o feed e a página de destino sem variações inesperadas.

## Checklist obrigatório
- [ ] Atualizações automáticas de preço habilitadas
- [ ] Campo `price` e `sale_price` consistentes no schema.org
- [ ] Mensagens promocionais com data de término
- [ ] Regras de cupons documentadas

## Como corrigir
1. Faça crawlers a cada hora para comparar feed e página.
2. Empacote as promoções em objetos separados para evitar sobrescrita.
3. Crie alertas quando promoções expirarem.
4. Documente preço base e promoção no CMS.

## Recursos extras
- [Atualização automática de itens](https://support.google.com/merchants/answer/3246284)
- [Gerenciador de promoções](https://support.google.com/merchants/answer/2906014)
