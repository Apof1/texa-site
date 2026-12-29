// Draws img/kart.jpg, the link preview. Everything that matters sits in the middle 630x630: WhatsApp crops the small preview to that square.
// Run with the site served on 127.0.0.1:8139 and puppeteer-core reachable: node src-ana/kart.mjs <out.jpg>
import p from 'puppeteer-core';
const U='http://127.0.0.1:8139/',b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--enable-gpu']}),s=await b.newPage();
// a very wide window keeps the page's own moon out of the picture; the cat gets a bigger one
await s.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await s.setViewport({width:3400,height:714});await s.goto(U+'index.html',{waitUntil:'networkidle0'});
await s.addStyleTag({content:'#ufuk .don,#ufuk .yay,#ibre,.kaydir,.bant{visibility:hidden}'});await new Promise(r=>setTimeout(r,1500));
const zemin=await s.screenshot({encoding:'base64',clip:{x:1100,y:0,width:1200,height:630}});
const KEDI=['..........k.k....','..........kkk....','.........kyky....','.........kkkk....','........kkkk.....','.......kkkkk.....','......kkkkkk.....','..k..kkkkkkk.....','...kkkkkkkkkk....'];
const px=KEDI.map((r,j)=>[...r].map((h,i)=>h==='.'?'':`<rect x="${i}" y="${j}" width="1.03" height="1.03" fill="${h==='y'?'#ffc53d':'#07080d'}"/>`).join('')).join('');
await s.setViewport({width:1200,height:630});await s.goto(U+'404.html');
await s.evaluate(async(px,z)=>{document.head.innerHTML=`<style>@font-face{font-family:UfukAd;src:url(/font/ufuk-ad.woff2)}*{margin:0;box-sizing:border-box}body{display:block;width:1200px;height:630px;overflow:hidden;position:relative;background:#040612}
.z{position:absolute;inset:0}.kes{position:absolute;inset:0 0 auto;height:329px;overflow:hidden}
.ay{position:absolute;left:404px;top:44px;width:392px;height:392px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgb(150 88 40/.3) 0 9%,transparent 10%),radial-gradient(circle at 21% 52%,rgb(150 88 40/.26) 0 6%,transparent 7%),radial-gradient(circle at 74% 24%,rgb(150 88 40/.2) 0 5%,transparent 6%),radial-gradient(circle at 40% 14%,rgb(150 88 40/.2) 0 4%,transparent 5%),linear-gradient(#ffe3ad,#ffc365 60%,#f09a45);box-shadow:0 0 60px 12px rgb(255 180 90/.45),0 0 190px 70px rgb(255 150 90/.28)}
.yan{position:absolute;inset:329px 0 0;background:radial-gradient(ellipse 330px 260px at 50% 0,rgb(255 176 92/.34),transparent),linear-gradient(rgb(6 8 20/.1),rgb(4 6 18/.62) 40%)}
svg{position:absolute;left:378px;top:105px;width:425px;height:225px}
h1{position:absolute;inset:366px 0 auto;text-align:center;font:700 114px/.9 UfukAd;letter-spacing:-.012em;color:#fff;text-transform:uppercase;text-shadow:0 2px 26px rgb(2 4 14/.9)}</style>`;
document.body.innerHTML=`<img class="z" src="data:image/png;base64,${z}"><div class="kes"><div class="ay"></div></div><div class="yan"></div><svg viewBox="0 0 17 9" shape-rendering="crispEdges">${px}</svg><h1>Abdullah<br>Tambaş</h1>`;
await document.querySelector('.z').decode();await document.fonts.load('700 100px UfukAd')},px,zemin);
await new Promise(r=>setTimeout(r,300));await s.screenshot({path:process.argv[2],type:'jpeg',quality:88});await b.close();
