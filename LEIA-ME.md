# Caderneta do Professor (Windows)

## Gerar o instalador (.exe) sem instalar nada
1. Crie um repositório NOVO no GitHub (ex.: caderneta-professor).
2. Envie para lá: as pastas `www` e `build`, e os ficheiros `main.js`, `preload.js`, `licenca.js`, `package.json`.
3. Crie à mão o ficheiro `.github/workflows/build.yml` (Add file > Create new file) e cole o conteúdo do ficheiro com o mesmo nome deste zip.
4. Aba Actions > "Gerar instalador Windows" > Run workflow. Demora ~5 a 8 minutos.
5. Abra a execução com visto verde e descarregue "caderneta-professor-instalador" em Artifacts. Dentro está `Caderneta-do-Professor-Setup-1.0.0.exe`.

## Instalar e activar
1. Execute o .exe no computador Windows (se o Windows avisar "editor desconhecido": Mais informações > Executar mesmo assim).
2. Ao abrir, a aplicação pede a CHAVE DE ADMINISTRADOR. Os professores enviam o "ID do computador" que aparece no ecrã apenas se a chave for exclusiva desse computador.

## Administrador
Use o ficheiro Gerador-de-Chaves-ADMIN.html (NÃO vai dentro do instalador) para criar chaves com nome do professor, validade e, opcionalmente, o ID do computador.
