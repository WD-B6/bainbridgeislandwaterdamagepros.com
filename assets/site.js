(function(){
var b=document.querySelector('.burger'),m=document.getElementById('mnav');
if(!b||!m)return;
function setOpen(o){m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');}
b.addEventListener('click',function(){setOpen(m.hidden);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
window.addEventListener('resize',function(){if(window.innerWidth>900)setOpen(false);});
})();