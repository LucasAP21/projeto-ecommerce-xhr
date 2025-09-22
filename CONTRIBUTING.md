# Guia de Contribuição

Obrigado por contribuir com este projeto! 🎉  
Siga as orientações abaixo para mantermos o fluxo organizado.

---

## 📌 Convenções de Branch
- `feat/nome-da-feature` → novas funcionalidades.
- `fix/nome-do-fix` → correções de bugs.
- `chore/tarefa` → tarefas de manutenção.

---

## 📌 Convenções de Commit
Usar [Conventional Commits](https://www.conventionalcommits.org/):
- `feat: adicionar wrapper XHR`
- `fix: corrigir timeout na requisição`
- `docs: atualizar README`

---

## 📌 Pull Requests
1. Trabalhe sempre em branch própria.  
2. Garanta que o código está testado localmente.  
3. Abra o PR contra a branch principal (`main` ou `develop`).  
4. Descreva as mudanças realizadas.  
5. Aguarde revisão antes do merge.

---

## 📌 Código
- Centralizar requisições em `/utils/network/xhr.js`.  
- Sempre tratar erros, timeouts e feedback ao usuário.  
- Manter funções pequenas e bem documentadas.  

---

## 📌 Boas práticas
- Testes locais antes de abrir PR.  
- Documentar mudanças significativas.  
- Seguir o padrão de estilo definido no projeto (lint).  
