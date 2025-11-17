---
title: "Playbook: Deturpação de conteúdo"
category: "Confiabilidade"
effort: "Médio"
---

## Objetivo
Garantir que as informações exibidas no site combinem com os dados enviados ao Google Merchant Center para evitar reprovação por deturpação de conteúdo.

## Checklist obrigatório
- [ ] Título, descrição e imagens do produto coerentes com o feed
- [ ] Preço idêntico ao arquivo de dados e ao carrinho
- [ ] Política de devolução e contato visíveis
- [ ] Prova social real (disclaimer quando necessário)

## Como corrigir
1. Faça um rastreamento completo capturando a página destino e o JSON-LD.
2. Compare com o item correspondente no feed ou planilha.
3. Ajuste o CMS/base de dados para manter o sincronismo.
4. Programe monitoramento diário com alertas via webhook ou Sheet.

## Recursos extras
- [Ajuda oficial sobre deturpação](https://support.google.com/merchants/answer/6150003)
- [Valide sua página com o Rich Results Test](https://search.google.com/test/rich-results)
