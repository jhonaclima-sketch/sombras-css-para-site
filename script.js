
var CATS = [
  {id:"todas", nome:"Todas"},
  {id:"suave", nome:"Suaves"},
  {id:"elevada", nome:"Elevadas"},
  {id:"colorida", nome:"Coloridas e neon"},
  {id:"interna", nome:"Internas"},
  {id:"texto", nome:"Texto"},
  {id:"especial", nome:"Especiais"}
];
var CAT_NOME = {suave:"Suave",elevada:"Elevada",colorida:"Colorida",interna:"Interna",texto:"Texto",especial:"Especial"};

/* tipo: "box" (box-shadow) ou "text" (text-shadow). stage: fundo ideal da prévia. */
var SHADOWS = [
  /* ---- Suaves ---- */
  {nome:"Leve do Dia a Dia", cat:"suave", valor:"0 1px 3px rgba(15,23,42,.10), 0 1px 2px rgba(15,23,42,.06)", uso:"Cartões e caixas de conteúdo sem chamar atenção.", busca:"cartao caixa leve discreta"},
  {nome:"Cartão Suave", cat:"suave", valor:"0 4px 12px rgba(15,23,42,.08)", uso:"O clássico cartão de produto, serviço ou depoimento.", busca:"cartao produto servico depoimento"},
  {nome:"Difusa Elegante", cat:"suave", valor:"0 8px 30px rgba(15,23,42,.12)", uso:"Seções de destaque e caixas sobre fundo claro.", busca:"elegante secao destaque difusa"},
  {nome:"Flutuante Suave", cat:"suave", valor:"0 12px 32px -8px rgba(15,23,42,.18)", uso:"Elementos que parecem flutuar sobre a página.", busca:"flutuante flutuar levitar"},
  {nome:"Ambiente Ampla", cat:"suave", valor:"0 20px 40px -12px rgba(15,23,42,.16)", uso:"Imagens grandes e blocos principais da página.", busca:"ambiente imagem grande bloco"},
  {nome:"Quase Invisível", cat:"suave", valor:"0 2px 8px rgba(15,23,42,.06)", uso:"Separar levemente sem pesar: menus e barras.", busca:"discreta menu barra leve"},

  /* ---- Elevadas ---- */
  {nome:"Nível 1 — Baixa", cat:"elevada", valor:"0 1px 2px rgba(15,23,42,.14), 0 1px 3px rgba(15,23,42,.10)", uso:"Botões e itens de lista clicáveis.", busca:"nivel botao lista material"},
  {nome:"Nível 2 — Média", cat:"elevada", valor:"0 3px 6px rgba(15,23,42,.14), 0 2px 4px rgba(15,23,42,.10)", uso:"Cartões ao passar o mouse e menus suspensos.", busca:"nivel hover menu suspenso dropdown"},
  {nome:"Nível 3 — Alta", cat:"elevada", valor:"0 10px 20px rgba(15,23,42,.16), 0 3px 6px rgba(15,23,42,.12)", uso:"Caixas flutuantes e painéis sobre o conteúdo.", busca:"nivel painel flutuante"},
  {nome:"Nível 4 — Muito Alta", cat:"elevada", valor:"0 14px 28px rgba(15,23,42,.20), 0 10px 10px rgba(15,23,42,.14)", uso:"Elementos bem acima da página, como avisos.", busca:"nivel aviso alerta"},
  {nome:"Profunda", cat:"elevada", valor:"0 25px 50px -12px rgba(0,0,0,.28)", uso:"Destaque máximo: foto principal ou chamada (CTA).", busca:"profunda destaque cta foto"},
  {nome:"Janela Modal", cat:"elevada", valor:"0 24px 64px rgba(15,23,42,.30), 0 4px 16px rgba(15,23,42,.18)", uso:"Popup e janelinha no centro da tela.", busca:"modal popup janela"},

  /* ---- Coloridas ---- */
  {nome:"Azul Confiança", cat:"colorida", valor:"0 10px 30px -6px rgba(37,99,235,.50)", uso:"Botão azul principal: sombra da mesma cor do botão.", busca:"azul botao principal"},
  {nome:"Violeta Criativo", cat:"colorida", valor:"0 12px 32px -8px rgba(124,58,237,.55)", uso:"Botões e cartões roxos, temas criativos e tech.", busca:"violeta roxo tech criativo"},
  {nome:"Rosa Vibrante", cat:"colorida", valor:"0 12px 32px -8px rgba(219,39,119,.50)", uso:"Beleza, moda e chamadas que precisam de atenção.", busca:"rosa beleza moda pink"},
  {nome:"Verde WhatsApp", cat:"colorida", valor:"0 10px 28px -6px rgba(22,163,74,.50)", uso:"Botão de WhatsApp e confirmações de sucesso.", busca:"verde whatsapp sucesso confirmar"},
  {nome:"Âmbar Quente", cat:"colorida", valor:"0 12px 30px -8px rgba(245,158,11,.55)", uso:"Promoções, preços e botões laranja/amarelos.", busca:"ambar laranja amarelo promocao preco"},
  {nome:"Neon Ciano", cat:"colorida", stage:"dark", valor:"0 0 18px rgba(34,211,238,.65), 0 0 44px rgba(34,211,238,.35)", uso:"Brilho neon sobre fundo escuro: games e tech.", busca:"neon ciano brilho escuro game"},

  /* ---- Internas ---- */
  {nome:"Interna Suave", cat:"interna", valor:"inset 0 2px 6px rgba(15,23,42,.14)", uso:"Áreas afundadas: trilhas, caixas de código e fundos.", busca:"inset afundada trilha"},
  {nome:"Campo de Texto", cat:"interna", valor:"inset 0 2px 4px rgba(15,23,42,.10), inset 0 -1px 0 rgba(255,255,255,.70)", uso:"Inputs de formulário com leve profundidade.", busca:"inset input campo formulario texto"},
  {nome:"Botão Pressionado", cat:"interna", valor:"inset 0 3px 8px rgba(0,0,0,.28)", uso:"Estado :active, quando o botão é apertado.", busca:"inset pressionado active apertado"},
  {nome:"Anel Interno", cat:"interna", valor:"inset 0 0 0 2px rgba(79,70,229,.55)", uso:"Borda interna sem mudar o tamanho do elemento.", busca:"inset anel borda ring foco"},
  {nome:"Poço Profundo", cat:"interna", valor:"inset 0 10px 22px rgba(15,23,42,.20), inset 0 -6px 10px rgba(255,255,255,.75)", uso:"Efeito de buraco/poço em painéis e medidores.", busca:"inset poco profundo buraco"},
  {nome:"Foco Acessível", cat:"interna", valor:"0 0 0 4px rgba(59,130,246,.40)", uso:"Anel de foco ao navegar com Tab no teclado.", busca:"foco acessivel teclado tab anel"},

  /* ---- Texto ---- */
  {nome:"Título Suave", cat:"texto", tipo:"text", valor:"0 2px 10px rgba(15,23,42,.28)", uso:"Título sobre foto: melhora a leitura sem pesar.", busca:"titulo foto leitura"},
  {nome:"Título Marcado", cat:"texto", tipo:"text", valor:"0 4px 0 rgba(15,23,42,.16)", uso:"Sombra dura abaixo do título, estilo retrô leve.", busca:"titulo duro retro marcado"},
  {nome:"Neon Texto", cat:"texto", tipo:"text", stage:"dark", valor:"0 0 10px rgba(34,211,238,.90), 0 0 26px rgba(34,211,238,.60), 0 0 52px rgba(34,211,238,.40)", uso:"Letreiro neon sobre fundo escuro.", busca:"neon letreiro escuro brilho"},
  {nome:"Texto 3D", cat:"texto", tipo:"text", valor:"1px 1px 0 #c7d2fe, 2px 2px 0 #a5b4fc, 3px 3px 0 #818cf8, 4px 4px 0 #6366f1, 6px 6px 14px rgba(79,70,229,.35)", uso:"Título chamativo com profundidade em camadas.", busca:"3d camadas titulo chamativo"},
  {nome:"Contorno Vazado", cat:"texto", tipo:"text", valor:"-1px -1px 0 #1e293b, 1px -1px 0 #1e293b, -1px 1px 0 #1e293b, 1px 1px 0 #1e293b", uso:"Contorno ao redor das letras sobre qualquer fundo.", busca:"contorno vazado borda letra"},
  {nome:"Brilho Dourado", cat:"texto", tipo:"text", stage:"dark", valor:"0 0 14px rgba(245,197,66,.75), 0 2px 6px rgba(0,0,0,.45)", uso:"Títulos premium e convites sobre fundo escuro.", busca:"dourado ouro premium convite"},

  /* ---- Especiais ---- */
  {nome:"Neumorfismo Claro", cat:"especial", stage:"neu-light", boxClass:"neu-light", valor:"9px 9px 18px #c3cad6, -9px -9px 18px #ffffff", uso:"Caixa da mesma cor do fundo, com luz e sombra.", busca:"neumorfismo soft ui claro"},
  {nome:"Neumorfismo Escuro", cat:"especial", stage:"neu-dark", boxClass:"neu-dark", valor:"9px 9px 18px #171a20, -9px -9px 18px #2f343f", uso:"Versão escura do neumorfismo para temas dark.", busca:"neumorfismo soft ui escuro dark"},
  {nome:"Camadas Realistas", cat:"especial", valor:"0 1px 1px rgba(15,23,42,.06), 0 2px 2px rgba(15,23,42,.06), 0 4px 4px rgba(15,23,42,.06), 0 8px 8px rgba(15,23,42,.06), 0 16px 16px rgba(15,23,42,.06)", uso:"Sombra em camadas, a mais realista para cartões.", busca:"camadas realista layered suave"},
  {nome:"Sombra Longa", cat:"especial", valor:"1px 1px 0 rgba(15,23,42,.14), 2px 2px 0 rgba(15,23,42,.13), 3px 3px 0 rgba(15,23,42,.12), 4px 4px 0 rgba(15,23,42,.11), 5px 5px 0 rgba(15,23,42,.10), 6px 6px 0 rgba(15,23,42,.09), 7px 7px 0 rgba(15,23,42,.08), 8px 8px 0 rgba(15,23,42,.07)", uso:"Diagonal longa e estilosa, estilo flat design.", busca:"longa diagonal flat"},
  {nome:"Dura Brutalista", cat:"especial", boxClass:"brutal", valor:"7px 7px 0 #111827", uso:"Sombra dura sem desfoque, visual moderno e ousado.", busca:"dura brutalista neo brutalismo offset"},
  {nome:"Dupla Colorida", cat:"especial", valor:"-12px 12px 28px -8px rgba(219,39,119,.45), 12px 12px 28px -8px rgba(37,99,235,.45)", uso:"Rosa de um lado, azul do outro: fotos e capas.", busca:"dupla colorida rosa azul foto capa"}
];

