/* ============================================================
   PROJETOS — carregador de dados

   Os dados ficam em projetos.json — edite apenas aquele arquivo
   para adicionar, remover ou alterar projetos e fotos.

   Para adicionar um novo projeto ao JSON:
   {
     "id": "nome-do-projeto",           ← usado na URL da página
     "titulo": "Nome do Projeto",
     "subtitulo": "Frase curta",
     "descricao": "Texto completo...",
     "categoria": "Residencial",        ← deve bater com um filtro
     "destaque": false,
     "atributos": {
       "local": "Vitória",
       "estado": "ES",
       "ano": 2025,
       "area": "180m²",
       "status": "Concluído"
     },
     "fotoPrincipal": "public/projetos/nome-do-projeto/capa.jpg",
     "fotos": [
       "public/projetos/nome-do-projeto/1.jpg",
       "public/projetos/nome-do-projeto/2.jpg"
     ],
     "tags": ["palavra-chave"]
   }

   NOTA: Requer servidor local (ex: VS Code Live Server).
         Abrir index.html diretamente pelo arquivo não carrega JSON.
   ============================================================ */

let PROJETOS = [];
let _callback = null;

function onProjetosCarregados(cb) {
  if (PROJETOS.length) { cb(PROJETOS); return; }
  _callback = cb;
}

(async function () {
  try {
    const res  = await fetch('projetos.json');
    const data = await res.json();
    PROJETOS   = data.projetos;
    if (_callback) _callback(PROJETOS);
  } catch (err) {
    console.warn('⚠ Não foi possível carregar projetos.json. Use um servidor local (ex: Live Server).', err);
  }
})();
