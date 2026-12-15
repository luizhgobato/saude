const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script[^>]*src=[^>]*><\/script>/g,'');
const errs=[];
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
 w.Chart=function(){return {destroy(){},update(){},resize(){}}};w.Chart.register=function(){};w.Chart.defaults={plugins:{}};w.ChartDataLabels={};
 w.HTMLCanvasElement.prototype.getContext=()=>({});
 w.addEventListener('error',e=>errs.push(e.message));}});
setTimeout(()=>{const d=dom.window.document;
 console.log('errors:',errs);
 console.log('KPIS:');[...d.querySelectorAll('#bd-kpis .kbox')].forEach(k=>console.log(' ',k.textContent.replace(/\s+/g,' ').trim()));
 console.log('SEMANAS:');[...d.querySelectorAll('#bd-weeks li.ex')].forEach(r=>console.log(' ',r.textContent.replace(/\s+/g,' ').trim()));
 d.querySelector('.tab[data-tab="balanco"]').click();
 console.log('pane active after click:',d.getElementById('tab-balanco').classList.contains('active'));
 process.exit(0)},1500);