var state = {cat:"todas", busca:"", stage:"auto", radius:16};
var recent = [];

function slug(s){
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function propOf(item){ return item.tipo === "text" ? "text-shadow" : "box-shadow"; }
function declOf(item){ return propOf(item) + ": " + item.valor + ";"; }
function stageOf(item){
  if(state.stage !== "auto") return state.stage;
  return item.stage || "light";
}
function demoHTML(item, grande){
  if(item.tipo === "text"){
    return '<div class="demo-text" style="text-shadow:' + item.valor + '">Aa Título</div>';
  }
  var cls = "demo-box" + (item.boxClass ? " " + item.boxClass : "");
  return '<div class="' + cls + '" style="box-shadow:' + item.valor + ';border-radius:' + state.radius + 'px">SOMBRA</div>';
}

/* ---------- toast + copiar ---------- */
var toastTimer = null;
function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2200);
}
function copyText(text, btn, label){
  function done(){
    toast("✓ Copiado: " + (label || "código CSS"));
    if(btn){
      var old = btn.textContent;
      btn.textContent = "✓ Copiado!";
      btn.classList.add("copied");
      setTimeout(function(){ btn.textContent = old; btn.classList.remove("copied"); }, 1600);
    }
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  } else { fallback(); }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){}
    document.body.removeChild(ta); done();
  }
}
function addRecent(item){
  recent = recent.filter(function(r){ return r.nome !== item.nome; });
  recent.unshift(item);
  recent = recent.slice(0,6);
  var box = document.getElementById("recentBox");
  var list = document.getElementById("recentList");
  box.classList.add("show");
  list.innerHTML = "";
  recent.forEach(function(r){
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "⧉ " + r.nome;
    b.addEventListener("click", function(){ copyText(declOf(r), b, r.nome); });
    list.appendChild(b);
  });
}

