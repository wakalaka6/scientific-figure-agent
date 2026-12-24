(function(){var P=30,D=null,shown=false,q=function(s){return document.querySelectorAll(s)};
function draw(){var m=location.hash.match(/^#s=(\w+)-(desc|asc)&p=(\d+)$/);if(!m){if(shown)location.reload();return}
var box=document.getElementById('rows');if(!D){box.style.opacity=.4;fetch(document.body.dataset.src).then(function(r){return r.json()}).then(function(d){var g=document.body.dataset.g;D=d.filter(function(a){return g=='全部'||a.g==g});box.style.opacity=1;draw()}).catch(function(){box.style.opacity=1;alert('排序数据没加载出来，刷新再试')});return}
shown=true;var k=m[1],g=m[2]=='desc'?-1:1,p=+m[3],n=Math.ceil(D.length/P);
var A=D.slice().sort(function(a,b){var x=a.k[k],y=b.k[k];return x==null?(y==null?0:1):y==null?-1:g*(x-y)});
box.innerHTML=A.slice((p-1)*P,p*P).map(function(a){return a.h}).join('');
q('.sb a').forEach(function(a){a.className=a.dataset.s==k+'-'+m[2]?'on':''});
var h='第 ';for(var i=1;i<=n;i++)h+='<a class="'+(i==p?'on':'')+'" href="#s='+k+'-'+m[2]+'&p='+i+'">'+i+'</a>';q('.pg').forEach(function(e){e.innerHTML=h+' 页'});
if(draw.p&&draw.p!=location.hash)document.querySelector('.sb').scrollIntoView();draw.p=location.hash}
addEventListener('hashchange',draw);draw()})()