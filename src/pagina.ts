// UI-objeto: o mural de avisos da comunidade — tábuas de madeira, papéis
// pregados com tachinha, faixa de vitral e o sino balançando no topo.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 562 — Igrejas &amp; Comunidades · mural</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#3e2c1e;
min-height:100vh;padding:30px 14px 46px;
background:repeating-linear-gradient(90deg,#7d5f3d 0 88px,#6e5236 88px 92px)}
.vitral{height:14px;max-width:880px;margin:0 auto 18px;border:3px solid #4a3826;
background:repeating-linear-gradient(90deg,#963c5a 0 60px,#c9a24b 60px 120px,#3e6096 120px 180px,#2e7d5b 180px 240px)}
h1{color:#fcf8ee;text-align:center;margin:0;font-size:30px;text-shadow:2px 2px 0 rgba(0,0,0,.4)}
.sub{color:#efe3cb;text-align:center;margin:6px 0 8px;font-style:italic}
.sino{text-align:center;font-size:54px;line-height:1;margin:6px 0 14px;
transform-origin:top center;animation:badalo 3.6s ease-in-out infinite;
filter:drop-shadow(3px 4px 3px rgba(0,0,0,.4))}
@keyframes badalo{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-4deg)}}
.mural{max-width:880px;margin:0 auto;background:#8a6b45;border:8px solid #5d4630;
border-radius:6px;padding:22px;box-shadow:0 18px 38px rgba(0,0,0,.5),
inset 0 0 34px rgba(0,0,0,.35)}
.aviso{background:#fcf8ee;padding:16px 20px;margin-bottom:16px;position:relative;
box-shadow:3px 4px 9px rgba(0,0,0,.35)}
.aviso:nth-child(odd){transform:rotate(-.5deg)}
.aviso:nth-child(even){transform:rotate(.6deg)}
.aviso:before{content:"";position:absolute;top:-9px;left:50%;width:17px;height:17px;
border-radius:50%;background:radial-gradient(circle at 35% 30%,#f0b0a6,#b03a2e);
box-shadow:1px 2px 3px rgba(0,0,0,.4)}
.aviso h2{margin:2px 0 9px;font-size:18px;font-variant:small-caps;letter-spacing:2px;color:#6e3a50}
.linha{display:flex;justify-content:space-between;gap:14px;padding:5px 0;
border-bottom:1px dotted #cdbb96;font-size:15px}
.barra{background:#e9dbc0;border-radius:8px;height:15px;overflow:hidden;margin:3px 0 9px}
.barra i{display:block;height:100%;background:#963c5a}
textarea{width:100%;height:130px;font:13px/1.5 monospace;padding:10px;
border:2px solid #cdbb96;background:#fffef8}
button{font:inherit;font-size:15px;padding:8px 20px;margin-top:10px;cursor:pointer;
background:#6e3a50;color:#fcf8ee;border:2px solid #4a2436;border-radius:4px}
.rodape{text-align:center;color:#efe3cb;margin-top:22px;font-size:13px;font-style:italic}
</style></head><body>
<div class="vitral" aria-hidden="true"></div>
<h1>ARA 562 — Igrejas &amp; Comunidades</h1>
<p class="sub">cultos, grupos, voluntários e doações · 100% local</p>
<div class="sino" aria-hidden="true">🔔</div>
<div class="mural">
<div id="conteudo">pendurando os avisos no mural…</div>
<div class="aviso"><h2>Analisar os seus dados (JSON)</h2>
<textarea id="entrada" aria-label="JSON com eventos, voluntarios e doacoes"></textarea>
<button id="analisar">Pregar no mural</button></div>
</div>
<p class="rodape">só organiza o que a comunidade registra — não substitui a tesouraria;
os dados ficam nesta máquina</p>
<script>
const $=id=>document.getElementById(id);
const brl=v=>"R$ "+v.toFixed(2).replace(".",",");
function mostrar(r){
  let h='<div class="aviso"><h2>Próximos cultos e grupos</h2>';
  h+=r.proximosEventos.map(e=>'<div class="linha"><span>'+e.data+" "+e.horario+" · <b>"+e.titulo+"</b></span><span>"+e.tipo+" · "+e.local+"</span></div>").join("");
  h+="</div>";
  h+='<div class="aviso"><h2>Escala de voluntários</h2>';
  h+='<div class="linha"><span>turnos na escala</span><b>'+r.escala.length+" · "+r.voluntariosUnicos+" pessoas</b></div>";
  h+=r.escala.map(v=>'<div class="linha"><span>'+v.data+" "+v.horario+" · "+v.nome+"</span><span>"+v.funcao+"</span></div>").join("");
  h+="</div>";
  h+='<div class="aviso"><h2>Doações por campanha</h2>';
  h+='<div class="linha"><span>total registrado</span><b>'+brl(r.totalDoacoes)+"</b></div>";
  for(const c of r.campanhas){
    h+='<div class="linha"><span>'+c.campanha+" ("+c.doacoes+' doações)</span><b>'+brl(c.total)+" · "+String(c.percentual).replace(".",",")+"%</b></div>";
    h+='<div class="barra"><i style="width:'+c.percentual+'%"></i></div>';
  }
  h+="</div>";
  $("conteudo").innerHTML=h;
}
async function carregar(){
  mostrar(await (await fetch("/api/demo")).json());
  $("entrada").value=JSON.stringify({eventos:[{tipo:"culto",titulo:"Culto de domingo",data:"2026-12-20",horario:"18:00",local:"templo"}],
    voluntarios:[{nome:"Ana",funcao:"recepção",data:"2026-12-20",horario:"17:30"}],
    doacoes:[{campanha:"campanha do telhado",valor:500,data:"2026-12-10",doador:"família Lima"}]},null,2);
}
$("analisar").onclick=async()=>{
  try{
    const dados=JSON.parse($("entrada").value);
    const r=await (await fetch("/api/analisar",{method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({dados:dados})})).json();
    if(r.erro){alert(r.erro);return}
    mostrar(r);
  }catch(e){alert("JSON inválido: "+e.message)}
};
carregar();
</script></body></html>`;