/* ---------- vitrine ---------- */
function renderChips(){
  var box = document.getElementById("chips");
  box.innerHTML = "";
  CATS.forEach(function(c){
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = c.nome;
    b.setAttribute("aria-pressed", state.cat === c.id ? "true" : "false");
    b.addEventListener("click", function(){ state.cat = c.id; renderChips(); renderGrid(); });
    box.appendChild(b);
  });
}
function filtradas(){
  var q = state.busca.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  return SHADOWS.filter(function(item){
    if(state.cat !== "todas" && item.cat !== state.cat) return false;
    if(!q) return true;
    var hay = (item.nome + " " + CAT_NOME[item.cat] + " " + item.uso + " " + (item.busca||""))
      .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return q.split(/\s+/).every(function(w){ return hay.indexOf(w) !== -1; });
  });
}
function renderGrid(){
  var grid = document.getElementById("grid");
  var items = filtradas();
  document.getElementById("countText").textContent =
    items.length === SHADOWS.length
      ? "Mostrando todas as " + items.length + " sombras"
      : "Mostrando " + items.length + " de " + SHADOWS.length + " sombras";
  grid.innerHTML = "";
  if(!items.length){
    grid.innerHTML = '<div class="empty"><b>Nenhuma sombra encontrada</b>Tente outra palavra — por exemplo: neon, cartão, botão, interna…</div>';
    return;
  }
  items.forEach(function(item){
    var card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<div class="stage ' + stageOf(item) + '">' + demoHTML(item) + '</div>' +
      '<div class="card-body">' +
        '<div class="card-head"><h3></h3><span class="tag">' + CAT_NOME[item.cat] + '</span></div>' +
        '<p class="use"></p>' +
        '<div class="code"><span class="prop">' + propOf(item) + ':</span> ' + item.valor + ';</div>' +
        '<div class="actions">' +
          '<button type="button" class="btn primary btn-copy">Copiar CSS</button>' +
          '<button type="button" class="btn btn-detail">Ver código</button>' +
        '</div>' +
      '</div>';
    card.querySelector("h3").textContent = item.nome;
    card.querySelector(".use").textContent = item.uso;
    card.querySelector(".btn-copy").addEventListener("click", function(){
      copyText(declOf(item), this, item.nome); addRecent(item);
    });
    card.querySelector(".btn-detail").addEventListener("click", function(){ openModal(item); });
    grid.appendChild(card);
  });
}

