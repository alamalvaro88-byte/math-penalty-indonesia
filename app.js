
const el=document.getElementById('kelas');
if(el){
 for(let i=1;i<=6;i++){
  const b=document.createElement('button');
  b.textContent='Kelas '+i;
  b.onclick=()=>location='game.html?kelas='+i;
  el.appendChild(b);
 }
}
