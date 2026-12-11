const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script[^>]*src=[^>]*><\/script>/g,'');
const errs=[];
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
 w.Chart=function(){return {destroy(){},update(){}}};w.Chart.register=function(){};w.Chart.defaults={plugins:{}};w.ChartDataLabels={};
 w.HTMLCanvasElement.prototype.getContext=()=>({});
 w.addEventListener('error',e=>errs.push(e.message));}});
setTimeout(()=>{const d=dom.window.document;
 console.log('errors:',errs);
 console.log('semana atual card:',[...d.querySelectorAll('.qh')].map(x=>x.textContent.trim().slice(0,30)).slice(-3));
 console.log('rd-zt:',(d.getElementById('rd-zt')||{}).textContent&&d.getElementById('rd-zt').textContent.trim().slice(0,400));
 console.log('daygroup 30/11:',!!d.getElementById('dia-2026-11-30'));
 process.exit(0)},1500);
