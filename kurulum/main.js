const {app,BrowserWindow,Menu,net,session}=require('electron'),path=require('path'),fs=require('fs');
app.setAppUserModelId('PortalDiyarlari');
// VSync ayarı: Electron bunu yalnızca açılışta uygulayabildiği için dosyada saklanır.
const ayar=path.join(app.getPath('userData'),'vsync.txt');
let vsync='1';try{if(fs.readFileSync(ayar,'utf8')==='0')vsync='0'}catch(e){}
if(vsync==='0'){app.commandLine.appendSwitch('disable-gpu-vsync');app.commandLine.appendSwitch('disable-frame-rate-limit')}
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
const w=new BrowserWindow({width:1280,height:720,title:'Portal Diyarlar\u0131',icon:path.join(__dirname,'simge.ico'),backgroundColor:'#000000'});
w.maximize();
w.webContents.on('console-message',(e,seviye,mesaj)=>{const r=/^PD_VSYNC:([01])$/.exec(e.message??mesaj);
if(!r||!w.webContents.getURL().startsWith('file:'))return;
try{fs.mkdirSync(path.dirname(ayar),{recursive:true});fs.writeFileSync(ayar,r[1])}catch(x){return}
session.defaultSession.flushStorageData();app.relaunch();app.quit()});
w.webContents.on('will-prevent-unload',e=>e.preventDefault());
const dosya=path.join(__dirname,'oyun.html');
acilis(w,dosya);
w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')w.setFullScreen(!w.isFullScreen());});});
app.on('window-all-closed',()=>app.quit());

// Açılışta yükleniyor ekranı gösterir, GitHub'daki son sürümü indirir, sonra oyunu açar.
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
async function acilis(w,dosya){
const sayfa="<meta charset=\"utf-8\"><style>body{margin:0;background:#0b0e24;overflow:hidden}canvas{width:100vw;height:100vh;object-fit:cover;image-rendering:pixelated}#d{position:fixed;left:0;right:0;bottom:6vh;text-align:center;font:bold 22px monospace;color:#ffe9b0;text-shadow:3px 3px #000}</style><canvas width=\"160\" height=\"90\"></canvas><p id=\"d\">G\u00fcncelleme aran\u0131yor...</p><script>\nconst k=document.querySelector('canvas').getContext('2d'),r=(c,x,y,w,h)=>{k.fillStyle=c;k.fillRect(x|0,y|0,w,h)};let t=0;\nsetInterval(()=>{t++;r('#0b0e24',0,0,160,90);r('#1b2050',0,34,160,56);for(let i=0;i<50;i++)if((i*7+t)%23)r('#cfd8ff',i*53%160,i*29%48,1,1);\nr('#fff2c0',128,10,9,9);for(let x=0;x<160;x+=2){const y=44+Math.abs((x+20)%70-35)*.5;r('#2e3560',x,y,2,40);if(y<50)r('#aab4e0',x,y,2,2)}\nr('#1f3d24',0,66,160,24);for(let i=0;i<12;i++){const x=i*15-4;if(x>55&&x<100)continue;for(let j=0;j<14;j+=2)r('#122a18',x-j/3,54+j,1+j/1.5,2)}\nfor(let i=0;i<64;i++){const a=i/64*6.283;r('#8a8378',79+Math.cos(a)*15,52+Math.sin(a)*17,4,4)}\nfor(let i=0;i<110;i++){const a=i*.45+t*.25,u=i/9;r(['#35c8ff','#8a4bff','#e8f8ff'][i%3],80+Math.cos(a)*u,53+Math.sin(a)*u*1.15,2,2)}\nfor(let i=0;i<12;i++)r(i==t%12?'#ffffff':i<t%12?'#f0cb2d':'#3a3040',44+i*6,74,5,4)},90);\nk.canvas.title='Portal Diyarlar\u0131';</script>";
let sonuc;
try{await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(sayfa));sonuc=await guncelle(dosya);
await w.webContents.executeJavaScript('document.getElementById("d").textContent='+JSON.stringify(sonuc));
await bekle(sonuc.startsWith('Güncellenemedi')?6000:1500);}catch(e){}
if(!w.isDestroyed())w.loadFile(dosya,{query:{vsync}});}
async function guncelle(dosya){try{
let dal='main';try{const q=await net.fetch('https://api.github.com/repos/xdarklord541x/portal-diyarlari/commits?path=oyun.html&per_page=1',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(q.ok)dal=(await q.json())[0].sha}catch(e){}
const r=await net.fetch('https://raw.githubusercontent.com/xdarklord541x/portal-diyarlari/'+dal+'/oyun.html?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(60000)});
if(!r.ok)return 'Güncellenemedi: GitHub hata '+r.status;
const s=await r.text();if(!s.trimEnd().endsWith('</html>'))return 'Güncellenemedi: dosya eksik indi';
if(s===fs.readFileSync(dosya,'utf8'))return 'Oyun güncel (GitHub ile aynı)';
fs.writeFileSync(dosya,s);return 'Yeni sürüm indirildi!';
}catch(e){return 'Güncellenemedi: '+e.message}}
