// Draws img/kart.jpg, the link preview: the real first screen, with the camera a step back so the name sits in the middle 630x630.
// WhatsApp crops the small preview to that square.
// Run with the site served on 127.0.0.1:8141 and puppeteer-core reachable: node src-ana/kart.mjs <out.jpg> [place]
import p from 'puppeteer-core';
const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars']}),s=await b.newPage();
await s.setViewport({width:1200,height:630,deviceScaleFactor:2});await s.setRequestInterception(true);
s.on('request',async r=>{if(!r.url().includes('/ana.js'))return r.continue();const t=await(await fetch(r.url())).text(),y=t.replace(/(const uzak=W=>W<760\?[\d.]+:)[\d.]+;/,'$11.16;');if(y===t)throw Error('camera distance not found in ana.js');r.respond({contentType:'text/javascript',body:y})});
await s.goto('http://127.0.0.1:8141/?yer='+(process.argv[3]||'erciyes'));await s.addStyleTag({content:'.kesit,.konum,.kaydir,#bar,#not{visibility:hidden!important}'});
await s.waitForFunction(()=>+document.querySelector('.konum').style.opacity>.98,{timeout:15000});await new Promise(r=>setTimeout(r,2200));
await s.screenshot({path:process.argv[2],type:'jpeg',quality:90});await b.close();
