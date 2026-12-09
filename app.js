function openLegal(){var d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
addEventListener('hashchange',openLegal);openLegal();
(function(){
var hex=document.getElementById('hex'),v=hex.querySelector('.v'),ext=hex.querySelectorAll('.ext use'),bg=hex.querySelector('.bg');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var tx=0,ty=0,x=0,y=0,last=-1e4;
function cl(n){return Math.max(-1,Math.min(1,n))}
addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=hex.getBoundingClientRect();tx=cl((e.clientX-r.left-r.width/2)/(innerWidth/2));ty=cl((e.clientY-r.top-r.height/2)/(innerHeight/2));last=performance.now()});
function frame(t){
if(t-last>2500){tx=Math.cos(t/1700)*.55;ty=Math.sin(t/1700)*.4}
x+=(tx-x)*.07;y+=(ty-y)*.07;
hex.style.transform='rotateY('+x*18+'deg) rotateX('+(-y*18)+'deg)';
ext.forEach(function(u,i){var k=(ext.length-i)*7;u.setAttribute('transform','translate('+(-x*k)+' '+(-y*k)+')')});
bg.setAttribute('transform','translate('+(-x*28)+' '+(-y*28)+')');
v.setAttribute('transform','translate('+x*78+' '+y*78+')');
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
var order=['inicio','servicos','sistemas','portfolio','diferenciais','sobre','faq','contato','legal'],tabs=document.querySelectorAll('nav ul a'),tick=0;
function spy(){tick=0;var y=innerHeight*.45,cur=order[0];order.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=y)cur=id});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=order[order.length-1];if(cur==='sobre')cur='diferenciais';tabs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
function req(){if(!tick)tick=requestAnimationFrame(spy)}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);spy();
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var box=document.getElementById('code');
var L=[[['k','const'],['',' vortix = () => '],['f','ship'],['','();']],[['c','// sites · web apps · apps']],[['k','await'],['',' vortix.'],['f','build'],['','('],['s',"'seu-projeto'"],['',');']]];
var li=0,si=0,ci=0;
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function render(){var h='';for(var i=0;i<=li&&i<L.length;i++){h+=(i?'<br>':'')+'<b>'+(i+1)+'</b>';var segs=L[i];for(var j=0;j<segs.length;j++){if(i===li&&j>si)break;var t=(i===li&&j===si)?segs[j][1].slice(0,ci):segs[j][1];h+=segs[j][0]?'<span class="'+segs[j][0]+'">'+esc(t)+'</span>':esc(t)}}box.innerHTML=h+'<span class="cur"></span>'}
function tick(){if(li>=L.length)return;var seg=L[li][si];ci++;if(ci>seg[1].length){ci=0;si++;if(si>=L[li].length){si=0;li++;render();setTimeout(tick,li<L.length?380:0);return}}render();setTimeout(tick,ci===0?0:28+Math.random()*55)}
li=0;box.innerHTML='<b>1</b><span class="cur"></span>';setTimeout(tick,500);
})();
