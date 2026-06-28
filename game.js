
const p=new URLSearchParams(location.search);
const k=p.get('kelas')||1;
document.getElementById('judul').textContent='Kelas '+k;
fetch('data/kelas'+k+'.json').then(r=>r.json()).then(d=>{
 const q=d[0];
 soal.textContent=q.soal;
 q.opsi.forEach(o=>{
  const b=document.createElement('button');
  b.textContent=o;
  b.onclick=()=>alert(o===q.jawaban?'GOOOL!':'Ditangkap Kiper!');
  opsi.appendChild(b);
 });
});
