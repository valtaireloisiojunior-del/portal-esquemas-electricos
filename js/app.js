// ===== Configuração =====
// Substitua SEU_USUARIO/REPO pelo seu repositório GitHub
const REPO = "valtaireloisiojunior-del/portal-esquemas-electricos";
const DATA_URL = "data/data.json";

// ===== Estado =====
let ESQUEMAS = [];
let filtros = { busca: "", marca: "", sistema: "", ano: "" };

// ===== Carregar dados =====
async function carregarDados() {
  try {
    const res = await fetch(DATA_URL + "?t=" + Date.now());
    const json = await res.json();
    ESQUEMAS = json.esquemas || [];
    popularFiltros();
    render();
  } catch (e) {
    console.error("Erro ao carregar dados:", e);
    document.getElementById("resultsGrid").innerHTML =
      '<p style="color:var(--danger)">Erro ao carregar esquemas. Verifique o arquivo data/data.json.</p>';
  }
}

// ===== Popular selects de filtro =====
function popularFiltros() {
  const marcas = [...new Set(ESQUEMAS.map(e => e.marca))].sort();
  const sistemas = [...new Set(ESQUEMAS.map(e => e.sistema))].sort();
  const anos = [...new Set(ESQUEMAS.map(e => e.ano))].sort();

  const mSel = document.getElementById("marcaFilter");
  const sSel = document.getElementById("sistemaFilter");
  const aSel = document.getElementById("anoFilter");

  marcas.forEach(m => mSel.add(new Option(m, m)));
  sistemas.forEach(s => sSel.add(new Option(s, s)));
  anos.forEach(a => aSel.add(new Option(a, a)));
}

// ===== Filtrar =====
function filtrar() {
  const b = filtros.busca.toLowerCase();
  return ESQUEMAS.filter(e => {
    if (filtros.marca && e.marca !== filtros.marca) return false;
    if (filtros.sistema && e.sistema !== filtros.sistema) return false;
    if (filtros.ano && e.ano !== filtros.ano) return false;
    if (b) {
      const hay = `${e.marca} ${e.modelo} ${e.ano} ${e.sistema} ${e.obs}`.toLowerCase();
      if (!hay.includes(b)) return false;
    }
    return true;
  });
}

// ===== Renderizar grid =====
function render() {
  const grid = document.getElementById("resultsGrid");
  const empty = document.getElementById("emptyState");
  const lista = filtrar();

  document.getElementById("resultsCount").textContent = lista.length;

  if (lista.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  grid.innerHTML = lista.map(e => `
    <div class="card">
      <div class="card-top">
        <span class="card-marca">${esc(e.marca)}</span>
        <span class="card-badge">${esc(e.ano)}</span>
      </div>
      <div class="card-title">${esc(e.modelo)}</div>
      <div class="card-sistema">${esc(e.sistema)}</div>
      ${e.obs ? `<div class="card-obs">${esc(e.obs)}</div>` : ""}
      <div class="card-actions">
        <a class="btn-download" href="${esc(e.pdf)}" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Baixar PDF
        </a>
        <a class="btn-report" href="https://github.com/${REPO}/issues/new?title=${encodeURIComponent("Remover/ Corrigir: " + e.marca + " " + e.modelo + " " + e.ano)}&body=${encodeURIComponent("Esquema ID: " + e.id + "\nMotivo da denúncia: ")}" target="_blank" rel="noopener" title="Denunciar">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
        </a>
      </div>
    </div>
  `).join("");
}

// ===== Escapar HTML =====
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// ===== Modal contribuição =====
function abrirModal() {
  document.getElementById("contribModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function fecharModal() {
  document.getElementById("contribModal").classList.remove("open");
  document.body.style.overflow = "";
}

// ===== Enviar contribuição (cria Issue no GitHub) =====
function enviarContribuicao(ev) {
  ev.preventDefault();
  const marca = document.getElementById("cMarca").value.trim();
  const modelo = document.getElementById("cModelo").value.trim();
  const ano = document.getElementById("cAno").value.trim();
  const sistema = document.getElementById("cSistema").value.trim();
  const pdf = document.getElementById("cPdf").value.trim();
  const autor = document.getElementById("cAutor").value.trim() || "Anônimo";
  const obs = document.getElementById("cObs").value.trim();

  const titulo = `[NOVO ESQUEMA] ${marca} ${modelo} ${ano} - ${sistema}`;
  const corpo =
`## Dados do esquema
- **Marca:** ${marca}
- **Modelo:** ${modelo}
- **Ano:** ${ano}
- **Sistema:** ${sistema}
- **Autor:** ${autor}
- **Link PDF:** ${pdf}
- **Obs:** ${obs || "—"}

---
🤖 Issue gerada pelo portal. Um mantenedor deve validar o link e adicionar ao data/data.json (ou via Action automática).`;

  const url = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}&labels=contribuicao`;
  window.open(url, "_blank", "noopener");

  const res = document.getElementById("contribResult");
  res.style.display = "block";
  res.innerHTML = `✅ Issue de contribuição aberta!<br>
    Um mantenedor vai validar e publicar. <a href="https://github.com/${REPO}/issues" target="_blank" rel="noopener">Acompanhar issues</a>.<br><br>
    <em>Dica: para publicação automática sem aprovação, configure a GitHub Action (veja README).</em>`;

  document.getElementById("contribForm").reset();
}

// ===== Eventos =====
document.addEventListener("DOMContentLoaded", () => {
  carregarDados();

  document.getElementById("searchInput").addEventListener("input", e => {
    filtros.busca = e.target.value; render();
  });
  document.getElementById("marcaFilter").addEventListener("change", e => {
    filtros.marca = e.target.value; render();
  });
  document.getElementById("sistemaFilter").addEventListener("change", e => {
    filtros.sistema = e.target.value; render();
  });
  document.getElementById("anoFilter").addEventListener("change", e => {
    filtros.ano = e.target.value; render();
  });

  ["openContribBtn", "openContribBtn2", "openContribBtn3"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", abrirModal);
  });
  document.getElementById("closeContribBtn").addEventListener("click", fecharModal);
  document.getElementById("contribModal").addEventListener("click", e => {
    if (e.target.id === "contribModal") fecharModal();
  });
  document.getElementById("contribForm").addEventListener("submit", enviarContribuicao);

  // Atalho de upload no issue (gera link para novo arquivo)
  document.getElementById("uploadHint").href =
    `https://github.com/${REPO}/issues/new?title=Upload%20PDF`;
});
