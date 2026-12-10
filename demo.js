(function(){"use strict";
var R=document.getElementById("dm");if(!R)return;
var calm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var CH={ifood:{n:"iFood",c:"var(--ifood)",f:12},n99:{n:"99Food",c:"var(--n99)",f:10},keeta:{n:"Keeta",c:"var(--keeta)",f:11},uber:{n:"Uber Eats",c:"var(--uber)",f:15},card:{n:"Cardápio online",c:"var(--card)",f:0}};
var KEYS=Object.keys(CH),OFF={},SLA=35,ST=[["Novos","aguardando aceite"],["Em preparo","na cozinha"],["Prontos","aguardando entregador"],["Entregues","hoje"]],NX=["Aceitar pedido","Marcar como pronto","Despachar","Concluído"];
var NAMES=["Marina S.","Carlos E.","Juliana P.","Rafael M.","Bianca T.","Thiago L.","Camila R.","Pedro H.","Larissa F.","Diego A.","Renata C.","Lucas B."],BAI=["Centro","Jardim América","Vila Nova","São José","Bela Vista"];
var MENU=[["X-Burger",28],["X-Salada",31],["Batata média",16],["Refrigerante lata",7],["Pizza calabresa G",54],["Suco 500 ml",9],["Combo casal",69],["Pizza 4 queijos G",58],["Brownie",14]];
var OBS=["","","Sem cebola no X-Burger","Tocar o interfone","Cortar a pizza em 12","",""];
var O=[],seq=2040,sel=null,flt=null,auto=!calm,H=[3,6,11,14,9,12,5];
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function brl(x){return x.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function hm(t){var d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
function mk(age,st,ch){seq++;var n=1+Math.floor(Math.random()*3),it=[],s=0,i,m,q;ch=ch||pick(KEYS);
 for(i=0;i<n;i++){m=pick(MENU);q=1+Math.floor(Math.random()*2);it.push({q:q,n:m[0],p:m[1]*q});s+=m[1]*q}
 var t=Date.now()-age*60000,log=[t];if(st>0)log.push(t+120000);if(st>1)log.push(t+17*60000);if(st>2)log.push(t+22*60000);
 return{id:seq,ch:ch,who:pick(NAMES),bai:pick(BAI),it:it,s:s,fee:ch==="card"?6:0,obs:pick(OBS),pay:ch==="card"?pick(["Pix, pago","Dinheiro, troco para R$ 100"]):"Pago no app",st:st,t:t,log:log}}
function tot(o){return o.s+o.fee}
function mins(o){return Math.floor((Date.now()-o.t)/60000)}
function late(o){return o.st<3&&mins(o)>=SLA}
function toast(m){var e=document.getElementById("dm-ts");e.textContent=m;e.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(function(){e.classList.remove("on")},2400)}
function render(){
 var fe=document.activeElement,key=null;if(fe&&R.contains(fe))["data-a","data-r","data-p","data-o","data-f"].some(function(n){if(fe.hasAttribute(n)){key=fe.tagName.toLowerCase()+"["+n+'="'+fe.getAttribute(n)+'"]';return true}return false});
 var tt=0,net=0,lt=0;O.forEach(function(o){tt+=tot(o);net+=tot(o)*(1-CH[o.ch].f/100);if(late(o))lt++});
 var mx=Math.max.apply(null,H),hs=H.map(function(v,i){return '<div class="'+(i===6?'now':'')+'"><i style="height:'+(v/mx*100*.6)+'%"></i>'+(11+i)+'h</div>'}).join("");
 document.getElementById("dm-kpi").innerHTML='<div>Pedidos hoje<strong class="m">'+O.length+'</strong></div><div>Faturamento bruto<strong class="m">'+brl(tt)+'</strong></div><div>Você recebe, após comissões<strong class="m">'+brl(net)+'</strong></div><div class="lt">Atrasados<strong class="m">'+lt+'</strong></div><div>Pedidos por hora'+'<div class="hrs">'+hs+'</div></div>';
 var c="";KEYS.forEach(function(k){var n=O.filter(function(o){return o.ch===k}).length,off=OFF[k];
  c+='<button class="chn'+(off?' off':'')+(flt===k?' sel':'')+'" data-f="'+k+'" style="--cc:'+CH[k].c+'" title="Clique para filtrar"><i></i><span>'+CH[k].n+'<small>'+(off?'Pausado, sem novos pedidos':n+' pedidos · comissão '+CH[k].f+'%')+'</small></span><span class="tg" data-p="'+k+'">'+(off?'Retomar':'Pausar')+'</span></button>'});
 document.getElementById("dm-chs").innerHTML=c;
 var vis=O.filter(function(o){return !flt||o.ch===flt}),q="";
 if(flt)q+='<div class="gh" style="padding-bottom:0"><span>Filtrando por '+CH[flt].n+'. Clique no canal de novo para ver todos.</span></div>';
 ST.forEach(function(s,i){var l=vis.filter(function(o){return o.st===i}).sort(function(a,b){return a.t-b.t});
  q+='<div class="gh">'+s[0]+' <b>'+l.length+'</b><span>'+s[1]+'</span></div>';
  if(!l.length)q+='<div style="color:var(--mut);padding:6px 2px 10px;font-size:13px">'+(i===0?"Tudo aceito. Novos pedidos aparecem aqui.":"Nenhum pedido nesta etapa.")+'</div>';
  l.forEach(function(o){var m=mins(o),p=Math.min(m/SLA*100,100),k=m>=SLA?"l":p>65?"wn":"";
   q+='<button class="r'+(o.id===sel?' sel':'')+(o.nw?' nw':'')+'" data-o="'+o.id+'" style="--cc:'+CH[o.ch].c+'"><span class="ch">'+CH[o.ch].n+'<small>#'+o.id+'</small></span><span class="nm">'+o.who+'<small>'+o.it.map(function(x){return x.q+"x "+x.n}).join(", ")+'</small></span><span class="sw">'+(i<3?'<div class="sla '+k+'"><i style="width:'+p+'%"></i></div><div class="sl '+k+'">'+(m>=SLA?"atrasado "+(m-SLA)+" min":m+" de "+SLA+" min")+'</div>':'<div class="sl">entregue</div>')+'</span><span class="vl m">'+brl(tot(o))+'</span><span class="b '+(i===0?'':'g')+'" data-a="'+o.id+'">'+(i<3?NX[i].split(" ")[0]:"Ver")+'</span></button>';o.nw=false})});
 document.getElementById("dm-q").innerHTML=q;detail();
 if(R.classList.contains("open")&&fe&&!R.contains(document.activeElement))((key&&R.querySelector(key))||document.getElementById("dm-x")).focus()}
function detail(){var o=O.filter(function(x){return x.id===sel})[0],d=document.getElementById("dm-d");
 if(!o){d.innerHTML='<div class="sub">Selecione um pedido na fila para ver os detalhes.</div>';return}
 var f=CH[o.ch].f,com=tot(o)*f/100,L=["Pedido recebido","Pedido aceito","Pronto na cozinha","Saiu para entrega"],tl="";
 L.forEach(function(x,i){tl+='<li class="'+(o.log[i]?'ok':'')+'">'+x+(o.log[i]?' <span class="m" style="margin-left:auto">'+hm(o.log[i])+'</span>':'')+'</li>'});
 d.innerHTML='<div style="--cc:'+CH[o.ch].c+'"><span class="tag">'+CH[o.ch].n+'</span><div class="dh">Pedido #'+o.id+'</div><div class="sub">'+o.who+' · '+o.bai+' · '+(o.ch==="card"?"entrega própria":"entregador do "+CH[o.ch].n)+'</div></div>'
 +'<div>'+o.it.map(function(x){return '<div class="li"><span>'+x.q+'x '+x.n+'</span><span class="m">'+brl(x.p)+'</span></div>'}).join("")+'</div>'
 +(o.obs?'<div class="ob"><b>Observação:</b> '+o.obs+'</div>':'')
 +'<div class="sum"><span>Itens</span><b class="m">'+brl(o.s)+'</b>'+(o.fee?'<span>Taxa de entrega</span><b class="m">'+brl(o.fee)+'</b>':'')+'<span>Pagamento</span><b>'+o.pay+'</b><span>Comissão do canal ('+f+'%)</span><b class="m">'+(f?"− "+brl(com):"Sem comissão")+'</b><span>Você recebe</span><b class="m t">'+brl(tot(o)-com)+'</b></div>'
 +'<ul class="tl">'+tl+'</ul><div class="dact">'+(o.st===0?'<button class="b d" data-r="'+o.id+'">Recusar</button>':'')+(o.st<3?'<button class="b" data-a="'+o.id+'">'+NX[o.st]+'</button>':'<button class="b g" disabled>Entregue às '+hm(o.log[3]||o.t)+'</button>')+'</div>'}
function add(ch,byTimer){var k=ch||pick(KEYS.filter(function(x){return !OFF[x]}));if(!k){toast("Todos os canais estão pausados");return}
 var o=mk(0,0,k);o.nw=true;O.push(o);H[6]++;if(!byTimer)sel=o.id;toast("Novo pedido #"+o.id+" pelo "+CH[k].n);render()}
function adv(id){O.forEach(function(o){if(o.id===id&&o.st<3){o.st++;o.log.push(Date.now());toast("Pedido #"+o.id+": "+ST[o.st][0].toLowerCase())}});render()}
R.addEventListener("click",function(e){var t=e.target,p=t.closest("[data-p]"),a=t.closest("[data-a]"),r=t.closest("[data-r]"),f=t.closest("[data-f]"),o=t.closest("[data-o]"),x=t.closest("[data-x]");
 if(x){toast("Esta tela não faz parte da demonstração");return}
 if(p){var k=p.getAttribute("data-p");OFF[k]=!OFF[k];toast(CH[k].n+(OFF[k]?" pausado":" retomado"));render();return}
 if(a){e.stopPropagation();var id=+a.getAttribute("data-a");sel=id;adv(id);return}
 if(r){var id2=+r.getAttribute("data-r");O=O.filter(function(z){return z.id!==id2});sel=null;toast("Pedido #"+id2+" recusado");render();return}
 if(f){var k2=f.getAttribute("data-f");flt=flt===k2?null:k2;render();return}
 if(o){sel=+o.getAttribute("data-o");render()}});
function autoLabel(){var b=document.getElementById("dm-auto");b.setAttribute("aria-pressed",auto);b.textContent="Chegada automática: "+(auto?"ligada":"desligada")}
autoLabel();
document.getElementById("dm-add").onclick=function(){add()};
document.getElementById("dm-auto").onclick=function(){auto=!auto;autoLabel()};
[[38,1,"ifood"],[30,1,"uber"],[24,2,"n99"],[19,1,"card"],[11,0,"keeta"],[8,0,"ifood"],[5,0,"card"],[3,1,"n99"],[44,3,"ifood"],[39,3,"keeta"],[33,3,"card"],[14,2,"uber"],[1,0,"uber"]].forEach(function(x){O.push(mk(x[0],x[1],x[2]))});
sel=O.filter(function(o){return o.st===0})[0].id;render();
setInterval(function(){if(auto&&R.classList.contains("open")&&!document.hidden&&O.length<22)add(null,true)},10000);setInterval(render,30000);
var slot=R.parentNode,bd=document.createElement("div"),xb=document.getElementById("dm-x"),ob=document.getElementById("dm-open");bd.id="dm-bd";bd.hidden=true;document.body.appendChild(bd);
var frozen=[];
function freeze(on){if(!on){frozen.forEach(function(e){e.inert=false});frozen=[];return}for(var n=R;n&&n!==document.body;n=n.parentNode)[].forEach.call(n.parentNode.children,function(e){if(e!==n&&e!==bd&&!e.inert){e.inert=true;frozen.push(e)}})}
function mode(open){freeze(open);if(open)slot.style.minHeight=slot.offsetHeight+"px";else slot.style.minHeight="";
 R.classList.toggle("cp",!open);R.classList.toggle("open",open);bd.hidden=!open;document.body.style.overflow=open?"hidden":"";
 xb.textContent=open?"Fechar ✕":"Expandir ⤢";R.setAttribute("role",open?"dialog":"region");if(open){R.setAttribute("aria-modal","true");xb.focus()}else{R.removeAttribute("aria-modal");ob.focus()}}
xb.onclick=function(){mode(!R.classList.contains("open"))};ob.onclick=function(){mode(true)};bd.onclick=function(){mode(false)};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&R.classList.contains("open"))mode(false)});
})();
