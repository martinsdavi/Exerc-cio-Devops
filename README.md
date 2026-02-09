# TechNow - Landing Page (Exercício DevOps)

Landing page simples para uma empresa do nicho de TI (paleta azul e branco). Projeto criado para aulas de DevOps e pronto para receber práticas de CI/CD, monitoramento e infra no futuro.

## Estrutura

- `index.html` — página principal
- `css/style.css` — estilos
- `js/main.js` — validação e envio (simulado) do formulário

## Requisitos atendidos

- HTML5, CSS3 e JavaScript
- Seções obrigatórias: título/descritivo/imagem, grid com 3 cards, Sobre nós, formulário de contato, footer com links sociais
- Uso de Git é esperado (veja instruções abaixo)

## Como executar localmente

Opção 1: Abrir diretamente

1. Abra `index.html` no navegador (duplo-clique).

Opção 2: Servidor estático (recomendado para evitar problemas de CORS)

Com Python 3 instalado:

```powershell
python -m http.server 8000
# e então abra http://localhost:8000
```

## Git - commit inicial e push

Exemplo de comandos para commitar localmente e enviar para um repositório remoto (substitua a URL do remote):

```powershell
git add .
git commit -m "feat: landing page - TechNow (TI)"
git remote add origin <URL-DO-REPO>
git push -u origin main
```

## Próximos passos sugeridos (DevOps)

- Criar pipeline CI para validação de HTML/CSS/JS
- Adicionar testes de acessibilidade e lint
- Deploy em ambiente estático (Netlify, GitHub Pages, Azure Static Web Apps)