/* ---------- modal ---------- */
var modalItem = null;
function variantes(item){
  var prop = propOf(item), cls = "sombra-" + slug(item.nome);
  var lista = [];
  lista.push({titulo:"1. Só a declaração (cole dentro da sua regra)", codigo:declOf(item)});
  if(item.tipo === "text"){
    lista.push({titulo:"2. Classe completa para o título", codigo:
      "." + cls + " {\n  " + declOf(item) + "\n}"});
    lista.push({titulo:"3. Com brilho ao passar o mouse", codigo:
      "." + cls + " {\n  transition: text-shadow .3s ease;\n}\n." + cls + ":hover {\n  " + declOf(item) + "\n}"});
  } else {
    lista.push({titulo:"2. Classe completa (cartão pronto)", codigo:
      "." + cls + " {\n  background: #ffffff;\n  border-radius: 16px;\n  padding: 24px;\n  " + declOf(item) + "\n}"});
    lista.push({titulo:"3. Levantar ao passar o mouse", codigo:
      "." + cls + " {\n  transition: box-shadow .3s ease, transform .3s ease;\n}\n." + cls + ":hover {\n  transform: translateY(-4px);\n  " + declOf(item) + "\n}"});
  }
  lista.push({titulo:"4. Como variável (reutilize no site todo)", codigo:
    ":root {\n  --" + cls + ": " + item.valor + ";\n}\n\n.meu-elemento {\n  " + prop + ": var(--" + cls + ");\n}"});
  return lista;
}
function renderModalStage(stage){
  var el = document.getElementById("modalStage");
  el.className = "modal-stage stage " + stage;
  el.innerHTML = demoHTML(modalItem, true);
  document.querySelectorAll("#modalStageSeg button").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mstage === stage ? "true" : "false");
  });
}
function openModal(item){
  modalItem = item;
  document.getElementById("modalTitle").textContent = item.nome;
  document.getElementById("modalUse").textContent = item.uso + "  ·  Categoria: " + CAT_NOME[item.cat];
  var inicial = item.stage === "neu-light" || item.stage === "neu-dark" ? "light" : (item.stage || "light");
  renderModalStage(inicial);
  var box = document.getElementById("modalVariants");
  box.innerHTML = "";
  variantes(item).forEach(function(v){
    var div = document.createElement("div");
    div.className = "variant";
    div.innerHTML = '<div class="variant-head"><h3></h3><button type="button">Copiar</button></div><pre></pre>';
    div.querySelector("h3").textContent = v.titulo;
    div.querySelector("pre").textContent = v.codigo;
    div.querySelector("button").addEventListener("click", function(){
      copyText(v.codigo, this, item.nome); addRecent(item);
    });
    box.appendChild(div);
  });
  document.getElementById("backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeModal(){
  document.getElementById("backdrop").classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("backdrop").addEventListener("click", function(e){
  if(e.target === this) closeModal();
});
document.addEventListener("keydown", function(e){
  if(e.key === "Escape") closeModal();
});
document.querySelectorAll("#modalStageSeg button").forEach(function(b){
  b.addEventListener("click", function(){ renderModalStage(b.dataset.mstage); });
});

/* ---------- controles da vitrine ---------- */
document.getElementById("searchInput").addEventListener("input", function(){
  state.busca = this.value; renderGrid();
});
document.querySelectorAll("#stageSeg button").forEach(function(b){
  b.addEventListener("click", function(){
    state.stage = b.dataset.stage;
    document.querySelectorAll("#stageSeg button").forEach(function(x){
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    renderGrid();
  });
});
document.getElementById("radiusRange").addEventListener("input", function(){
  state.radius = +this.value;
  document.getElementById("radiusOut").textContent = this.value + "px";
  renderGrid();
});

/* ---------- tema ---------- */
var themeBtn = document.getElementById("themeBtn");
function temaAtual(){
  var t = document.documentElement.getAttribute("data-theme");
  if(t) return t;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function atualizarBotaoTema(){
  themeBtn.textContent = temaAtual() === "dark" ? "☀️ Claro" : "🌙 Escuro";
}
themeBtn.addEventListener("click", function(){
  document.documentElement.setAttribute("data-theme", temaAtual() === "dark" ? "light" : "dark");
  atualizarBotaoTema();
});
atualizarBotaoTema();

/* ---------- gerador ---------- */
var gen = {x:0, y:14, blur:30, spread:-6, op:28, color:"#1e293b", inset:false};
function hexToRgb(hex){
  var n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function genValor(){
  var rgb = hexToRgb(gen.color);
  var a = (gen.op / 100).toFixed(2).replace(/0$/, "");
  return (gen.inset ? "inset " : "") + gen.x + "px " + gen.y + "px " + gen.blur + "px " +
    gen.spread + "px rgba(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ", " + a + ")";
}
function renderGen(){
  document.getElementById("genBox").style.boxShadow = genValor();
  document.getElementById("genCode").textContent = "box-shadow: " + genValor() + ";";
  document.getElementById("gx").value = gen.x;
  document.getElementById("gy").value = gen.y;
  document.getElementById("gblur").value = gen.blur;
  document.getElementById("gspread").value = gen.spread;
  document.getElementById("gop").value = gen.op;
  document.getElementById("gcolor").value = gen.color;
  document.getElementById("ginset").checked = gen.inset;
  document.getElementById("gxOut").textContent = gen.x + "px";
  document.getElementById("gyOut").textContent = gen.y + "px";
  document.getElementById("gblurOut").textContent = gen.blur + "px";
  document.getElementById("gspreadOut").textContent = gen.spread + "px";
  document.getElementById("gopOut").textContent = gen.op + "%";
}
[["gx","x"],["gy","y"],["gblur","blur"],["gspread","spread"],["gop","op"]].forEach(function(pair){
  document.getElementById(pair[0]).addEventListener("input", function(){
    gen[pair[1]] = +this.value; renderGen();
  });
});
document.getElementById("gcolor").addEventListener("input", function(){ gen.color = this.value; renderGen(); });
document.getElementById("ginset").addEventListener("change", function(){ gen.inset = this.checked; renderGen(); });
document.getElementById("genCopy").addEventListener("click", function(){
  copyText("box-shadow: " + genValor() + ";", this, "sua sombra");
});
document.getElementById("genCopyClass").addEventListener("click", function(){
  copyText(".minha-sombra {\n  background: #ffffff;\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: " + genValor() + ";\n}", this, "classe completa");
});
document.querySelectorAll("#genStageSeg button").forEach(function(b){
  b.addEventListener("click", function(){
    document.getElementById("genStage").classList.toggle("dark", b.dataset.gstage === "dark");
    document.querySelectorAll("#genStageSeg button").forEach(function(x){
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
  });
});
var PRESETS = [
  {nome:"Suave", v:{x:0,y:8,blur:24,spread:-6,op:16,color:"#1e293b",inset:false}},
  {nome:"Elevada", v:{x:0,y:20,blur:40,spread:-10,op:30,color:"#0f172a",inset:false}},
  {nome:"Botão azul", v:{x:0,y:10,blur:26,spread:-6,op:50,color:"#2563eb",inset:false}},
  {nome:"Neon rosa", v:{x:0,y:0,blur:36,spread:2,op:70,color:"#ec4899",inset:false}},
  {nome:"Dura", v:{x:8,y:8,blur:0,spread:0,op:100,color:"#111827",inset:false}},
  {nome:"Interna", v:{x:0,y:4,blur:12,spread:0,op:22,color:"#0f172a",inset:true}}
];
var presetsBox = document.getElementById("presets");
PRESETS.forEach(function(p){
  var b = document.createElement("button");
  b.type = "button"; b.textContent = p.nome;
  b.addEventListener("click", function(){
    gen = {x:p.v.x,y:p.v.y,blur:p.v.blur,spread:p.v.spread,op:p.v.op,color:p.v.color,inset:p.v.inset};
    if(p.nome === "Neon rosa"){
      document.getElementById("genStage").classList.add("dark");
      document.querySelectorAll("#genStageSeg button").forEach(function(x){
        x.setAttribute("aria-pressed", x.dataset.gstage === "dark" ? "true" : "false");
      });
    }
    renderGen();
    toast("Modelo aplicado: " + p.nome);
  });
  presetsBox.appendChild(b);
});
/* arrastar a caixa para posicionar a sombra */
(function(){
  var box = document.getElementById("genBox");
  var dragging = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
  box.addEventListener("pointerdown", function(e){
    dragging = true; startX = e.clientX; startY = e.clientY; baseX = gen.x; baseY = gen.y;
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener("pointermove", function(e){
    if(!dragging) return;
    gen.x = Math.max(-50, Math.min(50, Math.round(baseX + (e.clientX - startX) / 2)));
    gen.y = Math.max(-50, Math.min(50, Math.round(baseY + (e.clientY - startY) / 2)));
    renderGen();
  });
  ["pointerup","pointercancel"].forEach(function(ev){
    box.addEventListener(ev, function(){ dragging = false; });
  });
})();

renderChips();
renderGrid();
renderGen();
