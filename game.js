_y('Yükleniyor: 01-veri');
const BALIKLAR=[
{ad:'Sardalya',fiyat:5,sans:0.50,min:0,boy:0.45,yuk:0.26,kalin:0.20,renk:0x6f8fb0,renk2:0xeef3f7,ozel:'',not:'Sürü halinde yüzen küçük gümüş balık.'},
{ad:'Hamsi',fiyat:8,sans:0.40,min:0,boy:0.40,yuk:0.20,kalin:0.17,renk:0x5b7f8f,renk2:0xe6eef0,ozel:'',not:'Karadeniz\'in ufak ama bereketli balığı.'},
{ad:'Çipura',fiyat:25,sans:0.25,min:1,boy:0.70,yuk:0.42,kalin:0.22,renk:0x9aa3a8,renk2:0xf2e9d0,ozel:'',not:'Alnında altın bir leke taşır.'},
{ad:'Levrek',fiyat:40,sans:0.18,min:1,boy:0.85,yuk:0.30,kalin:0.22,renk:0x7d8b93,renk2:0xe8ecee,ozel:'',not:'Hızlı ve açgözlü bir avcı.'},
{ad:'Lüfer',fiyat:80,sans:0.10,min:2,boy:1.00,yuk:0.32,kalin:0.24,renk:0x2f5d7c,renk2:0xdbe6ee,ozel:'',not:'Sonbaharın efsanevi balığı, çok güçlü çeker.'},
{ad:'Orfoz',fiyat:150,sans:0.06,min:2,boy:1.20,yuk:0.55,kalin:0.40,renk:0x7a5230,renk2:0xc8a070,ozel:'benekli',not:'Kayalıkların iri ve inatçı sakini.'},
{ad:'Kılıç Balığı',fiyat:400,sans:0.03,min:3,boy:2.20,yuk:0.30,kalin:0.28,renk:0x2c4a6a,renk2:0xcfd9e2,ozel:'kilic',not:'Uzun kılıcıyla denizin şövalyesi.'},
{ad:'Mavi Yüzgeçli Ton',fiyat:1000,sans:0.01,min:3,boy:2.00,yuk:0.40,kalin:0.36,renk:0x15305f,renk2:0xd6dde6,ozel:'ton',not:'Okyanusun en değerli balığı.'},
{ad:'Mercan Balığı',fiyat:60,sans:0.30,min:0,boy:0.60,yuk:0.50,kalin:0.20,renk:0xff7a3d,renk2:0xffe08a,ozel:'seritli',ada:'palmiye',not:'Sadece Palmiye Adası\'nın sığ resiflerinde yaşar.'},
{ad:'Barbunya',fiyat:35,sans:0.30,min:0,boy:0.55,yuk:0.28,kalin:0.20,renk:0xe0584f,renk2:0xf7d7c4,ozel:'',ada:'kayalik',not:'Kayalık kıyıların kırmızı lezzeti.'},
{ad:'Dil Balığı',fiyat:70,sans:0.22,min:1,boy:0.80,yuk:0.16,kalin:0.42,renk:0xb89c7a,renk2:0xe9dcc6,ozel:'yassi',ada:'buzul',not:'Buzul Adası çevresinin soğuk sularında yaşar.'},
{ad:'Fener Balığı',fiyat:300,sans:0.07,min:2,boy:0.90,yuk:0.55,kalin:0.50,renk:0x2a2038,renk2:0x6a5a88,ozel:'fener',ada:'korsan',gece:true,not:'Korsan Adası açıklarında, özellikle geceleri çıkar.'}
];
function nadirlik(b){return b.sans>=0.25?0:(b.sans>=0.10?1:(b.sans>=0.04?2:3));}
const NADIR_AD=['Yaygın','Seyrek','Nadir','Efsane'];
const NADIR_RENK=['#cfd8dc','#4fc3f7','#ce93d8','#ffd54f'];
const YEMLER=[
{ad:'Ekmek',fiyat:0,renk:'#e8c98a'},
{ad:'Solucan',fiyat:10,renk:'#c47a7a'},
{ad:'Karides',fiyat:40,renk:'#ff9a7a'},
{ad:'Canlı Yem',fiyat:150,renk:'#8fd3ff'}
];
const OLTALAR=[
{id:'bambu',ad:'Bambu Olta',fiyat:0,bonus:0,bekle:6,pencere:1.5,renk:0xc9a227,renk2:0x7a5a1a,makara:0x8d8d8d,ozel:'bambu',satan:'liman',not:'Eski ama güvenilir. Başlangıç oltası.'},
{id:'fiber',ad:'Fiber Olta',fiyat:300,bonus:0.15,bekle:5,pencere:1.7,renk:0xf2f2f2,renk2:0x1e88e5,makara:0x1565c0,ozel:'fiber',satan:'liman',not:'Hafif ve dayanıklı, nadir balığa şans verir.'},
{id:'karbon',ad:'Karbon Olta',fiyat:1500,bonus:0.30,bekle:4,pencere:1.9,renk:0x222222,renk2:0xe53935,makara:0xb0b0b0,ozel:'karbon',satan:'liman',not:'Profesyonellerin tercihi.'},
{id:'mercan',ad:'Mercan Olta',fiyat:1200,bonus:0.24,bekle:3,pencere:2.0,renk:0xff8fa3,renk2:0xffffff,makara:0xffd54f,ozel:'mercan',satan:'palmiye',not:'Isırmayı çok çabuk getirir, tropik sularda şanslıdır.'},
{id:'dede',ad:'Taşkın Dede Oltası',fiyat:2000,bonus:0.30,bekle:4,pencere:2.8,renk:0x6d4c41,renk2:0x7cb342,makara:0xc0a060,ozel:'dede',satan:'kayalik',not:'Balığı çekmek için çok uzun süre tanır, kaçırmak zor.'},
{id:'buz',ad:'Buz Kristal Olta',fiyat:4500,bonus:0.42,bekle:3,pencere:2.0,renk:0xaee6ff,renk2:0xffffff,makara:0x4fc3f7,ozel:'buz',satan:'buzul',kilit:1,not:'Donmuş kristalden yapılmış. Nadir balıkları kendine çeker.'},
{id:'korsan',ad:'Korsan Zıpkın Olta',fiyat:9000,bonus:0.58,bekle:2.2,pencere:2.2,renk:0x1b1b1b,renk2:0xffc107,makara:0xffc107,ozel:'korsan',satan:'korsan',kilit:2,not:'Efsane balıkların en büyük düşmanı.'}
];
const MP=(function(){try{return sessionStorage.getItem('balikci_mp')==='1';}catch(e){return false;}})();
let yolcu=null,yawSakla=0;
const TEKNELER=[
{id:'sandal',ad:'Küçük Sandal',fiyat:0,hiz:6,stil:'sandal',satan:'liman',not:'Sade ahşap sandal. Yavaş ama sevimli.'},
{id:'motor',ad:'Motorlu Tekne',fiyat:800,hiz:12,stil:'motor',satan:'liman',not:'Kabinli ve motorlu, iki kat hızlı.'},
{id:'gemi',ad:'Balıkçı Gemisi',fiyat:4000,hiz:18,stil:'gemi',kap:3,satan:'liman',not:'Direkli, vinçli gerçek bir balıkçı gemisi.'},
{id:'bot',ad:'Hızlı Bot',fiyat:3200,hiz:26,stil:'bot',satan:'kayalik',not:'Çok hızlı! Adalar arası yolculuk için ideal.'},
{id:'buzkiran',ad:'Buz Kıran',fiyat:7500,hiz:20,stil:'buzkiran',kap:3,sabit:true,satan:'buzul',kilit:1,not:'Çelik gövde: dalgada neredeyse hiç sallanmaz, çok sağlam.'},
{id:'korsangemi',ad:'Korsan Gemisi',fiyat:14000,hiz:24,stil:'korsan',kap:4,sabit:true,satan:'korsan',kilit:2,not:'Kara yelkenli efsane gemi. Sağlam ve hızlı.'},
{id:'jetski',ad:'Jet Ski',fiyat:5200,hiz:34,stil:'jetski',jet:true,kap:2,satan:'palmiye',not:'Çok hızlı ve iki kişilik! Arkana bir arkadaşını bindir. Üstünde balık tutulmaz.'}
];
TEKNELER.forEach(t=>{t.kap=t.kap||2;});
const ADALAR=[
{id:'liman',ad:'Yuva Limanı',cx:0,cz:-140,rx:96,rz:60,h:15,tema:'liman'},
{id:'palmiye',ad:'Palmiye Adası',cx:-310,cz:-20,rx:62,rz:48,h:7,tema:'tropik',dukkan:'MERCAN PAZARI'},
{id:'kayalik',ad:'Kayalık Ada',cx:330,cz:-80,rx:70,rz:46,h:12,tema:'kayalik',dukkan:'DEDE BALIKÇILIK'},
{id:'buzul',ad:'Buzul Adası',cx:40,cz:430,rx:70,rz:52,h:9,dir:-1,tema:'buzul',dukkan:'BUZ BALIK DEPOSU'},
{id:'korsan',ad:'Korsan Adası',cx:-430,cz:380,rx:64,rz:50,h:11,dir:-1,tema:'korsan',dukkan:'KORSAN PAZARI'}
];
if(MP){
const P={palmiye:[340,-300,1,76,54],kayalik:[-350,-290,1,66,50],buzul:[-330,300,-1,78,58],korsan:[380,330,-1,70,54]};
ADALAR.forEach(a=>{const p=P[a.id];if(p){a.cx=p[0];a.cz=p[1];a.dir=p[2];a.rx=p[3];a.rz=p[4];}});
}
ADALAR.forEach(a=>{a.dir=a.dir||1;a.sz=a.cz+a.rz*a.dir;});
const DUNYA_R=800;   // dünya sınırı (±)
const TUCCARLAR=[
{id:'liman',ad:'Kaptan Reşit',unvan:'Liman Müdürü',ada:'liman',tx:2.4,tz:-70.2,renk:0x1e5fa8,sapka:'kaptan',ten:0xf1c9a0,sevdigi:'Sardalya',
selam:'Hoş geldin evlat! Denizin hali nasıl bugün?',
gorevler:[
{balik:'Sardalya',adet:2,odul:30,soz:'Bana 2 sardalya getir, akşam yemeği olacak.'},
{balik:'Hamsi',adet:3,odul:50,soz:'Ailem hamsi tavası istiyor. 3 hamsi getirir misin?'},
{balik:'Levrek',adet:1,odul:130,soz:'Müşterim özel bir levrek istedi. 1 levrek getir.'},
{balik:'Lüfer',adet:1,odul:220,soz:'Belediye başkanı lüfer istiyor! 1 lüfer yakala.'},
{balik:'Orfoz',adet:1,odul:450,soz:'Büyük bir orfoz lazım, festival için. Yakalarsan çok iyi ödersin.'}
]},
{id:'palmiye',ad:'Mercan Hanım',unvan:'Resif Tüccarı',ada:'palmiye',renk:0xe8478a,sapka:'hasir',ten:0xc98e63,sevdigi:'Mercan Balığı',
selam:'Aloha gezgin! Burada güneş de balık da bol.',
gorevler:[
{balik:'Çipura',adet:2,odul:110,soz:'Sofram için 2 çipura lazım. Sana adadan birkaç hediye de veririm.'},
{balik:'Mercan Balığı',adet:1,odul:160,soz:'Resiflerimizin gözbebeği mercan balığını hiç yakaladın mı? 1 tane getir.'},
{balik:'Mercan Balığı',adet:3,odul:420,soz:'Turistler mercan balığına bayılıyor. 3 tane getirirsen cebin dolar.'},
{balik:'Kılıç Balığı',adet:1,odul:950,soz:'Dev bir kılıç balığı hayalim. Getirebilirsen ömür boyu minnettar kalırım.'}
]},
{id:'kayalik',ad:'Taşkın Dede',unvan:'Yaşlı Balıkçı',ada:'kayalik',renk:0x6a7a4a,sapka:'kurk',ten:0xe3b992,sevdigi:'Barbunya',
selam:'Hmm, yeni biri. Otur evlat, bir çay iç, sonra konuşuruz.',
gorevler:[
{balik:'Barbunya',adet:3,odul:170,soz:'Kayalıkların barbunyası eskisi gibi değil. 3 tane getir de tadına bakayım.'},
{balik:'Orfoz',adet:1,odul:430,soz:'Gençliğimde dev orfozlar tutardım. Sen de 1 orfoz tutabilir misin?'},
{balik:'Lüfer',adet:2,odul:400,soz:'Torunlarım lüfer istiyor. 2 lüfer getir.'}
]},
{id:'buzul',ad:'Buz Ustası Nils',unvan:'Kuzeyli Tüccar',ada:'buzul',renk:0x2a70c0,sapka:'kapusonlu',ten:0xf3d3b8,sevdigi:'Dil Balığı',
selam:'Brrr! Seni buralarda görmek güzel. Kürkünü sıkı sar!',
gorevler:[
{balik:'Dil Balığı',adet:2,odul:320,soz:'Soğuk sularda dil balığı çıkar. 2 tane getir, sıcak bir çorba hazırlayacağım.'},
{balik:'Kılıç Balığı',adet:1,odul:1250,soz:'Kış festivali için kılıç balığı arıyorum. 1 tane getir.'},
{balik:'Mavi Yüzgeçli Ton',adet:1,odul:3600,soz:'Sadece 1 tane mavi yüzgeçli ton... Bu iş için hayatımı verirdim.'}
]},
{id:'korsan',ad:'Korsan Barbaros',unvan:'Gece Pazarı Sahibi',ada:'korsan',renk:0x7a1f1f,sapka:'korsan',ten:0xd9a47a,sevdigi:'Fener Balığı',
selam:'Yarr! Cesur bir balıkçı mısın yoksa kaybolmuş bir martı mı?',
gorevler:[
{balik:'Fener Balığı',adet:2,odul:850,soz:'Geceleri parlayan fener balığından 2 tane getir, hazine haritası gösteririm!'},
{balik:'Fener Balığı',adet:3,odul:1500,soz:'Mürettebat aç ve karanlıktan korkuyor. 3 fener balığı daha getir!'},
{balik:'Mavi Yüzgeçli Ton',adet:1,odul:4200,soz:'Mavi yüzgeçli ton! Onu getirirsen bir hazine senin.'}
]}
];
const TUCCAR={};TUCCARLAR.forEach(t=>{TUCCAR[t.id]=t;});
TUCCARLAR.forEach(t=>{
const a=ADALAR.find(x=>x.id===t.ada);t.tx=a.cx+2.4;t.tz=a.sz+a.dir*9.8;
});
const D0={para:50,yemler:[20,0,0,0],yemSecili:0,olta:0,tekne:0,sahipOlta:[0],sahipTekne:[0],sepet:[],zaman:9,gorev:{},yakalanan:{},adaKesif:{liman:true},sis:'',basarim:{},stat:{gece:0,yuz:0}};
let D=JSON.parse(JSON.stringify(D0));
let KEY='balikci';
function Dyukle(key){
KEY=key;D=JSON.parse(JSON.stringify(D0));
try{
const k=localStorage.getItem(key);
if(k){
const p=JSON.parse(k);
Object.assign(D,p);
if(!Array.isArray(p.sahipOlta)){D.sahipOlta=[];for(let i=0;i<=(p.olta||0);i++)D.sahipOlta.push(i);}
if(!Array.isArray(p.sahipTekne)){D.sahipTekne=[];for(let i=0;i<=(p.tekne||0);i++)D.sahipTekne.push(i);}
}
}catch(e){}
if(typeof D.zaman!=='number')D.zaman=9;
if(!D.gorev)D.gorev={};
if(!D.basarim)D.basarim={};
if(!D.stat)D.stat={gece:0,yuz:0};
if(!D.yakalanan)D.yakalanan={};
if(!D.adaKesif)D.adaKesif={liman:true};
if(!Array.isArray(D.sepet))D.sepet=[];
if(!OLTALAR[D.olta])D.olta=0;
if(!TEKNELER[D.tekne])D.tekne=0;
}
let zaman=D.zaman;
let sisKirli=false;
let basladi=false,duraklat=false;
function kaydet(){
if(!basladi)return;
try{
D.zaman=zaman;
D.poz={tx:tekneOwn.position.x,tz:tekneOwn.position.z,tyaw:(yolcu?yawSakla:tekneYaw),yer:(yer==='yuz'?'tekne':yer),kx:kx,kz:kz,yaw:oyuncu.yaw};
if(sisKirli&&typeof sisDosya==='function'){D.sis=sisDosya();sisKirli=false;}
D.son=Date.now();localStorage.setItem(KEY,JSON.stringify(D));
}catch(e){}
}
setInterval(kaydet,15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)kaydet();});
_y('Yükleniyor: 14-ses');
const AY={ses:0.8,sfx:1,muzik:0.5,kalite:'orta',golge:true,coz:1,oto:true,fps:false};
const ilkAyar=!localStorage.getItem('balikci_ayar');
try{Object.assign(AY,JSON.parse(localStorage.getItem('balikci_ayar')||'{}'));}catch(e){}
if(ilkAyar&&((navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=2))AY.kalite='dusuk';
let dinK=1;
function ayarKaydet(){try{localStorage.setItem('balikci_ayar',JSON.stringify(AY));}catch(e){}}
const SES={ctx:null,ana:null,sfx:null,amb:null,mus:null,gur:null,motor:null,dalga:null,muzikT:2,kusT:6,adimT:0,tehT:0,kurekT:0,celT:0};
function sesBaslat(){
if(SES.ctx){try{if(SES.ctx.state==='suspended')SES.ctx.resume();}catch(e){}return;}
try{
const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
const c=new C();SES.ctx=c;
SES.ana=c.createGain();SES.ana.connect(c.destination);
SES.sfx=c.createGain();SES.sfx.connect(SES.ana);
SES.amb=c.createGain();SES.amb.connect(SES.ana);
SES.mus=c.createGain();SES.mus.connect(SES.ana);
const dl=c.createDelay(1.0);dl.delayTime.value=0.38;const fb=c.createGain();fb.gain.value=0.38;
SES.mus.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(SES.ana);
const n=c.sampleRate*2,buf=c.createBuffer(1,n,c.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
SES.gur=buf;
sesVolGuncelle();ortamKur();motorKur();
if(c.state==='suspended')c.resume();
}catch(e){SES.ctx=null;}
}
function sesVolGuncelle(){
if(!SES.ctx)return;const t=SES.ctx.currentTime;
SES.ana.gain.setTargetAtTime(AY.ses,t,0.05);SES.sfx.gain.setTargetAtTime(AY.sfx,t,0.05);
SES.mus.gain.setTargetAtTime(AY.muzik,t,0.05);SES.amb.gain.setTargetAtTime(AY.muzik,t,0.05);
}
function gur(sure,tip,f1,f2,vol,at,gec,hedef){
const c=SES.ctx;if(!c)return;const t0=c.currentTime+(gec||0);
const s=c.createBufferSource();s.buffer=SES.gur;
const f=c.createBiquadFilter();f.type=tip;f.frequency.setValueAtTime(f1,t0);f.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+sure);f.Q.value=0.9;
const g=c.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(vol,t0+(at||0.01));g.gain.exponentialRampToValueAtTime(0.0001,t0+sure);
s.connect(f);f.connect(g);g.connect(hedef||SES.sfx);s.start(t0,Math.random());s.stop(t0+sure+0.05);
}
function ton(f1,f2,sure,tip,vol,gec,hedef,at){
const c=SES.ctx;if(!c)return;const t0=c.currentTime+(gec||0);
const o=c.createOscillator();o.type=tip||'sine';o.frequency.setValueAtTime(f1,t0);
if(f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+sure);
const g=c.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(vol,t0+(at||0.01));g.gain.exponentialRampToValueAtTime(0.0001,t0+sure);
o.connect(g);g.connect(hedef||SES.sfx);o.start(t0);o.stop(t0+sure+0.05);
}
const NOTA=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784];
function sesTik(){ton(900,700,0.06,'square',0.08);}
function sesAdim(tip){
const r=Math.random();
if(tip==='guverte'){gur(0.1,'lowpass',380+r*80,150,0.35);ton(110,70,0.09,'sine',0.25);}
else if(tip==='ev'){gur(0.08,'lowpass',600+r*100,250,0.22);ton(140,90,0.07,'sine',0.12);}
else{gur(0.07,'bandpass',700+r*200,300,0.3);ton(120+r*30,70,0.08,'sine',0.28);}
}
function sesYuz(){gur(0.55,'bandpass',420,900,0.28,0.2);gur(0.3,'highpass',1500,500,0.08,0.05,0.15);}
function sesSicra(buyuk){gur(buyuk?0.9:0.45,'bandpass',buyuk?900:1400,buyuk?250:500,buyuk?0.7:0.35,0.02);if(buyuk)ton(160,50,0.5,'sine',0.35);}
function sesZipla(){ton(240,480,0.12,'sine',0.18);gur(0.08,'highpass',1500,800,0.06);}
function sesIn(y){sesAdim(y==='kara'?'tahta':(y==='ev'?'ev':'guverte'));ton(90,50,0.12,'sine',0.3);}
function sesKapi(){ton(110,190,0.5,'sawtooth',0.07,0,null,0.08);gur(0.4,'bandpass',300,500,0.1,0.1);ton(80,60,0.12,'square',0.1,0.5);}
function sesUyu(){[392,330,262,196].forEach((f,i)=>ton(f,f,1.4,'sine',0.14,i*0.55,SES.mus||null,0.2));}
function sesUyan(){[262,330,392,523].forEach((f,i)=>ton(f,f,0.7,'triangle',0.14,i*0.18));}
function sesAt(){gur(0.35,'highpass',500,4000,0.22,0.1);ton(1800,2600,0.2,'sine',0.04);}
function sesSuya(){gur(0.3,'bandpass',1300,600,0.3);ton(500,200,0.12,'sine',0.15);}
function sesIsirma(){ton(700,500,0.08,'sine',0.25);ton(700,500,0.08,'sine',0.25,0.12);for(let i=0;i<5;i++)ton(1500,1100,0.03,'square',0.04,0.1+i*0.06);}
function sesMakara(){for(let i=0;i<14;i++)ton(1900+(i%2)*200,1500,0.025,'square',0.05,i*0.045);}
function sesKacti(){ton(420,200,0.35,'triangle',0.2);}
function sesBalik(sev){
sesSicra(sev>=1);
const arp=[[0,2],[0,2,4],[0,2,4,5],[0,2,4,5,7,8]][sev];
arp.forEach((n,i)=>ton(NOTA[n]*2,NOTA[n]*2,0.4,'triangle',0.12,0.25+i*0.09));
if(sev>=2)for(let i=0;i<10;i++)ton(2400+Math.random()*2000,3000,0.1,'sine',0.04,0.3+i*0.07);
if(sev>=3){[392,494,587,784].forEach(f=>ton(f,f,1.4,'sawtooth',0.05,1.0,null,0.1));}
}
function sesIsir(){gur(0.5,'lowpass',900,150,0.8,0.01);ton(110,35,0.6,'sawtooth',0.35);ton(900,300,0.2,'square',0.1);}
function sesBayil(){ton(400,60,1.6,'sine',0.3);gur(1.2,'lowpass',500,80,0.3);}
function sesTirman(){sesSicra(false);ton(160,260,0.25,'triangle',0.15,0.1);gur(0.15,'lowpass',500,200,0.3,0.01,0.25);}
function sesTehlike(d){
if(!SES.ctx)return;
ton(55,52,0.35,'sine',0.3*Math.min(1,1.3-d/30));ton(58,55,0.3,'sine',0.3*Math.min(1,1.3-d/30),0.32);
}
function sesPara(n){const k=Math.min(6,1+Math.floor((n||1)/150));for(let i=0;i<k;i++){ton(1318,1318,0.25,'sine',0.1,i*0.07);ton(1760,1760,0.3,'sine',0.08,0.05+i*0.07);}}
function sesAl(){ton(880,880,0.12,'square',0.07);ton(1320,1320,0.25,'square',0.07,0.1);sesPara(1);}
function sesGorev(){[523,659,784,1046].forEach((f,i)=>ton(f,f,0.5,'triangle',0.14,i*0.12));sesPara(300);}
function sesKesif(){[392,494,587,784,988,1174].forEach((f,i)=>ton(f,f,1.0,'sine',0.13,i*0.16,SES.sfx,0.05));}
function sesKonus(){for(let i=0;i<4;i++)ton(180+Math.random()*120,200+Math.random()*100,0.09,'square',0.05,i*0.1);}
function sesCarpma(){ton(90,45,0.4,'sine',0.4);gur(0.35,'lowpass',400,100,0.4);ton(140,100,0.3,'sawtooth',0.05,0.05);}
function sesBorna(){ton(196,196,0.9,'sawtooth',0.07,0,null,0.06);ton(247,247,0.9,'sawtooth',0.06,0,null,0.06);}
function ortamKur(){
const c=SES.ctx;
const s=c.createBufferSource();s.buffer=SES.gur;s.loop=true;
const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=520;
const g=c.createGain();g.gain.value=0.16;
const lfo=c.createOscillator();lfo.frequency.value=0.09;const lg=c.createGain();lg.gain.value=0.09;lfo.connect(lg);lg.connect(g.gain);
s.connect(f);f.connect(g);g.connect(SES.amb);s.start();lfo.start();
SES.dalga=g;
const r=c.createBufferSource();r.buffer=SES.gur;r.loop=true;
const rf=c.createBiquadFilter();rf.type='highpass';rf.frequency.value=1500;
const rg=c.createGain();rg.gain.value=0;r.connect(rf);rf.connect(rg);rg.connect(SES.amb);r.start();SES.yag=rg;
const w=c.createBufferSource();w.buffer=SES.gur;w.loop=true;
const wf=c.createBiquadFilter();wf.type='bandpass';wf.frequency.value=360;wf.Q.value=0.6;
const wl=c.createOscillator();wl.frequency.value=0.2;const wlg=c.createGain();wlg.gain.value=140;wl.connect(wlg);wlg.connect(wf.frequency);
const wg=c.createGain();wg.gain.value=0;w.connect(wf);wf.connect(wg);wg.connect(SES.amb);w.start();wl.start();SES.ruz=wg;
}
function sesGok(gec){gur(2.6,'lowpass',320,40,0.9,0.08,gec);ton(62,26,2.2,'sine',0.7,gec);gur(0.6,'bandpass',900,200,0.4,0.01,gec);}
function motorSok(){
const m=SES.motor;if(!m)return;
try{m.g.disconnect();m.dur.forEach(o=>{try{o.stop();}catch(e){}});}catch(e){}
SES.motor=null;
}
function motorKur(idx){
const c=SES.ctx;if(!c)return;
motorSok();
const stil=TEKNELER[idx===undefined?tekIdx():idx].stil;
const g=c.createGain();g.gain.value=0;g.connect(SES.sfx);
const dur=[];
const O=(tip,f)=>{const o=c.createOscillator();o.type=tip;o.frequency.value=f;dur.push(o);return o;};
const N=()=>{const s=c.createBufferSource();s.buffer=SES.gur;s.loop=true;dur.push(s);return s;};
const F=(tip,f)=>{const x=c.createBiquadFilter();x.type=tip;x.frequency.value=f;return x;};
const m={g:g,dur:dur,stil:stil,fn:function(){},zaman:0};
if(stil==='motor'){
const o=O('square',48),lf=F('lowpass',420),am=c.createGain();am.gain.value=0.5;
const lfo=O('sine',9),lg=c.createGain();lg.gain.value=0.5;lfo.connect(lg);lg.connect(am.gain);
o.connect(lf);lf.connect(am);am.connect(g);
m.fn=function(h){const t=c.currentTime;o.frequency.setTargetAtTime(40+h*55,t,0.1);lfo.frequency.setTargetAtTime(8+h*9,t,0.1);lf.frequency.setTargetAtTime(380+h*500,t,0.1);m.vol=0.16+0.1*h;};
} else if(stil==='gemi'){
const o1=O('sawtooth',36),o2=O('sawtooth',72.5),lf=F('lowpass',170),am=c.createGain();am.gain.value=0.6;
const lfo=O('sine',3),lg=c.createGain();lg.gain.value=0.4;lfo.connect(lg);lg.connect(am.gain);
o1.connect(lf);o2.connect(lf);lf.connect(am);am.connect(g);
m.fn=function(h){const t=c.currentTime;o1.frequency.setTargetAtTime(32+h*10,t,0.2);o2.frequency.setTargetAtTime(64+h*20,t,0.2);lfo.frequency.setTargetAtTime(2.5+h*3,t,0.2);lf.frequency.setTargetAtTime(150+h*160,t,0.2);m.vol=0.26+0.1*h;};
} else if(stil==='bot'){
const o=O('sawtooth',90),lf=F('bandpass',800),ns=N(),hf=F('highpass',2500),ng=c.createGain();ng.gain.value=0.2;
o.connect(lf);lf.connect(g);ns.connect(hf);hf.connect(ng);ng.connect(g);
m.fn=function(h){const t=c.currentTime;o.frequency.setTargetAtTime(80+h*260,t,0.12);lf.frequency.setTargetAtTime(700+h*1200,t,0.12);ng.gain.setTargetAtTime(0.05+h*0.35,t,0.2);m.vol=0.18;};
} else if(stil==='jetski'){
const o=O('sawtooth',130),lf=F('bandpass',1100),ns=N(),hf=F('highpass',3000),ng=c.createGain();ng.gain.value=0.2;
o.connect(lf);lf.connect(g);ns.connect(hf);hf.connect(ng);ng.connect(g);
m.fn=function(h){const t=c.currentTime;o.frequency.setTargetAtTime(110+h*380,t,0.1);lf.frequency.setTargetAtTime(900+h*1700,t,0.1);ng.gain.setTargetAtTime(0.06+h*0.4,t,0.15);m.vol=0.2;};
} else if(stil==='buzkiran'){
const o1=O('square',28),o2=O('sawtooth',56),lf=F('lowpass',130);
o1.connect(lf);o2.connect(lf);lf.connect(g);
m.fn=function(h,dt){const t=c.currentTime;o1.frequency.setTargetAtTime(26+h*14,t,0.2);o2.frequency.setTargetAtTime(52+h*26,t,0.2);m.vol=0.3;
if(h>0.15){m.zaman-=dt;if(m.zaman<=0){m.zaman=1.5+Math.random()*2.5;gur(0.3,'highpass',3500,900,0.35);ton(1400,700,0.15,'square',0.05,0.02);ton(90,50,0.4,'sine',0.25,0.05);}}};
} else if(stil==='korsan'){
const ns=N(),bp=F('bandpass',450),wl=O('sine',0.13),wg=c.createGain();wg.gain.value=260;wl.connect(wg);wg.connect(bp.frequency);
const wgg=c.createGain();wgg.gain.value=0.45;ns.connect(bp);bp.connect(wgg);wgg.connect(g);
const cr=O('sawtooth',170),cf=F('bandpass',320),cg=c.createGain();cg.gain.value=0.05;const vib=O('sine',0.5),vg=c.createGain();vg.gain.value=25;vib.connect(vg);vg.connect(cr.frequency);
cr.connect(cf);cf.connect(cg);cg.connect(g);
m.fn=function(h,dt){m.vol=0.12+0.2*h;if(h>0.1){m.zaman-=dt;if(m.zaman<=0){m.zaman=2+Math.random()*3;gur(0.5,'lowpass',700,150,0.22);}}};
} else {
m.fn=function(h,dt){m.vol=0;if(h>0.08){m.zaman-=dt;if(m.zaman<=0){m.zaman=1.5-h*0.7;gur(0.35,'bandpass',900,350,0.3,0.05);ton(150,110,0.25,'triangle',0.04,0.1);gur(0.2,'bandpass',600,300,0.12,0.02,0.45);}}};
}
dur.forEach(o=>o.start());
SES.motor=m;
}
function sesMotorKapa(){if(SES.motor&&SES.ctx)SES.motor.g.gain.setTargetAtTime(0,SES.ctx.currentTime,0.1);}
let _oncekiHiz=0;
function sesGuncelle(dt,t,h){
const c=SES.ctx;if(!c)return;
const m=SES.motor;
if(m){
m.fn(h,dt);
const ic=yer==='ev',su=yer==='yuz';
const hedef=(su||!basladi)?0:(m.vol||0)*Math.min(1,h*2.2)*(ic?0.15:(yer==='tekne'?1:0.55));
m.g.gain.setTargetAtTime(hedef,c.currentTime,0.15);
if(basladi&&tekIdx()===2&&_oncekiHiz<0.5&&h*18>0.5&&yer==='tekne'&&mod==='surus')sesBorna();
_oncekiHiz=h*TEKNELER[tekIdx()].hiz;
}
if(typeof hava!=='undefined'){
const ev2=yer==='ev';
if(SES.yag)SES.yag.gain.setTargetAtTime(hava.yagis*(ev2?0.05:0.22),c.currentTime,0.4);
if(SES.ruz)SES.ruz.gain.setTargetAtTime((hava.bulut*0.05+(hava.tip==='firtina'?0.14:0))*(ev2?0.3:1),c.currentTime,0.5);
}
if(SES.dalga)SES.dalga.gain.setTargetAtTime(yer==='ev'?0.02:0.16+Math.min(1,h)*0.1,c.currentTime,0.3);
const gunduz=uDay.value>0.5;
SES.kusT-=dt;
if(SES.kusT<=0&&yer!=='ev'){
SES.kusT=6+Math.random()*10;
if(gunduz){for(let i=0;i<2;i++){ton(1900,1300,0.25,'sine',0.06,i*0.3,SES.amb);ton(2200,1500,0.2,'sine',0.04,i*0.3+0.05,SES.amb);}}
}
SES.celT-=dt;
if(SES.celT<=0){SES.celT=0.35;if(!gunduz&&yer!=='ev'&&yer!=='yuz'){for(let i=0;i<3;i++)ton(4300,4300,0.04,'sine',0.018,i*0.06,SES.amb);}}
SES.muzikT-=dt;
if(SES.muzikT<=0&&AY.muzik>0.01){
SES.muzikT=0.7+Math.random()*1.1;
const f=NOTA[Math.floor(Math.random()*NOTA.length)]*(Math.random()<0.2?0.5:1);
ton(f,f,2.2,'triangle',0.11,0,SES.mus,0.02);
if(Math.random()<0.15){[130.8,196,261.6].forEach(x=>ton(x,x,4,'sine',0.06,0,SES.mus,1.2));}
}
}
_y('Yükleniyor: 02-sahne');
const SUN=new THREE.Vector3(0.6,0.42,-0.65).normalize();
const uHor=new THREE.Vector3(0.77,0.88,0.95),uTop=new THREE.Vector3(0.13,0.36,0.78),uDay={value:1};
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xc4e0f2,100,650);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,0.1,1600);
scene.add(camera);
const renderer=new THREE.WebGLRenderer({antialias:AY.kalite!=='dusuk',powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=AY.kalite==='yuksek'?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
document.body.appendChild(renderer.domElement);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
const hemi=new THREE.HemisphereLight(0xdcecff,0x4d6f8f,0.85);scene.add(hemi);
const gunes=new THREE.DirectionalLight(0xfff0d8,0.95);
gunes.castShadow=true;
gunes.shadow.mapSize.set(1024,1024);
gunes.shadow.camera.left=-25;gunes.shadow.camera.right=25;gunes.shadow.camera.top=25;gunes.shadow.camera.bottom=-25;
gunes.shadow.camera.near=1;gunes.shadow.camera.far=250;
gunes.shadow.bias=-0.0008;
scene.add(gunes);scene.add(gunes.target);
const ayIsigi=new THREE.DirectionalLight(0x9db6ff,0);scene.add(ayIsigi);
function kutu(w,h,d,mat,x,y,z,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(p||scene).add(m);return m;}
function silindir(rt,rb,h,seg,mat,x,y,z,p){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y,z);(p||scene).add(m);return m;}
function golge(o){o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});}
function mat(c){return new THREE.MeshLambertMaterial({color:c});}
function sm(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);}
function lr(a,b,t){return a+(b-a)*t;}
function ic(x,z,x1,x2,z1,z2){return x>=x1&&x<=x2&&z>=z1&&z<=z2;}
const mAhsap=mat(0xb08455),mKoyuAhsap=mat(0x6b4a2b),mBeyaz=mat(0xf2f2f2),mMavi=mat(0x1e5fa8),mKirmizi=mat(0xc62828),mKoyu=mat(0x37474f);
const mCam=new THREE.MeshLambertMaterial({color:0x2a4d6e,emissive:0x0a1a2a});
const mIsik=new THREE.MeshBasicMaterial({color:0xfff0a0});
const mBayrak=new THREE.MeshLambertMaterial({color:0xe53935,side:THREE.DoubleSide});
const pencereDis=new THREE.MeshBasicMaterial({color:0x9fd3ee});
const pencereIc=new THREE.MeshBasicMaterial({color:0x9fd3ee});
const SKY='uniform vec3 uTop;uniform vec3 uHor;vec3 skyCol(vec3 d){float h=d.y;return mix(uHor,uTop,pow(clamp(h,0.0,1.0),0.55));}';
const gok=new THREE.Mesh(new THREE.SphereGeometry(1200,24,16),new THREE.ShaderMaterial({
side:THREE.BackSide,depthWrite:false,
uniforms:{sun:{value:SUN},uTop:{value:uTop},uHor:{value:uHor}},
vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
fragmentShader:'varying vec3 vP;uniform vec3 sun;'+SKY+'void main(){vec3 d=normalize(vP);vec3 col=skyCol(d);if(d.y<0.0)col=mix(col,uHor*0.8,clamp(-d.y*4.0,0.0,1.0));float s=max(dot(d,normalize(sun)),0.0);float up=step(0.0,d.y);float dayv=smoothstep(-0.08,0.1,sun.y);col+=(vec3(1.0,0.78,0.5)*pow(s,6.0)*0.25+vec3(1.0,0.9,0.7)*pow(s,64.0)*0.6)*dayv;col+=vec3(1.0,0.97,0.9)*smoothstep(0.9995,0.9999,s)*2.0*up;gl_FragColor=vec4(col,1.0);}'
}));
gok.frustumCulled=false;scene.add(gok);
const yp=[];
for(let i=0;i<700;i++){const u=Math.random(),v=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u);yp.push(Math.cos(v)*r*1100,u*1100,Math.sin(v)*r*1100);}
const yildizG=new THREE.BufferGeometry();yildizG.setAttribute('position',new THREE.Float32BufferAttribute(yp,3));
const yildizlar=new THREE.Points(yildizG,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));
yildizlar.frustumCulled=false;scene.add(yildizlar);
const ay=new THREE.Mesh(new THREE.SphereGeometry(28,16,12),new THREE.MeshBasicMaterial({color:0xe8eeff,fog:false}));
ay.frustumCulled=false;scene.add(ay);
const WAVE='float wv(vec2 p,float t){return sin(p.x*0.08+t*0.9)*0.35+sin(p.y*0.11+t*1.1)*0.3+sin((p.x+p.y)*0.2+t*1.7)*0.12;}';
function waveH(x,z,t){return Math.sin(x*0.08+t*0.9)*0.35+Math.sin(z*0.11+t*1.1)*0.3+Math.sin((x+z)*0.2+t*1.7)*0.12;}
const suMat=new THREE.ShaderMaterial({
uniforms:{time:{value:0},sun:{value:SUN},uTop:{value:uTop},uHor:{value:uHor},uDay:uDay,uShore:{value:null}},
vertexShader:WAVE+'uniform float time;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.0);w.y=wv(w.xz,time);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
fragmentShader:WAVE+SKY+'uniform float time;uniform float uDay;uniform vec3 sun;uniform sampler2D uShore;varying vec3 vW;void main(){vec2 p=vW.xz;float h0=wv(p,time);float dx=0.028*cos(p.x*0.08+time*0.9)+0.024*cos((p.x+p.y)*0.2+time*1.7);float dz=0.033*cos(p.y*0.11+time*1.1)+0.024*cos((p.x+p.y)*0.2+time*1.7);vec3 n=normalize(vec3(-dx*1.7,1.0,-dz*1.7));n.x+=sin(p.x*1.3+time*2.0)*0.03+sin(p.y*0.9-time*1.6)*0.03;n.z+=sin(p.y*1.1+time*1.8)*0.03+sin(p.x*0.7-time*1.4)*0.03;n=normalize(n);vec3 V=normalize(cameraPosition-vW);float fr=0.04+pow(1.0-max(dot(n,V),0.0),4.0)*0.96;vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 deep=vec3(0.02,0.16,0.32);vec3 shal=vec3(0.06,0.38,0.50);vec3 body=mix(deep,shal,clamp(h0*0.8+0.5,0.0,1.0))*(0.12+0.88*uDay);vec3 col=mix(body,skyCol(R),clamp(fr,0.0,1.0));vec3 sd=normalize(sun);float sp=pow(max(dot(R,sd),0.0),180.0)*smoothstep(-0.02,0.1,sun.y);col+=vec3(1.0,0.9,0.7)*sp*1.5;float mp=pow(max(dot(R,-sd),0.0),250.0)*(1.0-smoothstep(-0.1,0.05,sun.y));col+=vec3(0.7,0.8,1.0)*mp*0.7;col+=vec3(1.0)*smoothstep(0.55,0.75,h0)*0.18*uDay;float sm=texture2D(uShore,(p+900.0)/1800.0).r;col=mix(col,vec3(0.18,0.78,0.74)*(0.55+0.45*uDay),smoothstep(0.05,0.5,sm)*(1.0-smoothstep(0.5,0.95,sm))*0.45);float fb=smoothstep(0.06,0.3,sm)*(1.0-smoothstep(0.42,0.8,sm));float fo=fb*(0.5+0.5*sin(p.x*0.8+p.y*0.6+time*2.0+h0*7.0));col=mix(col,vec3(0.95,0.98,1.0),clamp(fo,0.0,1.0)*0.7*(0.3+0.7*uDay));float d=length(cameraPosition-vW);col=mix(col,uHor,smoothstep(120.0,470.0,d));gl_FragColor=vec4(col,1.0);}'
});
let CELL=1000/130;
const sgeo=new THREE.PlaneGeometry(1000,1000,130,130);sgeo.rotateX(-Math.PI/2);
const su=new THREE.Mesh(sgeo,suMat);su.userData.seg=130;
function suSeg(n){if(su.userData.seg===n)return;su.userData.seg=n;if(su.geometry&&su.geometry.dispose)su.geometry.dispose();const g=new THREE.PlaneGeometry(1000,1000,n,n);g.rotateX(-Math.PI/2);su.geometry=g;CELL=1000/n;}su.frustumCulled=false;scene.add(su);
_y('Yükleniyor: 03-dunya');
scene.fog.far=900;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const ADA={};ADALAR.forEach(a=>{ADA[a.id]=a;});
function landH(x,z){
let m=-5;
for(let i=0;i<ADALAR.length;i++){
const a=ADALAR[i],dx=(x-a.cx)/a.rx,dz=(z-a.cz)/a.rz,e=dx*dx+dz*dz;
if(e<1){const v=-2+a.h*Math.sqrt(1-e);if(v>m)m=v;}
}
return m;
}
function adaRenk(tema,wy,n){
if(tema==='liman'){if(wy<0.8)return[0.86,0.79,0.57];if(wy<3)return[0.45,0.62,0.28];return[0.28,0.5,0.22];}
if(tema==='tropik'){if(wy<0.7)return[0.95,0.86,0.58];if(wy<2.5)return[0.22+n*0.12,0.62+n*0.1,0.25];return[0.14,0.46+n*0.1,0.2];}
if(tema==='kayalik'){if(wy<0.8)return[0.46,0.43,0.39];if(wy<6)return n>0.62?[0.33,0.48,0.24]:[0.5+n*0.06,0.47+n*0.05,0.42];return[0.6,0.58,0.56];}
if(tema==='buzul'){if(wy<0.9)return[0.78,0.9,0.96];return[0.93+n*0.05,0.96+n*0.03,1.0];}
if(wy<0.8)return[0.55,0.48,0.35];if(wy<5)return n>0.65?[0.4,0.42,0.2]:[0.32,0.3,0.22];return[0.3,0.28,0.28];
}
ADALAR.forEach(a=>{
const g=new THREE.SphereGeometry(1,44,22),pos=g.attributes.position,cols=[];
for(let i=0;i<pos.count;i++){
const wy=-2+a.h*pos.getY(i);
const n=(Math.sin(pos.getX(i)*a.rx*0.13+a.cx)+Math.sin(pos.getZ(i)*a.rz*0.17)+Math.sin((pos.getX(i)+pos.getZ(i))*9))/3*0.5+0.5;
const c=adaRenk(a.tema,wy,n);cols.push(c[0],c[1],c[2]);
}
g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));
m.scale.set(a.rx,a.h,a.rz);m.position.set(a.cx,-2,a.cz);m.receiveShadow=true;scene.add(m);
});
for(let i=0;i<22;i++){
const an=(i/22)*Math.PI*2+Math.random()*0.2,d=800+Math.random()*60;
const r=60+Math.random()*50,h=90+Math.random()*90;
const dag=new THREE.Mesh(new THREE.ConeGeometry(r,h,6),new THREE.MeshLambertMaterial({color:new THREE.Color().setHSL(0.58,0.25,0.32+Math.random()*0.1),flatShading:true}));
dag.position.set(Math.cos(an)*d,h/2-8,Math.sin(an)*d);dag.rotation.y=Math.random()*3;scene.add(dag);
}
function ornek(geo,mt,liste){
if(!liste.length)return null;
const im=new THREE.InstancedMesh(geo,mt,liste.length);
const m=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),sc=new THREE.Vector3(),e=new THREE.Euler();
liste.forEach((o,i)=>{
e.set(o.rx||0,o.ry||0,o.rz||0);q.setFromEuler(e);p.set(o.x,o.y,o.z);
sc.set(o.sx||o.s||1,o.sy||o.s||1,o.sz||o.s||1);m.compose(p,q,sc);im.setMatrixAt(i,m);
});
im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;scene.add(im);return im;
}
function adaNokta(a,R,emin,emax,hmin){
for(let k=0;k<40;k++){
const an=R()*6.2832,e=emin+R()*(emax-emin),r=Math.sqrt(e);
const x=a.cx+Math.cos(an)*r*a.rx,z=a.cz+Math.sin(an)*r*a.rz,h=landH(x,z);
if(h>=(hmin||1))return{x:x,y:h,z:z};
}
return null;
}
function nesneler(a,n,emin,emax,hmin,fn,R){const l=[];for(let i=0;i<n;i++){const p=adaNokta(a,R,emin,emax,hmin);if(p)l.push(fn(p,R));}return l;}
const mYaprak1=mat(0x2f6b34),mYaprak2=mat(0x3c7d3a),mPalmYap=mat(0x2e9b3e),mKaya=new THREE.MeshLambertMaterial({color:0x7d7a75,flatShading:true});
const mKarKoni=mat(0xf4f8ff),mBuz=new THREE.MeshLambertMaterial({color:0xbfe9ff,emissive:0x1c4a66,transparent:true,opacity:0.88,flatShading:true});
const mOlu=mat(0x4a3a2a);
const gGovde=new THREE.CylinderGeometry(0.25,0.35,2.2,6),gKoni1=new THREE.ConeGeometry(1.6,3.5,7),gKoni2=new THREE.ConeGeometry(1.2,2.8,7);
const gPalmG=new THREE.CylinderGeometry(0.18,0.3,5,6),gPalmY=new THREE.SphereGeometry(1,8,6),gKaya=new THREE.DodecahedronGeometry(1,0),gBuzK=new THREE.ConeGeometry(1,1,5);
function camlar(a,R,n,emin,emax,hmin,karli){
const L=nesneler(a,n,emin,emax,hmin,p=>({x:p.x,y:p.y-0.3,z:p.z,s:0.8+R()*0.9,ry:R()*3}),R);
ornek(gGovde,mKoyuAhsap,L.map(o=>({x:o.x,y:o.y+1.1*o.s,z:o.z,s:o.s,ry:o.ry})));
ornek(gKoni1,karli?mat(0x2a5a3a):mYaprak1,L.map(o=>({x:o.x,y:o.y+3.6*o.s,z:o.z,s:o.s,ry:o.ry})));
ornek(gKoni2,karli?mKarKoni:mYaprak2,L.map(o=>({x:o.x,y:o.y+5.2*o.s,z:o.z,s:o.s,ry:o.ry})));
}
function kayalar(a,R,n,emin,emax,mt,boy){
const L=nesneler(a,n,emin,emax,0.5,p=>{const s=(boy||1)*(0.8+R()*2.2);return{x:p.x,y:p.y+s*0.2,z:p.z,sx:s*1.2,sy:s*0.8,sz:s,ry:R()*3,rx:R()*0.5};},R);
ornek(gKaya,mt||mKaya,L);
}
ADALAR.forEach((a,idx)=>{
const R=rng((MP?7000:1000)+idx*77);
if(a.tema==='liman'){
camlar(a,R,40,0.0,0.75,3.2,false);
} else if(a.tema==='tropik'){
const L=nesneler(a,38,0.02,0.7,1.2,p=>({x:p.x,y:p.y,z:p.z,s:0.8+R()*0.6,ry:R()*6,rz:(R()-0.5)*0.25}),R);
ornek(gPalmG,mAhsap,L.map(o=>({x:o.x,y:o.y+2.5*o.s,z:o.z,s:o.s,ry:o.ry,rz:o.rz})));
ornek(gPalmY,mPalmYap,L.map(o=>({x:o.x+Math.sin(o.rz)*-2.5*o.s,y:o.y+5.1*o.s,z:o.z,sx:2.6*o.s,sy:0.5*o.s,sz:2.6*o.s,ry:o.ry})));
ornek(gPalmY,mYaprak2,L.map(o=>({x:o.x+Math.sin(o.rz)*-2.5*o.s,y:o.y+5.6*o.s,z:o.z,sx:1.4*o.s,sy:0.6*o.s,sz:1.4*o.s,ry:o.ry})));
kayalar(a,R,6,0.5,0.95,mKaya,0.8);
} else if(a.tema==='kayalik'){
camlar(a,R,22,0.05,0.65,2.5,false);
kayalar(a,R,30,0.05,0.95,mKaya,1.4);
const t=[];for(let i=0;i<5;i++){const an=R()*6.28,r=R()*0.12;t.push({x:a.cx+Math.cos(an)*r*a.rx,y:landH(a.cx,a.cz)-0.5+R()*2,z:a.cz+Math.sin(an)*r*a.rz,sx:5+R()*4,sy:5+R()*6,sz:5+R()*4,ry:R()*3});}
ornek(gKaya,mKaya,t);
} else if(a.tema==='buzul'){
camlar(a,R,16,0.05,0.6,2,true);
const L=nesneler(a,34,0.05,0.9,0.8,p=>{const s=1+R()*2.5;return{x:p.x,y:p.y+s*0.6,z:p.z,sx:s*0.7,sy:s*2.2,sz:s*0.7,ry:R()*3,rz:(R()-0.5)*0.4};},R);
ornek(gBuzK,mBuz,L);
const bl=[];for(let i=0;i<9;i++){const an=R()*6.28,d=1.12+R()*0.25,s=3+R()*5;bl.push({x:a.cx+Math.cos(an)*a.rx*d,y:s*0.2,z:a.cz+Math.sin(an)*a.rz*d,sx:s,sy:s*1.1,sz:s,ry:R()*3});}
ornek(gBuzK,mBuz,bl);
} else {
const L=nesneler(a,16,0.05,0.7,1.5,p=>({x:p.x,y:p.y,z:p.z,s:0.8+R()*0.7,ry:R()*6,rz:(R()-0.5)*0.4}),R);
ornek(gPalmG,mOlu,L.map(o=>({x:o.x,y:o.y+2.4*o.s,z:o.z,s:o.s,ry:o.ry,rz:o.rz})));
ornek(gKoni2,mOlu,L.map(o=>({x:o.x,y:o.y+5.4*o.s,z:o.z,sx:o.s*0.5,sy:o.s*1.2,sz:o.s*0.5,ry:o.ry})));
kayalar(a,R,20,0.1,0.95,new THREE.MeshLambertMaterial({color:0x4a4745,flatShading:true}),1.3);
}
});
const fener=new THREE.Group();
for(let i=0;i<4;i++){silindir(1.7-i*0.22,1.9-i*0.22,3.5,12,i%2?mBeyaz:mKirmizi,0,1.75+i*3.5,0,fener);}
silindir(2.1,2.1,0.35,16,mKoyu,0,14.2,0,fener);
silindir(1,1,1.8,12,mIsik,0,15.2,0,fener);
const fcap=new THREE.Mesh(new THREE.ConeGeometry(1.5,1.4,12),mKirmizi);fcap.position.y=16.8;fener.add(fcap);
fener.position.set(55,landH(55,-120)-1,-120);scene.add(fener);
const YURUR=[],ENGEL=[],ISK=[];
ADALAR.forEach(a=>{
const d=a.dir,sz=a.sz,cx=a.cx,L=a.id==='liman'?39.7:26;
const zr=(p,q)=>{const u=sz+d*p,v=sz+d*q;return[Math.min(u,v),Math.max(u,v)];};
const A=zr(-1.5,L),B=zr(0.3,11.7),K=zr(3.3,8.6),C1=zr(6.9,8.7),C2=zr(6.3,8.1);
YURUR.push([cx-3.9,cx+3.9,A[0],A[1],a.id],[cx-8.8,cx+8.8,B[0],B[1],a.id]);
ENGEL.push([cx-7.1,cx-0.9,K[0],K[1]],[cx+3.4,cx+5.7,C1[0],C1[1]],[cx+6.0,cx+8.0,C2[0],C2[1]]);
ISK.push({id:a.id,a:a,cx:cx,sz:sz,d:d,gx:cx,gz:sz+d*20,mx:cx,mz:sz+d*18});
});
function yuruyebilir(x,z){
let ok=false;
for(let i=0;i<YURUR.length;i++){const r=YURUR[i];if(ic(x,z,r[0],r[1],r[2],r[3])){ok=true;break;}}
if(!ok)return false;
for(let i=0;i<ENGEL.length;i++){const r=ENGEL[i];if(ic(x,z,r[0],r[1],r[2],r[3]))return false;}
return true;
}
function suda(x,z){
for(let i=0;i<YURUR.length;i++){const r=YURUR[i];if(ic(x,z,r[0]-0.5,r[1]+0.5,r[2]-0.5,r[3]+0.5))return false;}
return landH(x,z)<0.2;
}
function enYakinIsk(x,z){let b=0,bd=1e9;for(let i=0;i<ISK.length;i++){const d=Math.hypot(x-ISK[i].mx,z-ISK[i].mz);if(d<bd){bd=d;b=i;}}return b;}
function guvenli(x,z){for(let i=0;i<ISK.length;i++)if(Math.hypot(x-ISK[i].mx,z-ISK[i].mz)<45)return true;return false;}
function enYakinYuru(x,z){
let best=null,bd=1e9;
YURUR.forEach(r=>{
const cx=Math.max(r[0]+0.4,Math.min(r[1]-0.4,x)),cz=Math.max(r[2]+0.4,Math.min(r[3]-0.4,z)),d=Math.hypot(x-cx,z-cz);
if(d<bd){bd=d;best={x:cx,z:cz,d:d,r:r};}
});
return best;
}
function karaCarpar(x,z){return landH(x,z)>-0.4;}
const SIS_N=160,SIS_B=1600/SIS_N;
const sisC=document.createElement('canvas');sisC.width=SIS_N;sisC.height=SIS_N;
const sisX=sisC.getContext('2d');
sisX.fillStyle='#0b1a2e';sisX.fillRect(0,0,SIS_N,SIS_N);
function sisAc(x,z,r){
const px=(x+800)/SIS_B,pz=(z+800)/SIS_B,pr=r/SIS_B;
sisX.globalCompositeOperation='destination-out';
const g=sisX.createRadialGradient(px,pz,pr*0.6,px,pz,pr);
g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');
sisX.fillStyle=g;sisX.beginPath();sisX.arc(px,pz,pr,0,6.2832);sisX.fill();
sisX.globalCompositeOperation='source-over';
sisKirli=true;
}
function sisDosya(){try{return sisC.toDataURL('image/png');}catch(e){return '';}}
function sisYukle(){
if(D.sis){
const im=new Image();
im.onload=function(){sisX.globalCompositeOperation='copy';sisX.drawImage(im,0,0,SIS_N,SIS_N);sisX.globalCompositeOperation='source-over';};
im.src=D.sis;
}
}
sisAc(0,-70,140);
let sonSisX=1e9,sonSisZ=1e9;
(function(){
try{
const N=384,R=900,a=new Float32Array(N*N),b=new Float32Array(N*N);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){a[j*N+i]=landH((i+0.5)/N*2*R-R,(j+0.5)/N*2*R-R)>0?1:0;}
const r=2;
for(let pass=0;pass<2;pass++){
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let t=0,c=0;for(let k=-r;k<=r;k++){const x=i+k;if(x>=0&&x<N){t+=a[j*N+x];c++;}}b[j*N+i]=t/c;}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let t=0,c=0;for(let k=-r;k<=r;k++){const y=j+k;if(y>=0&&y<N){t+=b[y*N+i];c++;}}a[j*N+i]=t/c;}
}
const d=new Uint8Array(N*N*4);
for(let i=0;i<N*N;i++){const v=Math.round(a[i]*255);d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v;d[i*4+3]=255;}
const tex=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);
tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearFilter;tex.wrapS=THREE.ClampToEdgeWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;tex.needsUpdate=true;
suMat.uniforms.uShore.value=tex;
}catch(e){}
})();
_y('Yükleniyor: 05-bulut-marti');
function bulutDoku(){
const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
for(let i=0;i<14;i++){
const x=40+Math.random()*176,y=44+Math.random()*40,r=22+Math.random()*26;
const gr=g.createRadialGradient(x,y,0,x,y,r);
gr.addColorStop(0,'rgba(255,255,255,0.9)');gr.addColorStop(1,'rgba(255,255,255,0)');
g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();
}
return new THREE.CanvasTexture(c);
}
const bulutTex=[bulutDoku(),bulutDoku(),bulutDoku()];
const bulutlar=[];
for(let i=0;i<14;i++){
const b=new THREE.Sprite(new THREE.SpriteMaterial({map:bulutTex[i%3],transparent:true,depthWrite:false,fog:false,opacity:0.95}));
b.scale.set(150+Math.random()*80,75+Math.random()*30,1);
b.userData={a:Math.random()*6.28,d:150+Math.random()*450,h:90+Math.random()*80,v:0.002+Math.random()*0.004};
scene.add(b);bulutlar.push(b);
}
const gulls=[];
function martiYap(c,r,h,v){
const g=new THREE.Group();
const m=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide});
const govde=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.9,5),m);govde.rotation.x=Math.PI/2;g.add(govde);
const gR=new THREE.PlaneGeometry(1.1,0.35);gR.translate(0.55,0,0);
const gL=new THREE.PlaneGeometry(1.1,0.35);gL.translate(-0.55,0,0);
const k1=new THREE.Mesh(gR,m),k2=new THREE.Mesh(gL,m);
g.add(k1);g.add(k2);scene.add(g);
gulls.push({m:g,k1:k1,k2:k2,a:Math.random()*6.28,c:c,r:r,h:h,v:v,o:Math.random()*10});
}
martiYap(false,30,28,0.25);martiYap(false,45,34,-0.2);martiYap(false,38,25,0.3);
martiYap(true,25,22,0.35);martiYap(true,40,30,-0.25);martiYap(true,32,26,0.3);
_y('Yükleniyor: 06-liman');
function tahtaDoku(){
const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
g.fillStyle='#8a6a45';g.fillRect(0,0,128,128);
for(let i=0;i<8;i++){g.fillStyle='hsl(30,'+(25+Math.random()*15)+'%,'+(32+Math.random()*14)+'%)';g.fillRect(i*16+1,0,14,128);}
g.fillStyle='#4a361f';for(let i=0;i<=8;i++)g.fillRect(i*16,0,2,128);
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}
function yaziDoku(metin){
const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');
g.fillStyle='#3b2a1a';g.fillRect(0,0,256,64);
g.strokeStyle='#e8c872';g.lineWidth=4;g.strokeRect(3,3,250,58);
g.fillStyle='#ffe9a8';g.font='bold 30px sans-serif';g.textAlign='center';g.textBaseline='middle';
let fs=30;while(g.measureText(metin).width>236&&fs>12){fs--;g.font='bold '+fs+'px sans-serif';}g.fillText(metin,128,34);
return new THREE.CanvasTexture(c);
}
const liman=new THREE.Group();
const tex1=tahtaDoku();tex1.repeat.set(3,6);
const tex2=tahtaDoku();tex2.repeat.set(6,3);
kutu(8,0.4,42,new THREE.MeshLambertMaterial({map:tex1}),0,0.8,-1,liman);
kutu(18,0.4,12,new THREE.MeshLambertMaterial({map:tex2}),0,0.83,-14,liman);
for(let z=-20;z<=20;z+=5){
silindir(0.22,0.22,4,8,mKoyuAhsap,-3.7,-0.6,z,liman);
silindir(0.22,0.22,4,8,mKoyuAhsap,3.7,-0.6,z,liman);
}
silindir(0.22,0.22,4,8,mKoyuAhsap,-8.8,-0.6,-8.2,liman);
silindir(0.22,0.22,4,8,mKoyuAhsap,8.8,-0.6,-8.2,liman);
[[-3.6,5],[3.6,5],[-3.6,-5],[3.6,-5]].forEach(p=>{
silindir(0.06,0.06,2.4,6,mKoyu,p[0],2.2,p[1],liman);
const l=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),mIsik);l.position.set(p[0],3.5,p[1]);liman.add(l);
});
const pl1=new THREE.PointLight(0xffd9a0,0,22);pl1.position.set(0,4.2,5);liman.add(pl1);
const pl2=new THREE.PointLight(0xffd9a0,0,22);pl2.position.set(0,4.2,-6);liman.add(pl2);
kutu(6,4,5,mat(0xf3dfb8),-4,3.03,-14,liman);
const ciS=new THREE.Shape();ciS.moveTo(-3.6,0);ciS.lineTo(3.6,0);ciS.lineTo(0,2.2);ciS.lineTo(-3.6,0);
const cati=new THREE.Mesh(new THREE.ExtrudeGeometry(ciS,{depth:5.8,bevelEnabled:false}),mat(0xb23a2e));
cati.position.set(-4,5.03,-16.9);liman.add(cati);
const kapi=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.2),mat(0x5b3a1e));kapi.position.set(-4,2.13,-11.48);liman.add(kapi);
[-6,-2].forEach(x=>{const pn=new THREE.Mesh(new THREE.PlaneGeometry(1,1),pencereDis);pn.position.set(x,3.2,-11.48);liman.add(pn);});
const tabela=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.9),new THREE.MeshBasicMaterial({map:yaziDoku('BALIK PAZARI')}));tabela.position.set(-4,4.5,-11.46);liman.add(tabela);
kutu(1,1,1,mAhsap,4,1.53,-12,liman);kutu(0.9,0.9,0.9,mAhsap,5.1,1.48,-12.4,liman);kutu(0.8,0.8,0.8,mAhsap,4.5,2.4,-12.2,liman);
silindir(0.45,0.45,1.1,12,mMavi,6.5,1.58,-13,liman);silindir(0.45,0.45,1.1,12,mKirmizi,7.5,1.58,-12.5,liman);
[-3,3].forEach(x=>[-12,0,12].forEach(z=>silindir(0.15,0.2,0.5,8,mKoyu,x,1.25,z,liman)));
liman.position.set(0,0,-60);scene.add(liman);golge(liman);
_y('Yükleniyor: 07-ev');
const evSahne=new THREE.Scene();evSahne.background=new THREE.Color(0x000000);
evSahne.add(new THREE.AmbientLight(0xffe7c2,0.7));
const evL1=new THREE.PointLight(0xffc880,1.1,14);evL1.position.set(0,2.7,0);evSahne.add(evL1);
const evL2=new THREE.PointLight(0xffb060,0.8,6);evL2.position.set(2.6,1.2,-2.8);evSahne.add(evL2);
const texEv=tahtaDoku();texEv.repeat.set(4,4);
kutu(8,0.2,7,new THREE.MeshLambertMaterial({map:texEv}),0,-0.1,0,evSahne);
kutu(8,0.2,7,mat(0xbfa98a),0,3.3,0,evSahne);
kutu(8.2,3.2,0.1,mat(0xd2bf9a),0,1.6,-3.55,evSahne);
kutu(8.2,3.2,0.1,mat(0xdcc9a5),0,1.6,3.55,evSahne);
kutu(0.1,3.2,7.2,mat(0xc7b48f),-4.05,1.6,0,evSahne);
kutu(0.1,3.2,7.2,mat(0xc7b48f),4.05,1.6,0,evSahne);
const evKapi=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.2),mat(0x5b3a1e));evKapi.position.set(0,1.1,3.49);evKapi.rotation.y=Math.PI;evSahne.add(evKapi);
const evKnob=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),mat(0xe0c060));evKnob.position.set(0.4,1.1,3.46);evSahne.add(evKnob);
kutu(2.4,1.6,0.05,mKoyuAhsap,0,1.9,-3.52,evSahne);
const evPen1=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.4),pencereIc);evPen1.position.set(0,1.9,-3.48);evSahne.add(evPen1);
kutu(0.06,1.4,0.03,mKoyuAhsap,0,1.9,-3.46,evSahne);kutu(2.2,0.06,0.03,mKoyuAhsap,0,1.9,-3.46,evSahne);
const evPen2=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.2),pencereIc);evPen2.position.set(3.99,1.9,0.5);evPen2.rotation.y=-Math.PI/2;evSahne.add(evPen2);
const evTabela=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.4),new THREE.MeshBasicMaterial({map:yaziDoku('EV, TATLI EV')}));evTabela.position.set(2.6,2.5,-3.48);evSahne.add(evTabela);
kutu(2.0,0.4,3.1,mKoyuAhsap,-2.5,0.2,-1.9,evSahne);
kutu(1.85,0.22,2.95,mat(0xf5f5f5),-2.5,0.51,-1.9,evSahne);
kutu(1.9,0.26,1.7,mat(0x2b5fa8),-2.5,0.56,-1.2,evSahne);
kutu(0.9,0.18,0.5,mat(0xffffff),-2.5,0.7,-3.1,evSahne);
kutu(2.1,1.0,0.1,mKoyuAhsap,-2.5,0.7,-3.45,evSahne);
kutu(1.4,0.08,0.9,mAhsap,2.6,0.8,-2.8,evSahne);
[[-0.6,-0.38],[0.6,-0.38],[-0.6,0.38],[0.6,0.38]].forEach(p=>silindir(0.04,0.04,0.8,6,mKoyuAhsap,2.6+p[0],0.4,-2.8+p[1],evSahne));
silindir(0.05,0.08,0.12,8,mKoyu,2.6,0.89,-2.8,evSahne);
const evLamba=new THREE.Mesh(new THREE.SphereGeometry(0.12,10,8),new THREE.MeshBasicMaterial({color:0xffd890}));evLamba.position.set(2.6,1.05,-2.8);evSahne.add(evLamba);
const hali=new THREE.Mesh(new THREE.CircleGeometry(1.3,24),mat(0xa33a3a));hali.rotation.x=-Math.PI/2;hali.position.set(0.3,0.01,0.6);evSahne.add(hali);
_y('Yükleniyor: 04-modeller');
function lm(c,ek){const o={color:c};if(ek)Object.assign(o,ek);return new THREE.MeshLambertMaterial(o);}
function parca(geo,mt,x,y,z,p){const m=new THREE.Mesh(geo,mt);m.position.set(x,y,z);if(p)p.add(m);return m;}
function balikModel(b,olcekli){
const g=new THREE.Group(),m=lm(b.renk),m2=lm(b.renk2),y=b.yuk,k=b.kalin;
const body=parca(new THREE.SphereGeometry(1,16,10),m,0,0,0,g);body.scale.set(1,y,k);
const karin=parca(new THREE.SphereGeometry(1,14,8),m2,0,-y*0.42,0,g);karin.scale.set(0.95,y*0.6,k*0.94);
if(b.ozel==='ton'){
[1,-1].forEach(s=>{const t=parca(new THREE.ConeGeometry(y*0.9,0.9,4),m,-1.35,s*y*0.55,0,g);t.rotation.z=-Math.PI/2+s*0.5;t.scale.z=0.2;});
const pk=parca(new THREE.ConeGeometry(0.06,0.3,4),lm(0xffd54f),-0.95,0,0,g);pk.rotation.z=-Math.PI/2;
} else {
const t=parca(new THREE.ConeGeometry(y*1.2,0.75,4),m,-1.3,0,0,g);t.rotation.z=-Math.PI/2;t.scale.z=0.22;
}
const dors=parca(new THREE.ConeGeometry(0.2,y*(b.ozel==='kilic'?2.2:1.1),4),m,0.05,y+0.04,0,g);dors.scale.z=0.2;dors.rotation.z=0.25;
[1,-1].forEach(s=>{const p=parca(new THREE.ConeGeometry(0.1,0.38,4),m,0.35,-y*0.55,s*k*0.95,g);p.rotation.z=2.4;p.rotation.x=s*0.6;p.scale.z=0.3;});
const goz=new THREE.MeshBasicMaterial({color:0x000000}),beyaz=new THREE.MeshBasicMaterial({color:0xffffff});
const gy=b.ozel==='yassi'?y*0.95:y*0.3,gz=b.ozel==='yassi'?k*0.35:k*0.7;
[1,-1].forEach(s=>{
parca(new THREE.SphereGeometry(0.1,8,6),beyaz,0.74,gy,s*gz,g);
parca(new THREE.SphereGeometry(0.06,8,6),goz,0.8,gy,s*gz*1.03,g);
});
if(b.ozel==='kilic'){const kl=parca(new THREE.ConeGeometry(0.06,1.5,6),lm(0xaab4c0),1.7,0,0,g);kl.rotation.z=-Math.PI/2;}
if(b.ozel==='seritli'){[-0.45,0,0.45].forEach((x,i)=>{const sr=parca(new THREE.SphereGeometry(1,10,8),lm(i%2?0xffffff:0x222222),x,0,0,g);sr.scale.set(0.07,y*1.03,k*1.03);});}
if(b.ozel==='benekli'){const R=rng(7);for(let i=0;i<14;i++){const s=R()>0.5?1:-1;parca(new THREE.SphereGeometry(0.07,6,5),lm(0x3b2410),-0.6+R()*1.2,(R()-0.5)*y*1.1,s*k*0.93,g);}}
if(b.ozel==='fener'){
const sap=parca(new THREE.CylinderGeometry(0.02,0.02,0.9,5),lm(0x222222),0.85,y+0.4,0,g);sap.rotation.z=-0.7;
parca(new THREE.SphereGeometry(0.16,10,8),new THREE.MeshBasicMaterial({color:0xfff27a}),1.2,y+0.78,0,g);
for(let i=0;i<5;i++){const d=parca(new THREE.ConeGeometry(0.04,0.18,4),lm(0xffffff),0.98,-y*0.15,(i-2)*0.09,g);d.rotation.z=Math.PI;}
}
if(olcekli)g.scale.setScalar(b.boy*0.6);
return g;
}
function oltaModel(o){
const g=new THREE.Group(),mk=lm(o.renk),m2=lm(o.renk2),mm=lm(o.makara),metal=lm(0xb0b0b0);
const gov=new THREE.CylinderGeometry(0.012,0.027,1.6,8);gov.translate(0,0.8,0);
g.add(new THREE.Mesh(gov,o.ozel==='buz'?lm(o.renk,{emissive:0x2a6a8a,transparent:true,opacity:0.85}):mk));
parca(new THREE.CylinderGeometry(0.035,0.035,0.34,10),m2,0,0.12,0,g);
const mk1=parca(new THREE.CylinderGeometry(0.06,0.06,0.05,12),mm,0.06,0.3,0,g);mk1.rotation.z=Math.PI/2;
const kol=parca(new THREE.CylinderGeometry(0.008,0.008,0.07,5),metal,0.09,0.3,0.03,g);kol.rotation.x=Math.PI/2;
for(let i=0;i<5;i++){const y=0.5+i*0.27,t=parca(new THREE.TorusGeometry(0.02-i*0.002,0.004,5,10),metal,0,y,0,g);t.rotation.x=Math.PI/2;}
const halka=(y,mt,r)=>{const t=parca(new THREE.TorusGeometry(r||0.024,0.007,5,10),mt,0,y,0,g);t.rotation.x=Math.PI/2;return t;};
switch(o.ozel){
case 'bambu':[0.3,0.62,0.92,1.2,1.45].forEach((y,i)=>halka(y,lm(0x6b4e12),0.026-i*0.003));break;
case 'fiber':[0.45,0.9,1.3].forEach((y,i)=>halka(y,m2,0.024-i*0.004));break;
case 'karbon':[0.4,0.8,1.2].forEach((y,i)=>halka(y,m2,0.025-i*0.004));break;
case 'mercan':
for(let i=0;i<4;i++){const c=parca(new THREE.ConeGeometry(0.03,0.2,5),lm(0xff6f91),0.05*Math.cos(i*1.6),0.28,0.05*Math.sin(i*1.6),g);c.rotation.z=Math.cos(i*1.6)*0.6;c.rotation.x=Math.sin(i*1.6)*0.6;}
[0.6,0.95,1.3].forEach(y=>parca(new THREE.SphereGeometry(0.03,8,6),lm(0xffd54f),0.025,y,0,g));break;
case 'dede':
[0.35,0.75,1.1].forEach(y=>halka(y,lm(0x7cb342),0.028));
[0.55,0.95].forEach(y=>parca(new THREE.SphereGeometry(0.035,6,5),lm(0x4e342e),0.02,y,0.01,g));
parca(new THREE.ConeGeometry(0.04,0.07,8),lm(0xe0b040),0.05,0.5,0.0,g);break;
case 'buz':
[0.45,0.75,1.05].forEach((y,i)=>{for(let j=0;j<3;j++){const a=j*2.1+i;const c=parca(new THREE.ConeGeometry(0.03,0.18,4),lm(0xdff6ff,{emissive:0x3a8ab0}),Math.cos(a)*0.04,y,Math.sin(a)*0.04,g);c.rotation.z=-Math.cos(a)*1.2;c.rotation.x=Math.sin(a)*1.2;}});break;
case 'korsan':
[0.4,0.8,1.2].forEach(y=>halka(y,lm(0xffc107),0.026));
parca(new THREE.SphereGeometry(0.05,8,6),lm(0xf5f5f5),0.0,0.4,0.04,g);
parca(new THREE.ConeGeometry(0.035,0.22,5),lm(0xffc107),0,1.7,0,g);break;
}
return g;
}
function npcYap(t){
const g=new THREE.Group(),ten=lm(t.ten);
[-0.14,0.14].forEach(x=>parca(new THREE.CylinderGeometry(0.11,0.11,0.7,8),lm(0x2b2b3a),x,0.35,0,g));
parca(new THREE.CylinderGeometry(0.3,0.38,0.95,10),lm(t.renk),0,1.15,0,g);
const bas=new THREE.Group();bas.position.y=1.82;g.add(bas);
parca(new THREE.SphereGeometry(0.24,12,10),ten,0,0,0,bas);
[-1,1].forEach(s=>parca(new THREE.SphereGeometry(0.035,6,6),new THREE.MeshBasicMaterial({color:0x111111}),s*0.09,0.04,0.22,bas));
const kollar=[];
[-1,1].forEach(s=>{
const k=new THREE.Group();k.position.set(s*0.42,1.5,0);g.add(k);
parca(new THREE.BoxGeometry(0.14,0.62,0.14),lm(t.renk),0,-0.28,0,k);
parca(new THREE.SphereGeometry(0.08,8,6),ten,0,-0.62,0,k);
kollar.push(k);
});
switch(t.sapka){
case 'kaptan':parca(new THREE.CylinderGeometry(0.27,0.27,0.16,12),mBeyaz,0,0.24,0,bas);parca(new THREE.CylinderGeometry(0.3,0.3,0.04,12),mKoyu,0,0.17,0.04,bas);parca(new THREE.BoxGeometry(0.22,0.05,0.04),lm(0x3b2a1a),0,-0.08,0.23,bas);break;
case 'hasir':parca(new THREE.CylinderGeometry(0.55,0.55,0.04,14),lm(0xe0c070),0,0.2,0,bas);parca(new THREE.SphereGeometry(0.22,10,6,0,6.283,0,1.57),lm(0xe0c070),0,0.2,0,bas);break;
case 'kurk':parca(new THREE.SphereGeometry(0.3,10,8,0,6.283,0,1.8),lm(0x6d4c41),0,0.08,0,bas);parca(new THREE.ConeGeometry(0.16,0.38,8),mBeyaz,0,-0.28,0.1,bas);break;
case 'kapusonlu':{const h=parca(new THREE.SphereGeometry(0.31,10,8),lm(0x1f5aa0),0,0.03,-0.06,bas);parca(new THREE.SphereGeometry(0.05,6,6),lm(0xffffff),0,0.28,0,bas);break;}
case 'korsan':parca(new THREE.CylinderGeometry(0.34,0.28,0.14,3),lm(0x111111),0,0.24,0,bas).rotation.y=0.5;parca(new THREE.BoxGeometry(0.12,0.1,0.03),lm(0x111111),0.09,0.06,0.23,bas);parca(new THREE.ConeGeometry(0.14,0.32,6),lm(0x151515),0,-0.3,0.1,bas);break;
}
g.userData={bas:bas,kollar:kollar};
return g;
}
function etiketYap(metin,renk){
const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
x.fillStyle='rgba(0,20,40,0.75)';x.fillRect(0,8,256,48);
x.strokeStyle=renk||'#ffd54f';x.lineWidth=3;x.strokeRect(2,10,252,44);
x.fillStyle='#fff';let fs=26;x.font='bold '+fs+'px sans-serif';
while(x.measureText(metin).width>236&&fs>12){fs--;x.font='bold '+fs+'px sans-serif';}
x.textAlign='center';x.textBaseline='middle';x.fillText(metin,128,33);
const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));
sp.scale.set(2.6,0.65,1);return sp;
}
function isaretDoku(ch,renk){
const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');
x.fillStyle=renk;x.beginPath();x.arc(32,32,28,0,6.2832);x.fill();
x.strokeStyle='#fff';x.lineWidth=4;x.stroke();
x.fillStyle='#fff';x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,32,35);
return new THREE.CanvasTexture(c);
}
const GSAH=new THREE.Scene();GSAH.background=new THREE.Color(0x1d4f78);
GSAH.add(new THREE.HemisphereLight(0xffffff,0x446688,0.95));
const gIsik=new THREE.DirectionalLight(0xffffff,0.8);gIsik.position.set(-3,5,4);GSAH.add(gIsik);
const GK=new THREE.PerspectiveCamera(32,4/3,0.1,300);
const GW=216,GH=162;
let GRT=null;
const gCache={};
function gorsel(tur,id){
const key=tur+id;if(gCache[key])return gCache[key];
let url='';
try{
if(!GRT)GRT=new THREE.WebGLRenderTarget(GW,GH);
let obj,dir;
if(tur==='balik'){obj=balikModel(BALIKLAR[id]);dir=[0.25,0.3,1];GSAH.background.setHex(0x1d5a86);}
else if(tur==='olta'){const w=oltaModel(OLTALAR[id]);obj=new THREE.Group();w.rotation.z=-0.95;obj.add(w);dir=[0,0,1];GSAH.background.setHex(0x2a3f5a);}
else {obj=tekneYap(TEKNELER[id].stil);dir=[-0.85,0.45,-1];GSAH.background.setHex(0x2a78a8);}
GSAH.add(obj);obj.updateMatrixWorld(true);
const box=new THREE.Box3().setFromObject(obj),c=new THREE.Vector3(),s=new THREE.Vector3();
box.getCenter(c);box.getSize(s);
const r=Math.max(0.3,s.length()/2),dist=r*(tur==='olta'?2.6:2.9);
const dv=new THREE.Vector3(dir[0],dir[1],dir[2]).normalize();
GK.position.copy(c).addScaledVector(dv,dist);GK.lookAt(c);GK.updateMatrixWorld(true);
renderer.setRenderTarget(GRT);renderer.clear();renderer.render(GSAH,GK);renderer.setRenderTarget(null);
const buf=new Uint8Array(GW*GH*4);renderer.readRenderTargetPixels(GRT,0,0,GW,GH,buf);
const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const cx=cv.getContext('2d');
const im=cx.createImageData(GW,GH);
for(let y=0;y<GH;y++){const src=(GH-1-y)*GW*4,dst=y*GW*4;for(let i=0;i<GW*4;i++)im.data[dst+i]=buf[src+i];}
cx.putImageData(im,0,0);url=cv.toDataURL('image/png');
GSAH.remove(obj);
}catch(e){url='';try{renderer.setRenderTarget(null);}catch(e2){}}
gCache[key]=url;return url;
}
_y('Yükleniyor: 04b-tekne-model');
const K=0.98;
const _mk={};
function mt(c,ek){const k=c+(ek?JSON.stringify(ek):'');return _mk[k]||(_mk[k]=lm(c,ek));}
function mb(c){const k='b'+c;return _mk[k]||(_mk[k]=new THREE.MeshBasicMaterial({color:c}));}
const mCamK=new THREE.MeshLambertMaterial({color:0x0f2233,emissive:0x0a2238,side:THREE.DoubleSide});
function rgb(c){return [(c>>16&255)/255,(c>>8&255)/255,(c&255)/255];}
const bx=(g,w,h,d,c,x,y,z)=>kutu(w,h,d,mt(c),x,y,z,g);
const cl=(g,rt,rb,h,c,x,y,z,seg)=>silindir(rt,rb,h,seg||8,mt(c),x,y,z,g);
function kre(g,r,c,x,y,z,sx,sy,sz){const m=parca(new THREE.SphereGeometry(r,10,8),mt(c),x,y,z,g);if(sx)m.scale.set(sx,sy,sz);return m;}
function isik(g,r,c,x,y,z){return parca(new THREE.SphereGeometry(r,8,6),mb(c),x,y,z,g);}
function pn(g,w,h,x,y,z,ry,m){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m||mCamK);p.position.set(x,y,z);p.rotation.y=ry||0;g.add(p);return p;}
function ip(g,arr,c){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));const L=new (THREE.LineSegments||THREE.Line)(geo,new THREE.LineBasicMaterial({color:c||0x2b2118}));g.add(L);return L;}
function kol(g,x,y,z,len,rx,rz,r,c,seg){const h=new THREE.Group();h.position.set(x,y,z);h.rotation.x=rx||0;h.rotation.z=rz||0;g.add(h);cl(h,r,r,len,c,0,len/2,0,seg||6);return h;}
function halkaT(g,r,t,c,x,y,z,ry){const m=parca(new THREE.TorusGeometry(r,t,6,14),mt(c),x,y,z,g);m.rotation.y=ry||0;return m;}
const _dk={};
function tahta(a,b){const k=a+b;if(_dk[k])return _dk[k];
const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');
for(let i=0;i<8;i++){x.fillStyle=i%2?b:a;x.fillRect(0,i*8,64,8);x.fillStyle='rgba(0,0,0,0.3)';x.fillRect(0,i*8+7,64,1);}
for(let i=0;i<26;i++){x.fillStyle='rgba(0,0,0,0.08)';x.fillRect((i*37)%64,((i*13)%8)*8+2,(i%5)*6+5,1);}
const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return _dk[k]=t;}
let _kd=null;
function kafatasDoku(){if(_kd)return _kd;
const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');
x.fillStyle='#1b1b1f';x.fillRect(0,0,128,128);
x.strokeStyle='#e9e2cf';x.lineWidth=9;x.lineCap='round';
x.beginPath();x.moveTo(26,92);x.lineTo(102,122);x.moveTo(102,92);x.lineTo(26,122);x.stroke();
x.fillStyle='#e9e2cf';x.beginPath();x.arc(64,50,32,0,6.3);x.fill();x.fillRect(46,66,36,26);
x.fillStyle='#1b1b1f';x.beginPath();x.arc(52,52,8,0,6.3);x.fill();x.beginPath();x.arc(76,52,8,0,6.3);x.fill();
x.beginPath();x.moveTo(64,60);x.lineTo(59,71);x.lineTo(69,71);x.fill();
for(let i=0;i<4;i++)x.fillRect(51+i*9,82,2,10);
return _kd=new THREE.CanvasTexture(cv);}
function govde(o){
const g=new THREE.Group(),N=o.N||24,z0=o.z0,z1=o.z1,B=o.B,dk=o.dk||K,fl=o.fl===undefined?0.08:o.fl,q=o.q||2.3;
function sec(z){
const ub=z<o.zb?(o.zb-z)/(o.zb-z0):0,us=z>o.zs?(z-o.zs)/(z1-o.zs):0;
const Bz=B*(1-Math.pow(ub,o.bp||2))*(1-(1-o.sB)*us*us*(3-2*us));
const yk=o.ykm+(o.yTip-o.ykm)*Math.pow(ub,o.kp||2.5)+(o.yS||0)*us*us;
const yt=dk+o.bh+(o.sheer||0)*ub*ub+(o.sheerS||0)*us;
return {Bz,yk,yt};
}
function xh(s,y){const h=Math.max(0,Math.min(1,(y-s.yk)/(s.yt-s.yk)));return s.Bz*Math.sqrt(1-Math.pow(1-h,q))*(1+fl*h);}
g.userData.xAt=(z,y)=>xh(sec(z),y);
g.userData.topAt=z=>sec(z).yt;
const secs=[];
for(let i=0;i<N;i++){
const z=z0+(z1-z0)*i/(N-1),s=sec(z),rows=[];let lo=s.yk;
o.bands.forEach((bd,bi)=>{
const last=bi===o.bands.length-1,hi=last?s.yt:Math.min(s.yt,Math.max(lo,bd.y)),n=bd.n||1;
for(let k=0;k<=n;k++){const y=lo+(hi-lo)*k/n;rows.push({x:xh(s,y),y:y,c:bd.c});}
lo=hi;
});
secs.push({z,rows,xd:Math.max(0,xh(s,dk)-0.1),xt:xh(s,s.yt),yt:s.yt});
}
const R=secs[0].rows.length,M=2*R;
let pos=[],col=[],idx=[];
secs.forEach(s=>{
for(let j=R-1;j>=0;j--){const r=s.rows[j];pos.push(-r.x,r.y,s.z);col.push(...rgb(r.c));}
for(let j=0;j<R;j++){const r=s.rows[j];pos.push(r.x,r.y,s.z);col.push(...rgb(r.c));}
});
for(let i=0;i<N-1;i++)for(let j=0;j<M-1;j++){const a=i*M+j,c=a+M;idx.push(a,c,a+1,a+1,c,c+1);}
function mesh(pos,col,idx,mat,uv){
const ge=new THREE.BufferGeometry();
ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
if(col)ge.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
if(uv)ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
ge.setIndex(idx);ge.computeVertexNormals();
const m=new THREE.Mesh(ge,mat);m.userData.keep=1;g.add(m);return m;
}
const vc=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
mesh(pos,col,idx,vc);
const L=secs[N-1];pos=[];col=[];idx=[];
let cy=0;L.rows.forEach(r=>cy+=r.y);cy/=R;
for(let j=R-1;j>=0;j--)pos.push(-L.rows[j].x,L.rows[j].y,z1);
for(let j=0;j<R;j++)pos.push(L.rows[j].x,L.rows[j].y,z1);
pos.push(0,cy,z1);
const tc=rgb(o.tc);for(let i=0;i<=M;i++)col.push(...tc);
for(let j=0;j<M-1;j++)idx.push(j,j+1,M);
mesh(pos,col,idx,vc);
pos=[];idx=[];const uv=[];
secs.forEach(s=>{pos.push(-s.xd,dk,s.z,s.xd,dk,s.z);uv.push(s.z*0.22,-s.xd*0.9,s.z*0.22,s.xd*0.9);});
for(let i=0;i<N-1;i++){const a=i*2,c=a+2;idx.push(a,c,a+1,a+1,c,c+1);}
const dm=o.deckc!==undefined?new THREE.MeshLambertMaterial({color:o.deckc,side:THREE.DoubleSide}):new THREE.MeshLambertMaterial({map:tahta(o.deck[0],o.deck[1]),side:THREE.DoubleSide});
mesh(pos,null,idx,dm,uv);
pos=[];col=[];idx=[];
const cw=rgb(o.ic),cr=rgb(o.rc);
function quad(a,b,c,d,cc){const n=pos.length/3;[a,b,c,d].forEach(p=>{pos.push(p[0],p[1],p[2]);col.push(...cc);});idx.push(n,n+1,n+2,n+2,n+1,n+3);}
for(let i=0;i<N-1;i++){
const s=secs[i],t=secs[i+1];
[-1,1].forEach(sd=>{
const si=Math.max(0,s.xt-0.1),ti=Math.max(0,t.xt-0.1);
quad([sd*s.xd,dk,s.z],[sd*si,s.yt,s.z],[sd*t.xd,dk,t.z],[sd*ti,t.yt,t.z],cw);
quad([sd*si,s.yt+0.006,s.z],[sd*s.xt,s.yt+0.006,s.z],[sd*ti,t.yt+0.006,t.z],[sd*t.xt,t.yt+0.006,t.z],cr);
});
}
{const s=secs[N-1],si=Math.max(0,s.xt-0.1);
quad([-s.xd,dk,z1-0.02],[-si,s.yt,z1-0.02],[s.xd,dk,z1-0.02],[si,s.yt,z1-0.02],cw);
quad([-s.xt,s.yt+0.006,z1],[s.xt,s.yt+0.006,z1],[-si,s.yt+0.006,z1-0.1],[si,s.yt+0.006,z1-0.1],cr);}
mesh(pos,col,idx,vc);
return g;
}
function kabinN(g,o){
const y0=o.y0||K,z=o.z,hh=o.h,fr=o.frame||0xcfd4d8;
bx(g,o.w,hh,o.d,o.c,0,y0+hh/2,z);
bx(g,o.w+0.3,0.1,o.d+0.3,o.roof,0,y0+hh+0.05,z);
bx(g,o.w+0.3,0.06,0.06,fr,0,y0+hh+0.0,z-o.d/2-0.14);
const wy=y0+hh*0.62,wh=hh*0.36,n=o.fw||3,pw=(o.w-0.25)/n-0.1;
for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(pw+0.1);
bx(g,pw+0.1,wh+0.1,0.03,fr,x,wy,z-o.d/2-0.004);pn(g,pw,wh,x,wy,z-o.d/2-0.022,0);}
const sn=o.sw||2,sp=(o.d-0.5)/sn-0.1;
[-1,1].forEach(sd=>{for(let j=0;j<sn;j++){const zz=z+(j-(sn-1)/2)*(sp+0.1);
bx(g,0.03,wh+0.1,sp+0.1,fr,sd*(o.w/2+0.004),wy,zz);pn(g,sp,wh,sd*(o.w/2+0.022),wy,zz,Math.PI/2);}});
bx(g,o.w-0.1,0.1,0.02,o.roof,0,y0+0.06,z-o.d/2-0.01);
}
function korkulukN(g,x,z0,z1,y,hh,c){
const n=Math.max(2,Math.round(Math.abs(z1-z0)/0.75)+1),len=Math.abs(z1-z0);
for(let i=0;i<n;i++)cl(g,0.022,0.022,hh,c,x,y+hh/2,z0+(z1-z0)*i/(n-1),5);
bx(g,0.035,0.035,len,c,x,y+hh,(z0+z1)/2);bx(g,0.03,0.03,len,c,x,y+hh*0.5,(z0+z1)/2);
}
function sandik(g,x,y,z,c,ry){const m=bx(g,0.52,0.32,0.38,c,x,y+0.16,z);m.rotation.y=ry||0;bx(g,0.5,0.03,0.36,0x333333,x,y+0.33,z).rotation.y=ry||0;}
function varil(g,x,y,z,r,h,c){cl(g,r,r*0.92,h,c,x,y+h/2,z,10);[0.22,0.78].forEach(f=>cl(g,r*1.02,r*1.02,0.04,0x2a2a2a,x,y+h*f,z,10));}
function disMotorN(g,x,z,c,k){const s=k||1;
bx(g,0.38*s,0.62*s,0.46*s,c,x,K+0.5*s,z);bx(g,0.4*s,0.12*s,0.48*s,0x222222,x,K+0.84*s,z);
cl(g,0.07,0.06,0.95*s,0x555c63,x,K-0.05,z+0.1*s,6);
parca(new THREE.ConeGeometry(0.15*s,0.34*s,7),mt(0x9aa0a6),x,K-0.58,z+0.1*s,g).rotation.x=Math.PI/2;
bx(g,0.5*s,0.05,0.28*s,0x555c63,x,K-0.45,z+0.05*s);}
function bayrak(g,x,y,z,c,w,h){const b=new THREE.Mesh(new THREE.PlaneGeometry(w||0.5,h||0.3),mt(c,{side:THREE.DoubleSide}));b.position.set(x+(w||0.5)/2,y,z);g.add(b);}
function yelken(g,w,h,x,y,z,bulge,c,map){
const geo=new THREE.PlaneGeometry(w,h,6,5),p=geo.attributes.position;
for(let i=0;i<p.count;i++){const u=p.getX(i)/w+0.5,v=p.getY(i)/h+0.5;
p.setXYZ(i,p.getX(i),p.getY(i),-bulge*Math.sin(Math.PI*u)*(0.4+0.6*Math.sin(Math.PI*Math.min(1,v*0.8+0.1))));}
geo.computeVertexNormals();
const m=new THREE.Mesh(geo,map?new THREE.MeshLambertMaterial({map:map,side:THREE.DoubleSide}):mt(c,{side:THREE.DoubleSide,emissive:0x0e0e0e}));
m.position.set(x,y,z);g.add(m);return m;
}
function tSandal(g){
const h=govde({z0:-4.5,z1:3.5,B:1.6,zb:-0.8,zs:1.8,sB:0.82,bp:1.9,kp:2.4,ykm:-0.1,yTip:K+0.3,bh:0.2,sheer:0.42,sheerS:0.1,fl:0.1,q:2.0,
bands:[{y:0.3,c:0x5a3b25,n:2},{y:0.54,c:0xdccaa6},{y:0.78,c:0x9a6b3e},{y:1.0,c:0xdccaa6},{y:9,c:0x9a6b3e,n:2}],
ic:0xe9dcc0,rc:0x6b4a2b,tc:0x9a6b3e,deck:['#aa8350','#9b7448']});
g.add(h);
[-1.9,0.2].forEach(z=>{bx(g,2.5,0.07,0.42,0xb08455,0,K+0.34,z);[-1,1].forEach(s=>bx(g,0.07,0.3,0.34,0x6b4a2b,s*1.15,K+0.17,z));});
[-1,1].forEach(s=>{
const o=new THREE.Group();o.position.set(s*1.5,K+0.34,-0.9);o.rotation.y=s>0?-0.3:Math.PI+0.3;o.rotation.z=-0.1;g.add(o);
const sh=cl(o,0.032,0.032,3.0,0xc9a56b,0.5,0,0,6);sh.rotation.z=Math.PI/2;
bx(o,0.65,0.03,0.2,0xe8d9b4,2.0,0,0);
cl(g,0.03,0.03,0.2,0x333333,s*1.52,K+0.26,-0.9,5);
});
cl(g,0.03,0.03,1.3,0x6b4a2b,0,K+0.65,3.0,6);
bx(g,0.18,0.22,0.18,0x222222,0,K+1.38,3.0);isik(g,0.08,0xffd27a,0,K+1.38,3.0);bx(g,0.22,0.04,0.22,0x222222,0,K+1.52,3.0);
cl(g,0.022,0.022,1.1,0x6b4a2b,0,K+1.0,-4.3,5);bayrak(g,0,K+1.45,-4.3,0xe53935);
cl(g,0.2,0.17,0.36,0x1e5fa8,1.0,K+0.18,1.2,10);halkaT(g,0.2,0.02,0xdddddd,1.0,K+0.36,1.2).rotation.x=Math.PI/2;
const tc=parca(new THREE.TorusGeometry(0.26,0.06,6,12),mt(0xd9c9a3),-0.8,K+0.07,1.4,g);tc.rotation.x=Math.PI/2;
}
function tMotor(g){
const h=govde({z0:-4.5,z1:3.5,B:1.6,zb:-0.6,zs:1.7,sB:0.8,bp:2.0,kp:2.5,ykm:-0.1,yTip:K+0.1,bh:0.42,sheer:0.5,sheerS:0.05,fl:0.12,q:2.2,
bands:[{y:0.3,c:0x7d241d,n:3},{y:0.42,c:0xf4f1ea},{y:1.2,c:0x2166a8,n:2},{y:9,c:0xf4f1ea}],
ic:0xf4f1ea,rc:0xcfc7b4,tc:0x2166a8,deck:['#b99461','#a98553']});
g.add(h);
kabinN(g,{z:2.5,w:2.0,h:1.7,d:1.9,c:0xf4f1ea,roof:0x2166a8,fw:3,sw:2});
bx(g,0.5,0.22,0.5,0x2166a8,0.55,K+1.9,2.7);bx(g,0.18,0.18,0.18,0xf4f1ea,-0.6,K+1.9,2.0);
cl(g,0.04,0.05,2.2,0xeeeeee,0,K+2.9,2.7,6);bx(g,1.0,0.04,0.04,0xeeeeee,0,K+3.4,2.7);
isik(g,0.07,0x33dd55,0.5,K+3.4,2.7);isik(g,0.07,0xff3b30,-0.5,K+3.4,2.7);isik(g,0.08,0xffffff,0,K+4.05,2.7);
cl(g,0.012,0.012,0.9,0x222222,0.3,K+4.5,2.7,4);
bayrak(g,0,K+3.85,2.7,0xe53935,0.45,0.28);
ip(g,[0,K+3.9,2.7,0,K+0.9,-3.9, 0,K+3.5,2.7,1.15,K+0.5,2.2, 0,K+3.5,2.7,-1.15,K+0.5,2.2],0x2b2118);
cl(g,0.18,0.2,0.36,0x333a40,0,K+0.18,-2.8,10);bx(g,0.04,0.04,0.5,0x333a40,0.18,K+0.3,-2.8);
sandik(g,-0.85,K,0.5,0xf2b705,0.15);sandik(g,-0.85,K+0.33,0.52,0x2f7fc1,-0.1);sandik(g,-0.35,K,0.95,0x2f7fc1,0.3);sandik(g,0.9,K,-0.4,0xf2b705,-0.2);
kre(g,0.42,0x3d5a3a,0.85,K+0.12,0.9,1.1,0.4,1.1);
halkaT(g,0.26,0.05,0xd9c9a3,-0.8,K+0.06,-1.4).rotation.x=Math.PI/2;
[-1,1].forEach(s=>[-0.3,0.55,1.4].forEach(z=>{const x=h.userData.xAt(z,K+0.4)+0.06;cl(g,0.08,0.08,0.34,0xf4f1ea,s*x,K+0.15,z,8);cl(g,0.012,0.012,0.2,0x222222,s*(x-0.02),K+0.45,z,4);}));
disMotorN(g,0,3.75,0x2a3036,1);
}
function tGemi(g){
const h=govde({z0:-4.5,z1:3.5,B:1.6,zb:-0.7,zs:1.7,sB:0.8,bp:1.8,kp:2.2,ykm:-0.1,yTip:K+0.15,bh:0.66,sheer:0.5,sheerS:0.05,fl:0.16,q:2.1,
bands:[{y:0.32,c:0x8c1c1c,n:3},{y:0.44,c:0xf0f0f0},{y:1.34,c:0x17314d,n:2},{y:9,c:0xdadde2}],
ic:0xdadde2,rc:0xffc107,tc:0x17314d,deck:['#8d8f93','#7f8185']});
g.add(h);
kabinN(g,{z:2.6,w:2.4,h:1.3,d:1.8,c:0xf5f5f5,roof:0xc62828,fw:3,sw:2,frame:0xaaaaaa});
kabinN(g,{z:2.2,w:2.5,h:0.95,d:1.4,y0:K+1.3,c:0xf5f5f5,roof:0xc62828,fw:4,sw:2,frame:0xaaaaaa});
cl(g,0.3,0.34,1.0,0x1d1d1f,0,K+2.7,3.05,10);cl(g,0.35,0.35,0.28,0xc62828,0,K+2.82,3.05,10);cl(g,0.36,0.36,0.08,0xf5f5f5,0,K+2.68,3.05,10);
cl(g,0.05,0.06,2.6,0xeeeeee,0,K+4.3,2.0,6);bx(g,1.5,0.04,0.04,0xeeeeee,0,K+4.6,2.0);
cl(g,0.05,0.05,0.2,0x333333,0,K+3.65,2.1,6);bx(g,0.95,0.05,0.14,0xdddddd,0,K+3.78,2.1);
isik(g,0.08,0xffffff,0,K+5.65,2.0);isik(g,0.07,0x33dd55,0.7,K+4.6,2.0);isik(g,0.07,0xff3b30,-0.7,K+4.6,2.0);
[-1,1].forEach(s=>{isik(g,0.07,s>0?0x33dd55:0xff3b30,s*1.3,K+1.92,1.6);halkaT(g,0.2,0.055,0xe53935,s*1.28,K+0.75,2.6,Math.PI/2);});
cl(g,0.09,0.11,2.3,0x6a737a,0,K+1.15,-1.3,8);
kol(g,0,K+2.3,-1.3,2.8,-1.2,0,0.05,0x6a737a);
ip(g,[0,K+2.3,-1.3,0,K+3.2,-3.4, 0,K+2.3,-1.3,0,K+3.0,0.7],0x222222);
const dr=cl(g,0.34,0.34,0.7,0xe8761a,1.0,K+0.5,1.0,12);dr.rotation.z=Math.PI/2;
[0.34,-0.34].forEach(d=>cl(g,0.5,0.5,0.05,0x444a50,1.0+d,K+0.5,1.0,12).rotation.z=Math.PI/2);
sandik(g,-0.9,K,0.3,0xf2b705,0.1);sandik(g,-0.9,K,-0.35,0x2f7fc1,-0.15);sandik(g,-0.9,K+0.33,-0.0,0x2f7fc1,0.2);
[-1,1].forEach(s=>isik(g,0.1,0xfff0a0,s*0.8,K+1.45,1.7));
}
function tBot(g){
const h=govde({z0:-4.5,z1:3.5,B:1.5,zb:-1.0,zs:1.5,sB:0.86,bp:1.5,kp:2.0,ykm:-0.1,yTip:K+0.05,bh:0.16,sheer:0.4,sheerS:0.05,fl:0.14,q:2.0,
bands:[{y:0.28,c:0x233342,n:3},{y:0.4,c:0x00bcd4},{y:0.55,c:0xfafafa},{y:0.62,c:0x00bcd4},{y:9,c:0xfafafa,n:2}],
ic:0xe9edf0,rc:0xcfd8dc,tc:0xfafafa,deck:['#d7dcdf','#cfd5d9']});
g.add(h);
bx(g,1.8,0.7,0.7,0x263238,0,K+0.35,1.95);bx(g,1.84,0.06,0.74,0x00bcd4,0,K+0.72,1.95);
halkaT(g,0.2,0.025,0x111111,0,K+0.9,1.75,0).rotation.x=-0.5;
const ws=new THREE.Mesh(new THREE.PlaneGeometry(1.7,0.55),new THREE.MeshLambertMaterial({color:0x9fd3ee,transparent:true,opacity:0.42,side:THREE.DoubleSide}));ws.position.set(0,K+1.0,1.68);ws.rotation.x=-0.45;g.add(ws);
[-0.85,0.85].forEach(s=>{kol(g,s,K+0.72,1.9,0.78,-0.45+0,0,0.03,0xcfd8dc,5);});
bx(g,1.8,0.04,0.05,0xcfd8dc,0,K+1.28,1.5);
[-0.45,0.45].forEach(x=>{bx(g,0.5,0.45,0.5,0x263238,x,K+0.23,2.9);bx(g,0.5,0.12,0.5,0xfafafa,x,K+0.5,2.9);});
bx(g,1.55,0.35,0.6,0x263238,0,K+0.18,3.2);bx(g,1.55,0.2,0.1,0x37474f,0,K+0.55,3.45);
bx(g,1.1,0.12,1.3,0xfafafa,0,K+0.06,-2.5);
[-1,1].forEach(s=>korkulukN(g,s*0.55,-3.5,-3.0,K,0.25,0xcfd8dc));
[-0.55,0.55].forEach(x=>disMotorN(g,x,3.7,0xff1744,1.1));
cl(g,0.015,0.015,1.7,0xcfd8dc,0.8,K+1.0,3.0,5);isik(g,0.05,0xffffff,0.8,K+1.88,3.0);
}
function tBuz(g){
const h=govde({z0:-4.5,z1:3.5,B:1.6,zb:-0.6,zs:1.7,sB:0.82,bp:2.6,kp:1.7,ykm:-0.1,yTip:K-0.25,bh:0.55,sheer:0.3,sheerS:0.05,fl:0.14,q:2.1,
bands:[{y:0.44,c:0x7f1a1a,n:3},{y:0.58,c:0xff7a1a},{y:1.3,c:0x274b70,n:2},{y:9,c:0xff7a1a}],
ic:0xe4651a,rc:0x1b3550,tc:0x274b70,deck:['#7d8790','#6f7982']});
g.add(h);
kabinN(g,{z:2.6,w:2.4,h:1.2,d:1.9,c:0xff7a1a,roof:0xeeeeee,fw:3,sw:2,frame:0xeeeeee});
kabinN(g,{z:2.3,w:2.2,h:0.9,d:1.4,y0:K+1.2,c:0xf5f5f5,roof:0xff7a1a,fw:4,sw:2,frame:0xdddddd});
cl(g,0.3,0.32,0.9,0xff7a1a,0,K+2.75,3.15,10);cl(g,0.31,0.31,0.25,0x1d1d1f,0,K+3.3,3.15,10);
cl(g,0.04,0.05,1.9,0xeeeeee,0,K+3.8,2.0,6);cl(g,0.5,0.5,0.05,0xdddddd,0,K+4.8,2.0,12);bx(g,1.0,0.04,0.08,0xdddddd,0,K+4.9,2.0);
[-0.7,0.7].forEach(x=>{cl(g,0.1,0.12,0.22,0x333333,x,K+2.55,2.0,8);isik(g,0.08,0xfff3b0,x,K+2.55,1.9);});
cl(g,0.14,0.16,1.4,0xff7a1a,-0.95,K+0.7,0.8,8);kol(g,-0.95,K+1.4,0.8,3.0,-1.0,-0.25,0.07,0xff7a1a);
ip(g,[-1.5,K+3.1,0.0,-1.65,K-0.3,-0.3],0x222222);bx(g,0.12,0.18,0.12,0x222222,-1.65,K-0.2,-0.3);
[-0.5,0.5].forEach(x=>{cl(g,0.1,0.14,0.28,0xffc107,x,K+0.14,-3.2,8);});
cl(g,0.02,0.02,1.3,0xeeeeee,0.9,K+3.7,2.5,5);bayrak(g,0.9,K+4.2,2.5,0xe53935,0.4,0.25);
halkaT(g,0.2,0.055,0xe53935,1.25,K+0.75,2.7,Math.PI/2);halkaT(g,0.2,0.055,0xe53935,-1.25,K+0.75,2.7,Math.PI/2);
}
function tKorsan(g){
const h=govde({z0:-4.5,z1:3.5,B:1.6,zb:-0.5,zs:1.2,sB:0.8,bp:1.7,kp:2.0,ykm:-0.1,yTip:K+0.1,bh:0.56,sheer:0.8,sheerS:0.9,fl:0.06,q:2.1,
bands:[{y:0.34,c:0x251810,n:3},{y:0.5,c:0xd4a017},{y:1.08,c:0x5b3820,n:2},{y:1.17,c:0xd4a017},{y:9,c:0x4b2e1a}],
ic:0x6b4a2b,rc:0xd4a017,tc:0x3a2412,deck:['#7a5530','#6b4928']});
g.add(h);
const gx=(z,y)=>h.userData.xAt(z,y);
[-1.4,-0.4,0.6].forEach(z=>[-1,1].forEach(s=>{
const y=K+0.3,x=gx(z,y);
pn(g,0.34,0.26,s*(x+0.012),y,z,s*Math.PI/2,mt(0x120a05,{side:THREE.DoubleSide}));
const c=cl(g,0.075,0.09,0.34,0x1b1b1b,s*(x+0.1),y,z,8);c.rotation.z=Math.PI/2;
}));
bx(g,2.3,1.0,1.9,0x4a2d18,0,K+0.5,2.55);bx(g,2.5,0.1,2.1,0xd4a017,0,K+1.02,2.55);
bx(g,2.3,0.07,1.9,0x6b4928,0,K+1.1,2.55);
[-0.7,0,0.7].forEach(x=>{bx(g,0.4,0.32,0.03,0xffc65a,x,K+0.55,3.52);bx(g,0.46,0.38,0.02,0xd4a017,x,K+0.55,3.505);isik(g,0.03,0xffe8a0,x,K+0.55,3.54);});
[-1,1].forEach(s=>{korkulukN(g,s*1.1,1.65,3.4,K+1.1,0.5,0x2b1a0f);cl(g,0.03,0.03,0.7,0x2b1a0f,s*1.1,K+1.5,3.4,5);isik(g,0.1,0xffcf5a,s*1.1,K+1.9,3.4);});
bx(g,2.3,0.5,0.06,0x2b1a0f,0,K+1.35,1.55);
const masts=[[-3.85,6.4,0.07],[1.95,9.0,0.12],[3.05,5.8,0.07]];
masts.forEach(m=>cl(g,m[2]*0.75,m[2],m[1],0x5a3d22,0,K+m[1]/2+(m[0]>1?1.1:0),m[0],8));
const msk=kafatasDoku();
[[4.5,2.1,K+3.6],[3.5,1.9,K+5.9],[2.4,1.4,K+7.8]].forEach((r,i)=>{
cl(g,0.045,0.045,r[0]+0.5,0x5a3d22,0,r[2]+r[1]/2,1.95,6).rotation.z=Math.PI/2;
yelken(g,r[0],r[1],0,r[2],1.8,0.55-i*0.1,0x2b2b2f,i===0?msk:null);
});
[[3.4,1.8,K+3.1],[2.6,1.5,K+5.0]].forEach((r,i)=>{
cl(g,0.04,0.04,r[0]+0.5,0x5a3d22,0,r[2]+r[1]/2,-3.85,6).rotation.z=Math.PI/2;
yelken(g,r[0],r[1],0,r[2],-3.95,0.5-i*0.1,0x2b2b2f);
});
{const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,3.4,-0.2,0,0,-2.1],3));tg.setIndex([0,1,2]);tg.computeVertexNormals();
const t=new THREE.Mesh(tg,mt(0x3a3a3f,{side:THREE.DoubleSide,emissive:0x0e0e0e}));t.position.set(0,K+2.4+1.1,3.05);g.add(t);}
cl(g,0.42,0.3,0.28,0x4a2d18,0,K+6.4,1.95,10);halkaT(g,0.42,0.025,0x2b1a0f,0,K+6.6,1.95).rotation.x=Math.PI/2;
const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.8),new THREE.MeshLambertMaterial({map:msk,side:THREE.DoubleSide}));fl.position.set(0.62,K+10.0,1.95);g.add(fl);
kol(g,0,K+0.9,-4.1,2.9,-1.15,0,0.07,0x5a3d22,6);
kre(g,0.16,0xd4a017,0,K+0.35,-4.55,1,1,1.3);parca(new THREE.ConeGeometry(0.08,0.3,6),mt(0xd4a017),0,K+0.28,-4.8,g).rotation.x=-Math.PI/2;
const mt1=K+8.8,mt0=K+6.2,mz=1.95;
const L=[0,mt1,mz,0,K+6.4,-3.85, 0,K+6.4,-3.85,0,K+1.9,-6.7, 0,mt1,mz,0,K+3.2,3.05, 0,K+6.0,-3.85,0,K+0.8,-4.7];
[-1,1].forEach(s=>{[-0.6,0.4,1.3].forEach(z=>L.push(0,K+5.6,mz,s*1.45,K+0.6,z+0.2));[-3.0,-3.6].forEach(z=>L.push(0,K+4.6,-3.85,s*0.5,K+0.6,z));});
ip(g,L,0x1a120a);
varil(g,-0.9,K,-1.7,0.26,0.55,0x7a5430);varil(g,0.95,K,-2.0,0.24,0.5,0x7a5430);
bx(g,0.6,0.35,0.4,0x5a3d22,0.9,K+0.17,0.3).rotation.y=0.2;bx(g,0.62,0.07,0.42,0xd4a017,0.9,K+0.37,0.3).rotation.y=0.2;
}
function tJet(g){
const dk=K-0.08;
const h=govde({N:20,z0:-2.4,z1:1.9,B:0.62,zb:-0.9,zs:0.9,sB:0.86,bp:1.5,kp:2.0,ykm:K-0.5,yTip:K-0.05,bh:0.14,sheer:0.18,sheerS:0.02,fl:0.1,q:2.0,dk:dk,
bands:[{y:K-0.32,c:0x1c2833,n:2},{y:K-0.22,c:0xe53935},{y:9,c:0xffd000,n:1}],
ic:0xffd000,rc:0x222222,tc:0xffd000,deckc:0xffd000});
g.add(h);
kre(g,1,0xffd000,0,dk+0.03,-1.15,0.5,0.2,0.85);
bx(g,0.5,0.03,0.9,0x1c2833,0,dk+0.2,-1.15);
kre(g,1,0x1c1c1c,0,dk+0.17,0.62,0.3,0.12,0.88);
bx(g,0.4,0.05,0.12,0x2b2b2b,0,dk+0.26,1.45);
[-1,1].forEach(s=>{bx(g,0.2,0.04,1.3,0x333333,s*0.42,dk+0.02,0.55);bx(g,0.03,0.02,2.0,0xe53935,s*0.57,dk+0.12,-0.1);});
kol(g,0,dk+0.2,-0.8,0.62,0.45,0,0.045,0x333333,6);bx(g,1.0,0.07,0.07,0x222222,0,dk+0.8,-0.97);
[-1,1].forEach(s=>{cl(g,0.05,0.05,0.16,0x111111,s*0.5,dk+0.8,-0.97,6).rotation.z=Math.PI/2;bx(g,0.06,0.1,0.04,0x333333,s*0.35,dk+0.95,-0.97);});
const ws=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.34),new THREE.MeshLambertMaterial({color:0x9fd3ee,transparent:true,opacity:0.5,side:THREE.DoubleSide}));ws.position.set(0,dk+0.62,-1.38);ws.rotation.x=-0.7;g.add(ws);
const pj=cl(g,0.15,0.2,0.5,0x555a60,0,dk-0.1,2.0,10);pj.rotation.x=Math.PI/2;
bx(g,0.5,0.09,0.2,0x222222,0,dk-0.05,2.25);
isik(g,0.06,0xfff3b0,0,dk+0.12,-1.95);
[-1,1].forEach(s=>korkulukN(g,s*0.12,1.1,1.5,dk+0.2,0.2,0x333333));
}
const TEKNE_FN={sandal:tSandal,motor:tMotor,gemi:tGemi,bot:tBot,buzkiran:tBuz,jetski:tJet,korsan:tKorsan};
function birles(g){
const par=g.parent,px=g.position.x,py=g.position.y,pz=g.position.z,rx=g.rotation.x,ry=g.rotation.y,rz=g.rotation.z,sx=g.scale.x,sy=g.scale.y,sz=g.scale.z;
try{
if(par)par.remove(g);
g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.set(1,1,1);
g.updateMatrixWorld(true);
const list=[];g.traverse(o=>{if(o.isMesh&&o!==g&&o.geometry&&o.material&&!o.userData.keep)list.push(o);});
const mp=new Map();
list.forEach(m=>{
const mat=m.material,geo=m.geometry;
if(Array.isArray(mat)||mat.map||mat.vertexColors||mat.transparent||!geo.attributes.position||!geo.attributes.normal||!m.matrixWorld)return;
const gg=geo.clone();gg.applyMatrix4(m.matrixWorld);
const P=gg.attributes.position.array,N=gg.attributes.normal.array,I=gg.index?gg.index.array:null;
let e=mp.get(mat);if(!e){e={p:[],n:[],i:[],o:0};mp.set(mat,e);}
for(let k=0;k<P.length;k++){e.p.push(P[k]);e.n.push(N[k]);}
if(I)for(let k=0;k<I.length;k++)e.i.push(I[k]+e.o);else for(let k=0;k<P.length/3;k++)e.i.push(k+e.o);
e.o+=P.length/3;
if(m.parent)m.parent.remove(m);
});
mp.forEach((e,mat)=>{
const ge=new THREE.BufferGeometry();
ge.setAttribute('position',new THREE.Float32BufferAttribute(e.p,3));
ge.setAttribute('normal',new THREE.Float32BufferAttribute(e.n,3));
ge.setIndex(e.i);
g.add(new THREE.Mesh(ge,mat));
});
}catch(err){}
g.position.set(px,py,pz);g.rotation.set(rx,ry,rz);g.scale.set(sx,sy,sz);
if(par)par.add(g);
}
function tekneYap(stil){
const g=new THREE.Group();
(TEKNE_FN[stil]||tSandal)(g);
birles(g);
return g;
}
_y('Yükleniyor: 05t-tekne-olta');
const tekneOwn=new THREE.Group();
let tekne=tekneOwn;
const tasiyici=new THREE.Group();tasiyici.rotation.order='YXZ';tasiyici.visible=false;scene.add(tasiyici);
const tekPl=new THREE.PointLight(0xffd9a0,0,16);tekPl.position.set(0,K+2.4,0.2);
function tekIdx(){return yolcu?yolcu.tk:D.tekne;}
function tekJet(){return !!TEKNELER[tekIdx()].jet;}
function tekGoz(){return tekJet()?2.3:2.6;}
function tekneDoldur(grp,idx){
while(grp.children.length)grp.remove(grp.children[0]);
const g=tekneYap(TEKNELER[idx].stil);
while(g.children.length)grp.add(g.children[0]);
golge(grp);
}
function tekneKur(){
tekneDoldur(tekneOwn,D.tekne);
tekneOwn.add(tekPl);
if(typeof motorKur==='function')motorKur();
}
tekneOwn.rotation.order='YXZ';
tekneOwn.position.set(0,0,-30);scene.add(tekneOwn);
tekneKur();
const rod=new THREE.Group();
function rodKur(){
while(rod.children.length)rod.remove(rod.children[0]);
rod.add(oltaModel(OLTALAR[D.olta]));
}
rod.position.set(0.32,-0.38,-0.55);rod.rotation.x=-1.05;rod.rotation.z=-0.15;
camera.add(rod);rodKur();
_y('Yükleniyor: 08-adalar');
const DUKKAN_RENK={tropik:[0xf6e3b5,0xd8b25a],kayalik:[0xb9b1a3,0x5b6670],buzul:[0xe6f4ff,0xeef6ff],korsan:[0x4b3a2a,0x7a1f1f]};
function iskeleYap(a){
const d=a.dir,cx=a.cx,sz=a.sz,g=new THREE.Group();
const t1=tahtaDoku();t1.repeat.set(3,6);const t2=tahtaDoku();t2.repeat.set(6,3);
kutu(8,0.4,27.5,new THREE.MeshLambertMaterial({map:t1}),cx,0.8,sz+d*12.25,g);
kutu(17.6,0.4,11.4,new THREE.MeshLambertMaterial({map:t2}),cx,0.83,sz+d*6,g);
for(let p=0;p<=25;p+=5){silindir(0.22,0.22,4,8,mKoyuAhsap,cx-3.7,-0.6,sz+d*p,g);silindir(0.22,0.22,4,8,mKoyuAhsap,cx+3.7,-0.6,sz+d*p,g);}
silindir(0.22,0.22,4,8,mKoyuAhsap,cx-8.8,-0.6,sz+d*4,g);silindir(0.22,0.22,4,8,mKoyuAhsap,cx+8.8,-0.6,sz+d*4,g);
[[-3.6,16],[3.6,16],[-3.6,24],[3.6,24]].forEach(p=>{
silindir(0.06,0.06,2.4,6,mKoyu,cx+p[0],2.2,sz+d*p[1],g);
const l=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),mIsik);l.position.set(cx+p[0],3.5,sz+d*p[1]);g.add(l);
});
const rn=DUKKAN_RENK[a.tema]||[0xf3dfb8,0xb23a2e];
kutu(6,4,5,mat(rn[0]),cx-4,3.03,sz+d*6,g);
const ciS=new THREE.Shape();ciS.moveTo(-3.6,0);ciS.lineTo(3.6,0);ciS.lineTo(0,2.2);ciS.lineTo(-3.6,0);
const cati=new THREE.Mesh(new THREE.ExtrudeGeometry(ciS,{depth:5.8,bevelEnabled:false}),mat(rn[1]));
cati.position.set(cx-4,5.03,sz+d*6-2.9);g.add(cati);
const zf=sz+d*8.52,ry=d===1?0:Math.PI;
const kapi=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.2),mat(0x5b3a1e));kapi.position.set(cx-4,2.13,zf);kapi.rotation.y=ry;g.add(kapi);
[-6,-2].forEach(x=>{const pn=new THREE.Mesh(new THREE.PlaneGeometry(1,1),pencereDis);pn.position.set(cx+x,3.2,zf);pn.rotation.y=ry;g.add(pn);});
const tb=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.9),new THREE.MeshBasicMaterial({map:yaziDoku(a.dukkan)}));tb.position.set(cx-4,4.5,sz+d*8.54);tb.rotation.y=ry;g.add(tb);
kutu(1,1,1,mAhsap,cx+4,1.53,sz+d*8,g);kutu(0.9,0.9,0.9,mAhsap,cx+5.1,1.48,sz+d*7.6,g);kutu(0.8,0.8,0.8,mAhsap,cx+4.5,2.4,sz+d*7.8,g);
silindir(0.45,0.45,1.1,12,mMavi,cx+6.5,1.58,sz+d*7,g);silindir(0.45,0.45,1.1,12,mKirmizi,cx+7.5,1.58,sz+d*7.5,g);
scene.add(g);golge(g);
}
ADALAR.forEach(a=>{if(a.id!=='liman')iskeleYap(a);});
function kulube(x,z,renk,cati,s){
const g=new THREE.Group(),h=landH(x,z);
kutu(3*s,2*s,3*s,mat(renk),0,1*s,0,g);
const c=new THREE.Mesh(new THREE.ConeGeometry(2.8*s,1.8*s,4),mat(cati));c.position.y=2.9*s;c.rotation.y=Math.PI/4;g.add(c);
g.position.set(x,h-0.2,z);scene.add(g);golge(g);
}
function adaSusleri(){
let a=ADA.palmiye,R=rng(5);
for(let i=0;i<4;i++){const p=adaNokta(a,R,0.45,0.7,0.9);if(p)kulube(p.x,p.z,0xe8c98a,0xd8b25a,1);}
a=ADA.kayalik;R=rng(6);
for(let i=0;i<2;i++){const p=adaNokta(a,R,0.3,0.55,2);if(p)kulube(p.x,p.z,0x9a8f80,0x5b6670,1.2);}
a=ADA.buzul;R=rng(7);
for(let i=0;i<3;i++){const p=adaNokta(a,R,0.25,0.6,0.8);if(p){const ig=new THREE.Mesh(new THREE.SphereGeometry(2,12,8,0,6.283,0,1.57),mat(0xf4faff));ig.position.set(p.x,p.y-0.2,p.z);scene.add(ig);kutu(1,1.2,1,mat(0x223344),p.x,p.y+0.4,p.z+1.9,scene);}}
a=ADA.korsan;R=rng(8);
for(let i=0;i<3;i++){const p=adaNokta(a,R,0.3,0.6,1.5);if(p){const c=new THREE.Mesh(new THREE.ConeGeometry(2.2,2.6,4),mat(0x8a2a2a));c.position.set(p.x,p.y+1.2,p.z);c.rotation.y=R()*3;scene.add(c);}}
const p=adaNokta(a,R,0.55,0.8,0.5);
if(p){const w=tekneYap('korsan');w.position.set(p.x,p.y+0.4,p.z);w.rotation.z=0.35;w.rotation.y=1.2;scene.add(w);golge(w);}
}
adaSusleri();
const npcler=[];
TUCCARLAR.forEach(t=>{
const a=ADA[t.ada],g=npcYap(t);
g.position.set(t.tx,1.0,t.tz);g.rotation.y=a.dir===1?0:Math.PI;scene.add(g);golge(g);
const et=etiketYap(t.ad+' - '+t.unvan);et.position.set(t.tx,3.1,t.tz);scene.add(et);
const isTex=isaretDoku('!','#f9a825'),isTex2=isaretDoku('?','#43a047');
const is=new THREE.Sprite(new THREE.SpriteMaterial({map:isTex,transparent:true,depthWrite:false}));
is.scale.set(0.7,0.7,1);is.position.set(t.tx,3.9,t.tz);scene.add(is);
npcler.push({t:t,g:g,is:is,tex1:isTex,tex2:isTex2,ry:g.rotation.y});
});
function npcGuncelle(t,px,pz){
npcler.forEach(n=>{
const dx=px-n.t.tx,dz=pz-n.t.tz,d=Math.hypot(dx,dz);
const u=n.g.userData;
if(d<30){
let da=Math.atan2(dx,dz)-n.ry;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;
u.bas.rotation.y=Math.max(-1,Math.min(1,da));
u.kollar[1].rotation.z=Math.PI*0.8+Math.sin(t*6)*0.3;
} else {u.bas.rotation.y=Math.sin(t*0.5+n.ry)*0.3;u.kollar[1].rotation.z=0;}
n.is.position.y=3.9+Math.sin(t*3)*0.12;
});
}
_y('Yükleniyor: 05b-olta-nesneleri');
const lineGeo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);
const misina=new THREE.Line(lineGeo,new THREE.LineBasicMaterial({color:0xffffff}));
misina.frustumCulled=false;misina.visible=false;scene.add(misina);
const samandira=new THREE.Group();
samandira.add(new THREE.Mesh(new THREE.SphereGeometry(0.2,12,10),new THREE.MeshLambertMaterial({color:0xffffff})));
const sUst=new THREE.Mesh(new THREE.SphereGeometry(0.2,12,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xe53935}));sUst.position.y=0.01;samandira.add(sUst);
silindir(0.02,0.02,0.3,5,mBeyaz,0,0.3,0,samandira);
samandira.visible=false;scene.add(samandira);
const halka=new THREE.Mesh(new THREE.RingGeometry(0.3,0.38,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.6,side:THREE.DoubleSide,depthWrite:false}));
halka.rotation.x=-Math.PI/2;halka.visible=false;scene.add(halka);
_y('Yükleniyor: 10-kontrol');
const oyuncu={x:0,z:0.6,yaw:0,pitch:-0.1};
const YURU=2.2;
let yer='tekne';      // tekne | kara | ev
let kx=0,kz=-45;      // limanda dünya konumu
let ex=0,ez=2.6;      // evin içindeki konum
let yy=0,vy=0;        // zıplama yüksekliği ve hızı
const joy={x:0,y:0,aktif:false,id:null};
const joyEl=document.getElementById('joy'),joyTop=document.getElementById('joyTop');
function joyHareket(t){
const r=joyEl.getBoundingClientRect();
let dx=(t.clientX-(r.left+55))/55,dy=(t.clientY-(r.top+55))/55;
const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}
joy.x=dx;joy.y=dy;
joyTop.style.left=(35+dx*35)+'px';joyTop.style.top=(35+dy*35)+'px';
}
joyEl.addEventListener('touchstart',e=>{const t=e.changedTouches[0];joy.id=t.identifier;joy.aktif=true;joyHareket(t);e.preventDefault();},{passive:false});
joyEl.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(t.identifier===joy.id)joyHareket(t);e.preventDefault();},{passive:false});
function joyBirak(e){for(const t of e.changedTouches)if(t.identifier===joy.id){joy.aktif=false;joy.x=joy.y=0;joyTop.style.left=joyTop.style.top='35px';}}
joyEl.addEventListener('touchend',joyBirak);joyEl.addEventListener('touchcancel',joyBirak);
let bak={id:null,x:0,y:0};
renderer.domElement.addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(t.clientX>innerWidth*0.35&&bak.id===null){bak.id=t.identifier;bak.x=t.clientX;bak.y=t.clientY;}}},{passive:true});
renderer.domElement.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(t.identifier===bak.id){oyuncu.yaw-=(t.clientX-bak.x)*0.005;oyuncu.pitch-=(t.clientY-bak.y)*0.005;oyuncu.pitch=Math.max(-1.2,Math.min(1.2,oyuncu.pitch));bak.x=t.clientX;bak.y=t.clientY;}},{passive:true});
renderer.domElement.addEventListener('touchend',e=>{for(const t of e.changedTouches)if(t.identifier===bak.id)bak.id=null;});
let fareBasili=false;const tus={};
addEventListener('mousedown',e=>{if(e.target===renderer.domElement)fareBasili=true;});
addEventListener('mouseup',()=>fareBasili=false);
addEventListener('mousemove',e=>{if(fareBasili){oyuncu.yaw-=e.movementX*0.004;oyuncu.pitch-=e.movementY*0.004;oyuncu.pitch=Math.max(-1.2,Math.min(1.2,oyuncu.pitch));}});
addEventListener('keydown',e=>tus[e.key.toLowerCase()]=true);
addEventListener('keyup',e=>tus[e.key.toLowerCase()]=false);
_y('Yükleniyor: 09-asama2');
let sx=0,sz=0;
let can=100,bitCd=0,rodKick=0;
const kanEl=document.getElementById('kan'),flasEl=document.getElementById('flas'),btnZiplaEl=document.getElementById('btnZipla');
function pSistem(renk,boyut,n){
const pos=new Float32Array(n*3),vel=new Float32Array(n*3),om=new Float32Array(n);
for(let i=0;i<n;i++)pos[i*3+1]=-1000;
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
const p=new THREE.Points(g,new THREE.PointsMaterial({color:renk,size:boyut,sizeAttenuation:false,transparent:true,opacity:0.9,depthWrite:false,fog:false}));
p.frustumCulled=false;scene.add(p);
let idx=0;
return {
yay:function(x,y,z,vx,vy,vz,omur){const i=idx;idx=(idx+1)%n;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;vel[i*3]=vx;vel[i*3+1]=vy;vel[i*3+2]=vz;om[i]=omur;},
guncelle:function(dt){
for(let i=0;i<n;i++){
if(om[i]>0){
om[i]-=dt;vel[i*3+1]-=9.8*dt;
pos[i*3]+=vel[i*3]*dt;pos[i*3+1]+=vel[i*3+1]*dt;pos[i*3+2]+=vel[i*3+2]*dt;
if(om[i]<=0||pos[i*3+1]<-1.2){om[i]=0;pos[i*3+1]=-1000;}
}
}
g.attributes.position.needsUpdate=true;
}
};
}
const damla=pSistem(0xffffff,5,140),altin=pSistem(0xffd54f,7,140);
function sicra(x,y,z,n,guc,yuk){for(let k=0;k<n;k++){const a=Math.random()*6.28,s=Math.random()*guc;damla.yay(x,y+0.3,z,Math.cos(a)*s,yuk*(0.6+Math.random()*0.6),Math.sin(a)*s,0.8+Math.random()*0.5);}}
function parilti(x,y,z,n,guc){for(let k=0;k<n;k++){const a=Math.random()*6.28,b=Math.random()*3.14-1.57,s=Math.random()*guc;altin.yay(x,y,z,Math.cos(a)*Math.cos(b)*s,Math.sin(b)*s+1,Math.sin(a)*Math.cos(b)*s,0.6+Math.random()*0.6);}}
let balikAnim=null;
const yakalaEl=document.getElementById('yakala');
function balikBaslat(b){
const m=balikModel(b,true);scene.add(m);
const sev=nadirlik(b);
sesBalik(nadirlik(b));
balikAnim={m:m,t:0,dur:[1.1,1.4,1.7,2.2][sev],h:[1.5,3.5,6,9][sev],sev:sev,bas:samandira.position.clone(),b:b};
m.position.copy(balikAnim.bas);
sicra(balikAnim.bas.x,balikAnim.bas.y,balikAnim.bas.z,sev>=1?36:16,3.5,4+sev*2);
if(sev>=2)parilti(balikAnim.bas.x,balikAnim.bas.y+0.5,balikAnim.bas.z,25,4);
if(sev>=3){flasEl.style.transition='none';flasEl.style.opacity=0.85;void flasEl.offsetWidth;flasEl.style.transition='opacity .7s';flasEl.style.opacity=0;}
}
let yakalaZ=0;
function yakalaGoster(b,yeni){
const gs=gorsel('balik',BALIKLAR.indexOf(b));
yakalaEl.innerHTML=(gs?'<img src="'+gs+'">':'')+'<b style="color:'+NADIR_RENK[nadirlik(b)]+'">'+b.ad+'</b><br>'+NADIR_AD[nadirlik(b)]+' • '+b.fiyat+' TL'+(yeni?'<br><span style="color:#ffd54f">Yeni tür! Deftere eklendi</span>':'');
yakalaEl.style.display='block';clearTimeout(yakalaZ);yakalaZ=setTimeout(()=>{yakalaEl.style.display='none';},3800);
}
function balikGuncelle(dt){
const b=balikAnim;if(!b)return;
if(yer==='ev'){scene.remove(b.m);balikAnim=null;return;}
b.t+=dt;
const u=Math.min(b.t/b.dur,1);
const a=camera.rotation.y,fx=-Math.sin(a),fz=-Math.cos(a);
const ex2=camera.position.x+fx*1.3,ey=camera.position.y-0.5,ez2=camera.position.z+fz*1.3;
const x=lr(b.bas.x,ex2,u),z=lr(b.bas.z,ez2,u),y=lr(b.bas.y,ey,u)+4*b.h*u*(1-u);
b.m.position.set(x,y,z);
b.m.rotation.set(0,Math.atan2(-(ez2-b.bas.z),ex2-b.bas.x),u*Math.PI*(2+b.sev*2));
if(b.sev>=1&&Math.random()<0.8)parilti(x,y,z,1,0.6);
if(u>=1){
scene.remove(b.m);
parilti(x,y,z,b.sev>=2?40:10,3);
const yeni=!D.yakalanan[b.b.ad]||D.yakalanan[b.b.ad]<=1;
if(basladi){mesaj((b.sev>=3?'★ EFSANE BALIK ★ ':'')+b.b.ad+' yakaladın!',3000);
yakalaGoster(b.b,yeni);}
balikAnim=null;
}
}
const koepekler=[];
function koepekYap(a,r,yon){
const g=new THREE.Group();
const gri=mat(0x5d6d7a);
const govde=new THREE.Mesh(new THREE.SphereGeometry(0.5,12,8),gri);govde.scale.set(4.5,1.0,1.2);govde.position.y=-0.4;g.add(govde);
const yuz=new THREE.Mesh(new THREE.ConeGeometry(0.28,1.1,4),gri);yuz.position.set(-0.2,0.2,0);yuz.rotation.z=0.15;g.add(yuz);
const kuy=new THREE.Mesh(new THREE.ConeGeometry(0.3,1.0,4),gri);kuy.position.set(-2.3,0.0,0);kuy.rotation.z=0.4;g.add(kuy);
scene.add(g);
koepekler.push({m:g,x:tekne.position.x+Math.cos(a)*r,z:tekne.position.z+Math.sin(a)*r,th:Math.random()*6.28,a:a,r:r,yon:yon});
}
koepekYap(0,28,1);koepekYap(2.1,36,-1);koepekYap(4.2,44,1);
function isir(){
sesIsir();can-=25;bitCd=1.5;
kanEl.style.opacity=0.55;setTimeout(()=>{kanEl.style.opacity=0;},350);
sicra(sx,waveH(sx,sz,saat.elapsedTime),sz,20,2.5,3);
mesaj('Köpek balığı ısırdı! Can: '+Math.max(0,can),1500);
if(can<=0)bayil();
}
function bayil(){
const kayip=Math.floor(D.para*0.2);
D.para-=kayip;can=100;bitCd=3;sesBayil();
const i=enYakinIsk(sx,sz),k=ISK[i];
gecis(()=>{
yer='kara';kx=k.gx;kz=k.gz;oyuncu.yaw=k.d===1?Math.PI:0;oyuncu.pitch=-0.1;yy=0;vy=0;mod='yuru';
mesaj('Bayıldın! Balıkçılar seni '+k.a.ad+' iskelesine çıkardı. '+kayip+' TL kaybettin.',4500);
kaydet();
},900);
}
function koepekGuncelle(dt,t){
const emin=guvenli(sx,sz);let enYakinKoepek=999;
koepekler.forEach(k=>{
let tx,tz,v=3.2,saldir=false;
if(yer==='yuz'&&!emin){tx=sx;tz=sz;v=4.2;saldir=true;}
else{k.a+=dt*0.08*k.yon;tx=tekne.position.x+Math.cos(k.a)*k.r;tz=tekne.position.z+Math.sin(k.a)*k.r;}
const thd=Math.atan2(-(tz-k.z),tx-k.x);
let df=thd-k.th;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;
k.th+=Math.max(-2*dt,Math.min(2*dt,df));
const hiz=saldir?v:(Math.hypot(tx-k.x,tz-k.z)>8?v:1.5);
k.x+=Math.cos(k.th)*hiz*dt;k.z-=Math.sin(k.th)*hiz*dt;
if(!suda(k.x,k.z)){k.x-=Math.cos(k.th)*hiz*dt;k.z+=Math.sin(k.th)*hiz*dt;k.th+=2.5*dt;}
k.m.position.set(k.x,waveH(k.x,k.z,t)-0.2,k.z);
k.m.rotation.y=k.th;
if(saldir){const dd=Math.hypot(sx-k.x,sz-k.z);if(dd<enYakinKoepek)enYakinKoepek=dd;if(bitCd<=0&&dd<2.2){isir();k.th+=Math.PI;}}
});
SES.tehT-=dt;
if(yer==='yuz'&&!emin&&enYakinKoepek<24&&SES.tehT<=0){SES.tehT=0.5+enYakinKoepek*0.04;sesTehlike(enYakinKoepek);}
}
function denizeAt(){
if(gecisde||olta.durum!=='bos')return;sesSicra(true);D.stat.yuz=(D.stat.yuz||0)+1;
const adaylar=[];
if(yer==='tekne'){
const c=Math.cos(tekneYaw),s=Math.sin(tekneYaw),ilk=oyuncu.x>=0?1:-1;
[ilk,-ilk].forEach(sd=>{const lx=sd*3.2,lz=oyuncu.z;adaylar.push([tekne.position.x+lx*c+lz*s,tekne.position.z-lx*s+lz*c]);});
} else {
const k=ISK[enYakinIsk(kx,kz)];
const gen=ic(kx,kz,k.cx-8.8,k.cx+8.8,Math.min(k.sz+k.d*0.3,k.sz+k.d*11.7),Math.max(k.sz+k.d*0.3,k.sz+k.d*11.7));
const edge=gen?9:4,ilk=kx>=k.cx?1:-1;
[ilk,-ilk].forEach(sd=>adaylar.push([k.cx+sd*(edge+2.2),kz]));
}
const a=adaylar.find(p=>suda(p[0],p[1]));
if(!a){mesaj('Buradan suya atlayamazsın.');return;}
if(yer==='tekne')oyuncu.yaw+=tekneYaw;
sx=a[0];sz=a[1];yer='yuz';mod='yuru';yy=0;vy=0;
if(yolcu)yolcuBitir();
sicra(sx,waveH(sx,sz,saat.elapsedTime),sz,50,4,5);
if(!guvenli(sx,sz)){
koepekler.forEach(k=>{
for(let d=0;d<6;d++){const an=Math.random()*6.28,r=25+Math.random()*15,nx=sx+Math.cos(an)*r,nz=sz+Math.sin(an)*r;if(suda(nx,nz)){k.x=nx;k.z=nz;break;}}
});
mesaj('Suya atladın! Köpek balıkları geliyor, tekneye ya da iskeleye yüz ve Tırman tuşuna bas!',4000);
} else {
mesaj('Suya atladın. İskele yakını sığ, köpek balıkları gelmiyor.',3000);
}
}
document.getElementById('btnAt').onclick=denizeAt;
function tirman(){
const c=Math.cos(tekneYaw),s=Math.sin(tekneYaw),dx=sx-tekne.position.x,dz=sz-tekne.position.z;
if(Math.hypot(dx,dz)<5.5){
const lx=dx*c-dz*s,lz=dx*s+dz*c;
oyuncu.x=Math.max(-1.1,Math.min(1.1,lx));oyuncu.z=Math.max(-3.2,Math.min(1.3,lz));
yer='tekne';mod='yuru';oyuncu.yaw-=tekneYaw;yy=0;vy=0;
sicra(sx,waveH(sx,sz,saat.elapsedTime),sz,20,2.5,3);
sesTirman();mesaj('Tekneye tırmandın.');
return;
}
if(AG.rol&&!yolcu){const r=yakinUzakTekne(sx,sz,6.5,true);if(r){if(r.dolu)mesaj('Bu tekne dolu!',2500);else yolcuIste(r.id);return;}}
const e=enYakinYuru(sx,sz);
if(e&&e.d<3.2){
const r=e.r;
let nx=e.x+Math.sign((r[0]+r[1])/2-e.x)*0.8,nz=e.z+Math.sign((r[2]+r[3])/2-e.z)*0.8;
if(!yuruyebilir(nx,nz)){nx=e.x;nz=e.z;}
if(!yuruyebilir(nx,nz)){const k=ISK[enYakinIsk(sx,sz)];nx=k.gx;nz=k.gz;}
kx=nx;kz=nz;yer='kara';yy=0;vy=0;
sesTirman();mesaj('İskeleye tırmandın.');
return;
}
mesaj('Tutunacak yer yok! Tekneye ya da iskeleye yaklaş.',2000);
}
_y('Yükleniyor: 09m-harita');
const haritaEl=document.getElementById('harita'),hctx=haritaEl.getContext('2d');
let haritaBuyuk=false,hKare=0;
haritaEl.onclick=()=>{haritaBuyuk=!haritaBuyuk;haritaEl.className=haritaBuyuk?'buyuk':'';haritaEl.width=haritaEl.height=haritaBuyuk?560:256;hKare=99;};
const ADA_RENK={liman:['#d9c98f','#6f9a4a'],tropik:['#f3e3a8','#3faa4a'],kayalik:['#8c857b','#6e8a50'],buzul:['#cfe9f5','#ffffff'],korsan:['#8a7a5a','#4a4a30']};
function haritaCiz(){
const W=haritaEl.width,H=haritaEl.height,B=haritaBuyuk;
const cx=B?0:camera.position.x,cz=B?0:camera.position.z;
const R=B?830:150,ol=(W/2)/R,sf=B?1.4:1.66;
const X=x=>(x-cx)*ol+W/2,Z=z=>(z-cz)*ol+H/2;
const g=uDay.value;
function nokta(x,z,r,renk){hctx.fillStyle=renk;hctx.beginPath();hctx.arc(X(x),Z(z),r*sf,0,6.2832);hctx.fill();}
function ok(x,z,aci,renk,boy){
hctx.save();hctx.translate(X(x),Z(z));hctx.rotate(aci);
hctx.fillStyle=renk;hctx.strokeStyle='#000';hctx.lineWidth=sf;
hctx.beginPath();hctx.moveTo(0,-boy*sf);hctx.lineTo(boy*0.7*sf,boy*0.8*sf);hctx.lineTo(-boy*0.7*sf,boy*0.8*sf);hctx.closePath();hctx.fill();hctx.stroke();
hctx.restore();
}
hctx.clearRect(0,0,W,H);
hctx.save();
hctx.beginPath();hctx.arc(W/2,H/2,W/2-3,0,6.2832);hctx.clip();
hctx.fillStyle='rgb(12,70,140)';hctx.fillRect(0,0,W,H);
hctx.strokeStyle='rgba(255,255,255,0.18)';hctx.lineWidth=sf;
[80,200,350].forEach(r=>{hctx.beginPath();hctx.arc(X(0),Z(-60),r*ol,0,6.2832);hctx.stroke();});
ADALAR.forEach(a=>{
const c=ADA_RENK[a.tema];
hctx.fillStyle=c[0];hctx.beginPath();hctx.ellipse(X(a.cx),Z(a.cz),a.rx*ol,a.rz*ol,0,0,6.2832);hctx.fill();
hctx.fillStyle=c[1];hctx.beginPath();hctx.ellipse(X(a.cx),Z(a.cz),a.rx*0.78*ol,a.rz*0.74*ol,0,0,6.2832);hctx.fill();
});
hctx.fillStyle='#8d6e63';
ISK.forEach(k=>{const z0=Math.min(k.sz,k.sz+k.d*(k.id==='liman'?40:26)),len=k.id==='liman'?40:26;hctx.fillRect(X(k.cx-4),Z(z0),8*ol,len*ol);hctx.fillRect(X(k.cx-9),Z(Math.min(k.sz,k.sz+k.d*12)),18*ol,12*ol);});
nokta(55,-120,4,'#e53935');
hctx.imageSmoothingEnabled=true;
hctx.drawImage(sisC,X(-800),Z(-800),1600*ol,1600*ol);
hctx.fillStyle='rgba(0,8,30,'+(0.55*(1-g)).toFixed(2)+')';hctx.fillRect(0,0,W,H);
if(B){hctx.strokeStyle='rgba(255,255,255,0.5)';hctx.lineWidth=2;hctx.beginPath();hctx.arc(X(0),Z(0),780*ol,0,6.2832);hctx.stroke();}
TUCCARLAR.forEach(t=>{if(D.adaKesif[t.ada])nokta(t.tx,t.tz,3.5,'#ffd54f');});
if(!B)koepekler.forEach(k=>nokta(k.x,k.z,3,'#ff1744'));
ok(tekne.position.x,tekne.position.z,-tekneYaw,'#ffeb3b',B?9:7);
if(yer==='kara')ok(kx,kz,-oyuncu.yaw,'#ffffff',B?6:5);
else if(yer==='yuz')ok(sx,sz,-oyuncu.yaw,'#ffffff',B?6:5);
if(B){
hctx.font='bold 14px sans-serif';hctx.textAlign='center';hctx.fillStyle='#ffffff';hctx.strokeStyle='#000';hctx.lineWidth=3;
ADALAR.forEach(a=>{if(D.adaKesif[a.id]){hctx.strokeText(a.ad,X(a.cx),Z(a.cz));hctx.fillText(a.ad,X(a.cx),Z(a.cz));}});
hctx.font='bold 13px sans-serif';
const n=ADALAR.filter(a=>D.adaKesif[a.id]).length;
hctx.strokeText('Keşfedilen ada: '+n+'/'+ADALAR.length,W/2,H-18);hctx.fillText('Keşfedilen ada: '+n+'/'+ADALAR.length,W/2,H-18);
}
hctx.restore();
hctx.strokeStyle='rgba(255,255,255,0.9)';hctx.lineWidth=B?4:8;
hctx.beginPath();hctx.arc(W/2,H/2,W/2-3,0,6.2832);hctx.stroke();
hctx.fillStyle='#ffffff';hctx.font='bold '+(B?18:46)+'px sans-serif';hctx.textAlign='center';
hctx.fillText('K',W/2,B?24:56);
}
_y('Yükleniyor: 11-mantik');
function bt(el,txt){const s=el.querySelector('.tx');if(s&&s.textContent!==txt)s.textContent=txt;}
const toastEl=document.getElementById('toast');
const IK_KUPA='<svg class="ik" viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H5v2a3 3 0 003 3M16 6h3v2a3 3 0 01-3 3"/><path d="M12 13v4M8 20h8M10 17h4"/></svg>';
const IK_BALIK='<svg class="ik" viewBox="0 0 24 24"><path d="M3 12c3-5 8-6 12-3l5-3-1.500 6L20 18l-5-3c-4 3-9 2-12-3z"/><circle cx="8" cy="11" r="1"/></svg>';
function toast(baslik,metin,ik){
const d=document.createElement('div');d.className='t';
d.innerHTML=(ik||IK_KUPA)+'<div><b></b><span></span></div>';
d.querySelector('b').textContent=baslik;d.querySelector('span').textContent=metin||'';
toastEl.appendChild(d);
setTimeout(()=>{d.style.transition='opacity .5s';d.style.opacity=0;setTimeout(()=>{if(d.parentNode)d.parentNode.removeChild(d);},520);},4200);
while(toastEl.children.length>3)toastEl.removeChild(toastEl.firstChild);
}
let mod='yuru';
let tekneYaw=0,tekneHiz=0;
let olta={durum:'bos',sure:0,isirma:0,isirmaSure:0,t:0,hx:0,hz:0,bas:new THREE.Vector3()};
let gecisde=false;
const mesajEl=document.getElementById('mesaj');
const karart=document.getElementById('karart');
function mesaj(m,ms){mesajEl.textContent=m;clearTimeout(mesaj.t);mesaj.t=setTimeout(()=>mesajEl.textContent='',ms||2000);}
function gecis(fn,bekle){
if(gecisde)return;
gecisde=true;karart.style.opacity=1;
setTimeout(()=>{fn();setTimeout(()=>{karart.style.opacity=0;gecisde=false;},150);},bekle||450);
}
function evYuruyebilir(x,z){
if(x<-3.6||x>3.6||z<-3.2||z>3.1)return false;
if(ic(x,z,-3.6,-1.4,-3.5,-0.3))return false;
if(ic(x,z,1.8,3.5,-3.5,-2.2))return false;
return true;
}
const panel=document.getElementById('panel');
panel.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')sesTik();});
document.getElementById('btnTekne').onclick=()=>{
if(gecisde||yolcu||tekJet())return;
if(olta.durum!=='bos'){mesaj('Önce oltayı çek!');return;}
mod=mod==='surus'?'yuru':'surus';
bt(document.getElementById('btnTekne'),mod==='surus'?'Dümenden Ayrıl':'Tekneyi Sür');
if(mod==='surus'){oyuncu.x=0;oyuncu.z=0.6;}
};
function zipla(){
if(gecisde||panel.style.display==='block')return;
if(yer==='yuz'){tirman();return;}
if(yer==='tekne'&&(mod==='surus'||tekJet()))return;
if(yy<=0.001){vy=4.6;sesZipla();}
}
document.getElementById('btnZipla').onclick=zipla;
addEventListener('keydown',e=>{if(e.key===' ')zipla();});
document.getElementById('btnIn').onclick=()=>{
if(gecisde)return;
if(yer==='tekne'){
const e=enYakinYuru(tekne.position.x,tekne.position.z);
if(!e)return;
let px=e.x,pz=e.z;
if(!yuruyebilir(px,pz)){const k=ISK[enYakinIsk(px,pz)];px=k.gx;pz=k.gz;}
sesIn('kara');gecis(()=>{yer='kara';kx=px;kz=pz;oyuncu.yaw+=tekneYaw;yy=0;vy=0;tekneHiz=0;mod='yuru';if(yolcu)yolcuBitir();mesaj('İskeleye indin.',2000);});
} else if(yer==='kara'){
if(AG.rol&&!yolcu&&Math.hypot(kx-tekne.position.x,kz-tekne.position.z)>=9){const r=yakinUzakTekne(kx,kz,10);if(r){yolcuIste(r.id);return;}}
sesIn('tekne');gecis(()=>{yer='tekne';oyuncu.x=0;oyuncu.z=0.3;oyuncu.yaw-=tekneYaw;yy=0;vy=0;mesaj('Tekneye bindin.',2000);});
}
};
document.getElementById('btnEv').onclick=()=>{
if(gecisde)return;
sesKapi();
if(yer==='kara'){
gecis(()=>{yer='ev';ex=0;ez=2.6;oyuncu.yaw=0;oyuncu.pitch=-0.1;yy=0;vy=0;});
} else if(yer==='ev'){
gecis(()=>{yer='kara';kx=-4;kz=-70.2;oyuncu.yaw=Math.PI;oyuncu.pitch=-0.1;yy=0;vy=0;});
}
};
document.getElementById('btnUyu').onclick=()=>{
if(gecisde)return;
sesUyu();
gecis(()=>{
if(zaman>=19||zaman<6){zaman=7;mesaj('Sabah oldu, iyi uyudun!',3500);}
else{zaman=(zaman+3)%24;mesaj('Biraz şekerleme yaptın, 3 saat geçti.',3500);}
kaydet();
},1200);
};
document.getElementById('btnOlta').onclick=()=>{
if(gecisde)return;
if(yer==='tekne'&&tekJet()){mesaj('Jet Ski üstünde balık tutulmaz!');return;}
if(yer==='tekne'&&mod==='surus'){mesaj('Önce dümenden ayrıl!');return;}
if(olta.durum==='bos'){
if(D.yemler[D.yemSecili]<=0){mesaj('Yemin bitti! Bir tüccardan al.');return;}
const a=oyuncu.yaw+(yer==='tekne'?tekneYaw:0);
const bx=camera.position.x-Math.sin(a)*9,bz=camera.position.z-Math.cos(a)*9;
if(!suda(bx,bz)){mesaj('Oltayı suya atmalısın!');return;}
D.yemler[D.yemSecili]--;kaydet();
olta.durum='atis';olta.t=0;olta.sure=0;olta.isirma=0;
olta.isirmaSure=(2+Math.random()*OLTALAR[D.olta].bekle)*(typeof havaBekle==='function'?havaBekle():1)*ortakK();
olta.hx=bx;olta.hz=bz;
rod.localToWorld(olta.bas.set(0,1.6,0));
samandira.position.copy(olta.bas);
samandira.visible=true;
rodKick=0.8;sesAt();
} else if(olta.durum==='bekle'){
olta.durum='bos';samandira.visible=false;sesKacti();mesaj('Erken çektin, balık kaçtı.');
} else if(olta.durum==='isirdi'){
balikTut();
}
};
function yakinAda(){
for(let i=0;i<ADALAR.length;i++){
const a=ADALAR[i],dx=(camera.position.x-a.cx)/(a.rx+70),dz=(camera.position.z-a.cz)/(a.rz+70);
if(dx*dx+dz*dz<1)return a;
}
return null;
}
function geceMi(){return zaman>=19||zaman<6;}
function balikTut(){
const bolge=bolgeNo(),ada=yakinAda(),gece=geceMi();
const toplamBonus=D.yemSecili*0.12+OLTALAR[D.olta].bonus;
let havuz=BALIKLAR.filter(b=>b.min<=bolge+D.yemSecili&&(!b.ada||(ada&&ada.id===b.ada))&&(!b.gece||gece));
if(!havuz.length)havuz=[BALIKLAR[0]];
let toplam=0;
const agirlik=havuz.map(b=>{
let w=b.sans*(1+toplamBonus*(1-b.sans)*(b.fiyat>=80?4:1));
if(b.ada&&ada)w*=2.2;
toplam+=w;return w;
});
let r=Math.random()*toplam,secilen=havuz[0];
for(let i=0;i<havuz.length;i++){r-=agirlik[i];if(r<=0){secilen=havuz[i];break;}}
if(AG.rol)agYayin({t:'m',m:KAR.ad+' bir '+secilen.ad+' yakaladı!'});
D.sepet.push(secilen.ad);D.yakalanan[secilen.ad]=(D.yakalanan[secilen.ad]||0)+1;
if(gece)D.stat.gece=(D.stat.gece||0)+1;
if(D.yakalanan[secilen.ad]===1){const bn=Math.round(secilen.fiyat*0.6)+15;D.para+=bn;toast('Yeni tür: '+secilen.ad,'Deftere eklendi, ödül +'+bn+' TL',IK_BALIK);}
kaydet();basarimKontrol();
sesMakara();balikBaslat(secilen);
olta.durum='bos';samandira.visible=false;rodKick=0.8;
}
function bolgeNo(){
const d=Math.hypot(camera.position.x-liman.position.x,camera.position.z-liman.position.z);
if(d<80)return 0;
if(d<200)return 1;
if(d<350)return 2;
return 3;
}
const BOLGE_AD=['Kıyı','Açık Deniz','Derin Deniz','Okyanus'];
function bolgeAdi(){const a=yakinAda();return a?a.ad+' açıkları':BOLGE_AD[bolgeNo()];}
let aktifT=null,aktifSek='gorev';
function sepetSay(ad){let n=0;for(let i=0;i<D.sepet.length;i++)if(D.sepet[i]===ad)n++;return n;}
function satFiyat(ad,t){const b=BALIKLAR.find(x=>x.ad===ad);return Math.round(b.fiyat*(t&&t.sevdigi===ad?1.3:1));}
function sepetToplam(t){return D.sepet.reduce((s,ad)=>s+satFiyat(ad,t),0);}
function gorevAl(t){
const n=D.gorev[t.id]||0,q=t.gorevler[n%t.gorevler.length],k=1+Math.floor(n/t.gorevler.length);
return {balik:q.balik,adet:q.adet*k,odul:q.odul*k,no:n,soz:k===1?q.soz:'Yine yardımına ihtiyacım var: '+(q.adet*k)+' '+q.balik+' getir, daha fazla ödeyeceğim!'};
}
function gorevHazir(t){const q=gorevAl(t);return sepetSay(q.balik)>=q.adet;}
function panelKapat(){panel.style.display='none';aktifT=null;}
function sahipMi(liste,i){return liste.indexOf(i)>=0;}
function kilitMetni(o,t){
const n=D.gorev[o.satan]||0;
if(o.kilit&&n<o.kilit){const s=TUCCAR[o.satan];return (s?s.ad:'Tüccar')+'\'ın '+o.kilit+' görevini tamamla ('+n+'/'+o.kilit+')';}
return '';
}
function kartYaz(tur,i,o,alt,dugme){
const img=gorsel(tur,i);
return '<div class="kart"><img src="'+img+'" alt=""><div class="kb"><b>'+o.ad+'</b><br>'+alt+'<div class="not">'+o.not+'</div>'+dugme+'</div></div>';
}
function ustBar(b,fn){return '<div class="ustbar"><button class="geri" onclick="'+fn+'">&#8249; Geri</button><h2>'+b+'</h2></div>';}
function tuccarAc(id,sek,msg){
const t=TUCCAR[id];if(!t)return;
aktifT=t;aktifSek=sek||aktifSek;
let h=ustBar(t.ad+' <span class="not">'+t.unvan+' • '+ADA[t.ada].ad+'</span>','panelKapat()');
h+='<div class="konus">'+t.selam+'</div><div class="msg" id="dm">'+(msg||'')+'</div><div>Paran: <b>'+D.para+' TL</b></div>';
const tabs=[['gorev','Görev'],['sat','Sat'],['dukkan','Dükkan'],['canta','Çanta'],['defter','Defter'],['basarim','Başarım']];
tabs.forEach(s=>{h+='<button class="sek'+(aktifSek===s[0]?' acik':'')+'" onclick="tuccarAc(\''+id+'\',\''+s[0]+'\')">'+s[1]+(s[0]==='gorev'&&gorevHazir(t)?' ✔':'')+'</button>';});
if(aktifSek==='gorev'){
const q=gorevAl(t),var_=sepetSay(q.balik),bi=BALIKLAR.findIndex(b=>b.ad===q.balik);
h+='<h3>Görev #'+(q.no+1)+'</h3><div class="konus">'+q.soz+'</div>';
h+='<div class="kart"><img src="'+gorsel('balik',bi)+'" alt=""><div class="kb"><b>'+q.adet+' × '+q.balik+'</b><br>Sepetinde: '+var_+' / '+q.adet+'<br>Ödül: <b>'+q.odul+' TL</b><br>';
h+=(var_>=q.adet?'<button class="yesil" onclick="gorevTeslim()">Teslim Et</button>':'<button class="gri">Henüz yetmiyor</button>')+'</div></div>';
h+='<div class="not">Tamamladığın görev: '+(D.gorev[t.id]||0)+'. Görev tamamladıkça bu tüccarın özel eşyaları açılır.</div>';
} else if(aktifSek==='sat'){
h+='<h3>Sepetin ('+D.sepet.length+' balık)</h3>';
const say={};D.sepet.forEach(ad=>{say[ad]=(say[ad]||0)+1;});
Object.keys(say).forEach(ad=>{const bi=BALIKLAR.findIndex(b=>b.ad===ad);h+='<div>'+ad+' × '+say[ad]+' <span class="not">('+satFiyat(ad,t)+' TL/adet'+(t.sevdigi===ad?', favorim +%30':'')+')</span></div>';});
h+='<button onclick="sat()">Hepsini Sat (+'+sepetToplam(t)+' TL)</button>';
h+='<div class="not">'+t.ad+' en çok <b>'+t.sevdigi+'</b> için fazla öder.</div>';
} else if(aktifSek==='dukkan'){
if(t.id==='liman'){
h+='<h3>Yemler</h3>';
YEMLER.forEach((y,i)=>{h+='<div>'+y.ad+' - elinde: '+D.yemler[i]+(D.yemSecili===i?' (seçili)':'')+' <button onclick="yemAl('+i+')">10 adet ('+(y.fiyat*10)+' TL)</button><button class="gri" onclick="yemSec('+i+')">Seç</button></div>';});
}
h+='<h3>Oltalar</h3>';let any=false;
OLTALAR.forEach((o,i)=>{
if(o.satan!==t.id)return;any=true;
const sh=sahipMi(D.sahipOlta,i),kl=kilitMetni(o);
let alt='<span class="et">Şans +%'+Math.round(o.bonus*100)+'</span><span class="et">Hızlı ısırma '+Math.round((7-o.bekle)*14)+'</span><span class="et">Çekme süresi '+o.pencere+' sn</span><br>';
let d=sh?(D.olta===i?'<b>[Kullanımda]</b>':'<button class="yesil" onclick="oltaAl('+i+')">Kuşan</button>'):(kl?'<span class="not">🔒 '+kl+'</span>':'<button onclick="oltaAl('+i+')">Al ('+o.fiyat+' TL)</button>');
h+=kartYaz('olta',i,o,alt,d);
});
if(!any)h+='<div class="not">Bu tüccar olta satmıyor.</div>';
h+='<h3>Tekneler</h3>';any=false;
TEKNELER.forEach((o,i)=>{
if(o.satan!==t.id)return;any=true;
const sh=sahipMi(D.sahipTekne,i),kl=kilitMetni(o);
let alt='<span class="et">Hız '+o.hiz+'</span>'+(o.sabit?'<span class="et">Sağlam gövde</span>':'')+'<br>';
let d=sh?(D.tekne===i?'<b>[Kullanımda]</b>':'<button class="yesil" onclick="tekneAl('+i+')">Kuşan</button>'):(kl?'<span class="not">🔒 '+kl+'</span>':'<button onclick="tekneAl('+i+')">Al ('+o.fiyat+' TL)</button>');
h+=kartYaz('tekne',i,o,alt,d);
});
if(!any)h+='<div class="not">Bu tüccar tekne satmıyor.</div>';
if(t.id==='liman')h+='<div class="konus">Diğer adalardaki tüccarlar burada bulamayacağın özel olta ve tekneler satıyor. Haritayı aç, sisin ardını keşfet!</div>';
} else if(aktifSek==='canta'){
h+='<h3>Oltalarım</h3>';
D.sahipOlta.forEach(i=>{const o=OLTALAR[i];h+=kartYaz('olta',i,o,'<span class="et">Şans +%'+Math.round(o.bonus*100)+'</span><br>',D.olta===i?'<b>[Kullanımda]</b>':'<button class="yesil" onclick="oltaAl('+i+')">Kuşan</button>');});
h+='<h3>Teknelerim</h3>';
D.sahipTekne.forEach(i=>{const o=TEKNELER[i];h+=kartYaz('tekne',i,o,'<span class="et">Hız '+o.hiz+'</span><br>',D.tekne===i?'<b>[Kullanımda]</b>':'<button class="yesil" onclick="tekneAl('+i+')">Kuşan</button>');});
} else if(aktifSek==='basarim'){
h+=basarimHtml();
} else {
const kes=ADALAR.filter(a=>D.adaKesif[a.id]).length;
h+='<h3>Balık Defteri ('+BALIKLAR.filter(b=>D.yakalanan[b.ad]).length+'/'+BALIKLAR.length+') • Keşfedilen ada '+kes+'/'+ADALAR.length+'</h3>';
BALIKLAR.forEach((b,i)=>{
const n=D.yakalanan[b.ad]||0,nd=nadirlik(b);
const alt='<span class="et" style="color:'+NADIR_RENK[nd]+'">'+NADIR_AD[nd]+'</span><span class="et">'+b.fiyat+' TL</span>'+(b.ada?'<span class="et">'+ADA[b.ada].ad+'</span>':'')+(b.gece?'<span class="et">Gece</span>':'')+'<br>'+(n?'Yakalanan: <b>'+n+'</b>':'<span class="not">Henüz yakalanmadı</span>')+'<br>';
h+=kartYaz('balik',i,b,alt,'');
});
}
h+='<br><button class="kapat" onclick="panelKapat()">Kapat</button>';
panel.innerHTML=h;panel.style.display='block';
}
function sat(){const t=sepetToplam(aktifT);if(t>0)sesPara(t);D.para+=t;D.sepet=[];kaydet();tuccarAc(aktifT.id,'sat',t>0?'Sattın: +'+t+' TL':'Sepetin boş.');}
function yemAl(i){const f=YEMLER[i].fiyat*10;if(D.para>=f){D.para-=f;D.yemler[i]+=10;kaydet();tuccarAc(aktifT.id,'dukkan','10 '+YEMLER[i].ad+' aldın.');}else tuccarAc(aktifT.id,'dukkan','Paran yetmiyor!');}
function yemSec(i){D.yemSecili=i;kaydet();tuccarAc(aktifT.id,'dukkan');}
function oltaAl(i){
const o=OLTALAR[i];
if(sahipMi(D.sahipOlta,i)){D.olta=i;rodKur();kaydet();tuccarAc(aktifT.id,aktifSek,o.ad+' elinde.');return;}
if(kilitMetni(o)){tuccarAc(aktifT.id,aktifSek,'Kilitli: '+kilitMetni(o));return;}
if(D.para<o.fiyat){tuccarAc(aktifT.id,aktifSek,'Paran yetmiyor!');return;}
sesAl();D.para-=o.fiyat;D.sahipOlta.push(i);D.olta=i;rodKur();kaydet();tuccarAc(aktifT.id,aktifSek,o.ad+' aldın!');
}
function tekneAl(i){
const o=TEKNELER[i];
if(sahipMi(D.sahipTekne,i)){D.tekne=i;tekneKur();kaydet();tuccarAc(aktifT.id,aktifSek,o.ad+' kullanımda.');return;}
if(kilitMetni(o)){tuccarAc(aktifT.id,aktifSek,'Kilitli: '+kilitMetni(o));return;}
if(D.para<o.fiyat){tuccarAc(aktifT.id,aktifSek,'Paran yetmiyor!');return;}
sesAl();D.para-=o.fiyat;D.sahipTekne.push(i);D.tekne=i;tekneKur();kaydet();tuccarAc(aktifT.id,aktifSek,o.ad+' aldın!');
}
function gorevTeslim(){
const t=aktifT,q=gorevAl(t);
if(sepetSay(q.balik)<q.adet){tuccarAc(t.id,'gorev','Yeterli balığın yok.');return;}
let c=q.adet;D.sepet=D.sepet.filter(ad=>{if(ad===q.balik&&c>0){c--;return false;}return true;});
sesGorev();D.para+=q.odul;D.gorev[t.id]=(D.gorev[t.id]||0)+1;basarimKontrol();
const bonus=t.id==='liman'?'':'';
kaydet();tuccarAc(t.id,'gorev','Görev tamamlandı! +'+q.odul+' TL');
}
const btnDukkan=document.getElementById('btnDukkan');
btnDukkan.onclick=()=>{
const t=enYakinTuccar();
if(t){sesKonus();tuccarAc(t.id,'gorev');}
};
function enYakinTuccar(){
let b=null,bd=30;
TUCCARLAR.forEach(t=>{const d=Math.hypot(camera.position.x-t.tx,camera.position.z-t.tz);if(d<bd){bd=d;b=t;}});
return b;
}
_y('Yükleniyor: 12-gece');
const H_G=[0.77,0.88,0.95],T_G=[0.13,0.36,0.78],H_N=[0.03,0.05,0.10],T_N=[0.005,0.012,0.04],H_A=[0.98,0.55,0.28],T_A=[0.32,0.36,0.62];
function gokGuncelle(){
const a=(zaman-6)/12*Math.PI;
SUN.set(Math.cos(a),Math.sin(a),-0.45).normalize();
const e=SUN.y,g=sm(-0.12,0.22,e),akT=Math.exp(-Math.pow(e/0.16,2)),ak=akT*0.8;
const h=[0,0,0],tp=[0,0,0];
for(let i=0;i<3;i++){h[i]=lr(lr(H_N[i],H_G[i],g),H_A[i],ak);tp[i]=lr(lr(T_N[i],T_G[i],g),T_A[i],ak);}
uHor.set(h[0],h[1],h[2]);uTop.set(tp[0],tp[1],tp[2]);uDay.value=g;
scene.fog.color.setRGB(h[0],h[1],h[2]);
hemi.intensity=lr(0.22,0.85,g);
hemi.color.setRGB(lr(0.1,0.86,g),lr(0.15,0.93,g),lr(0.27,1,g));
hemi.groundColor.setRGB(lr(0.03,0.3,g),lr(0.05,0.43,g),lr(0.1,0.56,g));
gunes.intensity=0.95*sm(0.0,0.18,e);
gunes.color.setRGB(1,lr(0.94,0.62,akT),lr(0.85,0.38,akT));
ayIsigi.intensity=0.3*(1-g);
ayIsigi.position.set(-SUN.x*100,-SUN.y*100,-SUN.z*100);
const gece=1-g;
{const gv=gece>0.05;if(pl1.visible!==gv){pl1.visible=gv;pl2.visible=gv;tekPl.visible=gv;}const av=ayIsigi.intensity>0.01;if(ayIsigi.visible!==av)ayIsigi.visible=av;const sv=gunes.intensity>0.01;if(gunes.visible!==sv)gunes.visible=sv;}
pl1.intensity=0.9*gece;pl2.intensity=0.9*gece;tekPl.intensity=0.9*gece;
pencereDis.color.setRGB(lr(1.0,0.62,g),lr(0.82,0.83,g),lr(0.48,0.93,g));
pencereIc.color.setRGB(lr(0.04,0.62,g),lr(0.07,0.83,g),lr(0.16,0.93,g));
yildizlar.material.opacity=Math.max(0,1-g*1.4);
bulutlar.forEach(b=>b.material.color.setRGB(lr(0.12,1,g),lr(0.15,1,g),lr(0.28,1,g)));
gulls.forEach(m=>{m.m.visible=g>0.25;});
}
_y('Yükleniyor: 16-hava');
const HAVA_AD={acik:'Açık',bulutlu:'Bulutlu',yagmur:'Yağmurlu',firtina:'Fırtına',sis:'Sisli'};
const HAVA_P={acik:{bulut:0,yagis:0,sis:0},bulutlu:{bulut:0.6,yagis:0,sis:0.1},yagmur:{bulut:0.85,yagis:0.7,sis:0.25},firtina:{bulut:1,yagis:1,sis:0.35},sis:{bulut:0.5,yagis:0,sis:0.85}};
const HAVA_GECIS={
acik:[['acik',0.3],['bulutlu',0.45],['sis',0.1],['yagmur',0.15]],
bulutlu:[['acik',0.35],['bulutlu',0.15],['yagmur',0.3],['sis',0.1],['firtina',0.1]],
yagmur:[['bulutlu',0.4],['yagmur',0.2],['firtina',0.25],['acik',0.15]],
firtina:[['yagmur',0.6],['bulutlu',0.3],['acik',0.1]],
sis:[['acik',0.45],['bulutlu',0.45],['yagmur',0.1]]
};
const hava={tip:'acik',bulut:0,yagis:0,sis:0,sayac:70+Math.random()*60,simsekT:6};
function havaSec(){
const l=HAVA_GECIS[hava.tip];let r=Math.random();
for(let i=0;i<l.length;i++){r-=l[i][1];if(r<=0)return l[i][0];}
return l[0][0];
}
function havaBekle(){return 1-0.35*hava.yagis;}
const DAMLA_N=520;
const yPos=new Float32Array(DAMLA_N*6),yOf=new Float32Array(DAMLA_N*3);
for(let i=0;i<DAMLA_N;i++){yOf[i*3]=(Math.random()-0.5)*40;yOf[i*3+1]=Math.random()*22-4;yOf[i*3+2]=(Math.random()-0.5)*40;}
const yGeo=new THREE.BufferGeometry();yGeo.setAttribute('position',new THREE.BufferAttribute(yPos,3));
const yagmurObj=new THREE.LineSegments(yGeo,new THREE.LineBasicMaterial({color:0xc4d8e8,transparent:true,opacity:0.0,fog:false}));
yagmurObj.frustumCulled=false;yagmurObj.visible=false;scene.add(yagmurObj);
function yagmurGuncelle(dt){
const y=hava.yagis;
if(y<0.03||yer==='ev'){yagmurObj.visible=false;return;}
yagmurObj.visible=true;yagmurObj.material.opacity=0.12+0.38*y;
const cx=camera.position.x,cy=camera.position.y,cz=camera.position.z,hiz=18+y*10,ruz=hava.tip==='firtina'?0.35:0.1;
for(let i=0;i<DAMLA_N;i++){
let oy=yOf[i*3+1]-hiz*dt;if(oy<-6){oy+=24;yOf[i*3]=(Math.random()-0.5)*40;yOf[i*3+2]=(Math.random()-0.5)*40;}
yOf[i*3+1]=oy;
const x=cx+yOf[i*3],yy2=cy+oy,z=cz+yOf[i*3+2],b=i*6;
yPos[b]=x;yPos[b+1]=yy2;yPos[b+2]=z;yPos[b+3]=x-ruz*1.2;yPos[b+4]=yy2+0.9;yPos[b+5]=z;
}
yGeo.attributes.position.needsUpdate=true;
}
function havaGuncelle(dt){
hava.sayac-=dt;
if(hava.sayac<=0&&basladi&&AG.rol!=='misafir'){hava.tip=havaSec();hava.sayac=80+Math.random()*100;
if(hava.tip==='firtina')mesaj('Hava bozuyor: fırtına yaklaşıyor.',3500);else if(hava.tip==='yagmur')mesaj('Yağmur başladı.',2500);}
const p=HAVA_P[hava.tip],k=Math.min(1,dt*0.12);
hava.bulut+=(p.bulut-hava.bulut)*k;hava.yagis+=(p.yagis-hava.yagis)*k;hava.sis+=(p.sis-hava.sis)*k;
const c=hava.bulut,s=hava.sis,y=hava.yagis;
if(c>0.001){
const gh=(uHor.x+uHor.y+uHor.z)/3*0.72,gt=(uTop.x+uTop.y+uTop.z)/3*0.62;
uHor.set(lr(uHor.x,gh*0.96,c*0.72),lr(uHor.y,gh,c*0.72),lr(uHor.z,gh*1.05,c*0.72));
uTop.set(lr(uTop.x,gt*0.95,c*0.82),lr(uTop.y,gt,c*0.82),lr(uTop.z,gt*1.06,c*0.82));
hemi.intensity*=1-0.28*c;gunes.intensity*=1-0.75*c;
yildizlar.material.opacity*=1-c;
}
scene.fog.color.setRGB(uHor.x,uHor.y,uHor.z);
const baz=(typeof KAL!=='undefined'&&KAL[AY.kalite]?KAL[AY.kalite].sis:900),st=Math.min(1,s+y*0.35);
scene.fog.far=lr(baz,300,st);scene.fog.near=lr(100,12,Math.min(1,s+y*0.3));
if(hava.tip==='firtina'&&hava.yagis>0.6&&basladi){
hava.simsekT-=dt;
if(hava.simsekT<=0){
hava.simsekT=4+Math.random()*9;
flasEl.style.transition='none';flasEl.style.opacity=0.55;void flasEl.offsetWidth;flasEl.style.transition='opacity .6s';flasEl.style.opacity=0;
sesGok(0.25+Math.random()*1.2);
}
}
yagmurGuncelle(dt);
}
_y('Yükleniyor: 17-basarim');
function toplamYakala(){let n=0;for(const k in D.yakalanan)n+=D.yakalanan[k];return n;}
function turSay(){return BALIKLAR.filter(b=>D.yakalanan[b.ad]).length;}
function gorevToplam(){let n=0;for(const k in D.gorev)n+=D.gorev[k];return n;}
function kesifSay(){return ADALAR.filter(a=>D.adaKesif[a.id]).length;}
function nadirYakalandi(min){return BALIKLAR.some(b=>D.yakalanan[b.ad]&&nadirlik(b)>=min);}
const BASARIMLAR=[
{id:'ilk',ad:'İlk Av',not:'İlk balığını yakala.',odul:25,de:()=>[Math.min(1,toplamYakala()),1]},
{id:'b10',ad:'Çaylak Balıkçı',not:'10 balık yakala.',odul:100,de:()=>[Math.min(10,toplamYakala()),10]},
{id:'b50',ad:'Usta Balıkçı',not:'50 balık yakala.',odul:400,de:()=>[Math.min(50,toplamYakala()),50]},
{id:'b150',ad:'Denizlerin Efendisi',not:'150 balık yakala.',odul:1500,de:()=>[Math.min(150,toplamYakala()),150]},
{id:'tur6',ad:'Meraklı Balıkçı',not:'6 farklı tür yakala.',odul:250,de:()=>[Math.min(6,turSay()),6]},
{id:'turhepsi',ad:'Defter Ustası',not:'Defterdeki tüm türleri yakala.',odul:2500,de:()=>[turSay(),BALIKLAR.length]},
{id:'nadir',ad:'Nadir Avcı',not:'Nadir veya daha değerli bir balık yakala.',odul:300,de:()=>[nadirYakalandi(2)?1:0,1]},
{id:'efsane',ad:'Efsane Avcı',not:'Bir efsane balık yakala.',odul:800,de:()=>[nadirYakalandi(3)?1:0,1]},
{id:'g1',ad:'Yardımsever',not:'İlk görevini tamamla.',odul:100,de:()=>[Math.min(1,gorevToplam()),1]},
{id:'g5',ad:'Güvenilir Ortak',not:'5 görev tamamla.',odul:500,de:()=>[Math.min(5,gorevToplam()),5]},
{id:'g15',ad:'Adaların Dostu',not:'15 görev tamamla.',odul:2000,de:()=>[Math.min(15,gorevToplam()),15]},
{id:'k3',ad:'Denizci',not:'3 adayı keşfet.',odul:200,de:()=>[Math.min(3,kesifSay()),3]},
{id:'k5',ad:'Kâşif',not:'Tüm adaları keşfet.',odul:600,de:()=>[kesifSay(),ADALAR.length]},
{id:'olta4',ad:'Olta Koleksiyoncusu',not:'4 farklı olta edin.',odul:600,de:()=>[Math.min(4,D.sahipOlta.length),4]},
{id:'tekne3',ad:'Filo Sahibi',not:'3 farklı tekne edin.',odul:600,de:()=>[Math.min(3,D.sahipTekne.length),3]},
{id:'para',ad:'Servet',not:'Elinde 10.000 TL biriktir.',odul:500,de:()=>[Math.min(10000,D.para),10000]},
{id:'gece',ad:'Gece Balıkçısı',not:'Geceleyin 3 balık yakala.',odul:150,de:()=>[Math.min(3,D.stat.gece||0),3]},
{id:'yuz',ad:'Yüzücü',not:'Denize atla.',odul:50,de:()=>[Math.min(1,D.stat.yuz||0),1]}
];
let basKontT=0;
function basarimKontrol(){
BASARIMLAR.forEach(b=>{
if(D.basarim[b.id])return;
const d=b.de();
if(d[0]>=d[1]){
D.basarim[b.id]=true;D.para+=b.odul;
toast('Başarım: '+b.ad,b.not+' (+'+b.odul+' TL)');sesGorev();kaydet();
}
});
}
function basarimHtml(){
const n=BASARIMLAR.filter(b=>D.basarim[b.id]).length;
let h='<h3>Başarımlar ('+n+'/'+BASARIMLAR.length+')</h3><div class="ilerle"><i style="width:'+Math.round(n*100/BASARIMLAR.length)+'%"></i></div>';
BASARIMLAR.forEach(b=>{
const d=b.de(),ok=D.basarim[b.id];
h+='<div class="kart'+(ok?'':' kilit')+'" style="align-items:center"><div class="kb"><b>'+(ok?'✓ ':'')+b.ad+'</b> <span class="et">+'+b.odul+' TL</span><br><span class="not">'+b.not+'</span>'+(ok?'':'<div class="ilerle"><i style="width:'+Math.round(d[0]*100/d[1])+'%"></i></div><span class="not">'+Math.min(d[0],d[1])+' / '+d[1]+'</span>')+'</div></div>';
});
return h;
}
_y('Yükleniyor: 18-dunya');
const DK=MP?'balikci_dunyalar_mp':'balikci_dunyalar';
function dunyalar(){
let l=[];
try{l=JSON.parse(localStorage.getItem(DK)||'[]');}catch(e){}
if(!Array.isArray(l))l=[];
try{
if(!MP&&!l.length&&localStorage.getItem('balikci')){l.push({id:'w0',ad:'Dünyam',key:'balikci',kod:''});localStorage.setItem(DK,JSON.stringify(l));}
}catch(e){}
return l;
}
function dunyalarYaz(l){try{localStorage.setItem(DK,JSON.stringify(l));}catch(e){}}
function dunyaOzet(w){
let o=null;try{o=JSON.parse(localStorage.getItem(w.key)||'null');}catch(e){}
if(!o)return {bos:true,txt:'Yeni dünya, henüz oynanmadı'};
const tur=Object.keys(o.yakalanan||{}).length,ada=Object.keys(o.adaKesif||{}).length,bas=Object.keys(o.basarim||{}).length;
let t=(o.para||0)+' TL  •  '+tur+'/'+BALIKLAR.length+' tür  •  '+ada+'/'+ADALAR.length+' ada  •  '+bas+' başarım';
if(o.son){const d=new Date(o.son);t+='\n'+d.toLocaleDateString('tr-TR')+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});}
return {bos:false,txt:t};
}
function dunyaYeni(ad){
const l=dunyalar();
const id='w'+Date.now().toString(36);
const w={id:id,ad:(ad||'').trim().slice(0,20)||('Dünya '+(l.length+1)),key:'balikci_'+(MP?'m':'')+id,kod:''};
l.push(w);dunyalarYaz(l);return w;
}
function dunyaSil(id){
const l=dunyalar(),w=l.find(x=>x.id===id);if(!w)return;
try{localStorage.removeItem(w.key);}catch(e){}
dunyalarYaz(l.filter(x=>x.id!==id));
}
function dunyaKodYaz(id,kod){const l=dunyalar(),w=l.find(x=>x.id===id);if(w){w.kod=kod;dunyalarYaz(l);}}
const K_TEN=[0xf3d2b3,0xe3b48a,0xc98e5f,0x95603a,0x5e3b22];
const K_SAC=[0x1f1410,0x5a3a22,0xc79a45,0xb5421f,0x8a8a8a,0xe8e2d0,0x2b5f9e];
const K_UST=[0xd64545,0x2f7fd1,0x2fa36b,0xf2b84b,0x8e5bd0,0xf0f0f0,0x333a45,0xe9792f];
const K_ALT=[0x2b3a5c,0x3b3b3b,0x6b5a3a,0x4f7a4a,0xa8a8a8,0x7a2e2e];
const K_SAPKA=[0x2b3a5c,0xd64545,0xf2e6cc,0x333333,0x2fa36b,0xf2b84b];
const SAC_AD=['Kısa','Uzun','Topuz','Kel'],SAPKA_AD=['Yok','Bere','Kasket','Hasır'];
const GOZ_AD=['Yok','Güneş','Yuvarlak'],UST_AD=['Tişört','Yelek','Mont'];
const KAR0={ad:'',ten:1,sacT:0,sacR:0,ust:1,alt:0,sapT:0,sapR:0,goz:0,ustT:0};
let KAR=Object.assign({},KAR0);
try{Object.assign(KAR,JSON.parse(localStorage.getItem('balikci_kar')||'{}'));}catch(e){}
if(!KAR.ad)KAR.ad='Balıkçı'+(100+Math.floor(Math.random()*900));
function karKaydet(){try{localStorage.setItem('balikci_kar',JSON.stringify(KAR));}catch(e){}}
function karDuz(k){
const o=Object.assign({},KAR0,k||{});
o.ten%=K_TEN.length;o.sacT%=4;o.sacR%=K_SAC.length;o.ust%=K_UST.length;o.alt%=K_ALT.length;o.sapT%=4;o.sapR%=K_SAPKA.length;o.goz%=3;o.ustT%=3;
o.ad=String(o.ad||'Oyuncu').slice(0,14);return o;
}
const hx=n=>'#'+('000000'+n.toString(16)).slice(-6);
let _sid=0;
function renkTon(c,f){const r=Math.min(255,Math.max(0,Math.round((c>>16&255)*f))),g=Math.min(255,Math.max(0,Math.round((c>>8&255)*f))),b=Math.min(255,Math.max(0,Math.round((c&255)*f)));return hx(r<<16|g<<8|b);}
function karSvg(k){
k=karDuz(k);const id='g'+(++_sid)+'_';
const T=K_TEN[k.ten],S=K_SAC[k.sacR],U=K_UST[k.ust],A=K_ALT[k.alt],P=K_SAPKA[k.sapR];
const ten=hx(T),sac=hx(S),ust=hx(U),alt=hx(A),sap=hx(P);
const gr=(n,c)=>'<linearGradient id="'+id+n+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+renkTon(c,1.12)+'"/><stop offset=".55" stop-color="'+hx(c)+'"/><stop offset="1" stop-color="'+renkTon(c,.72)+'"/></linearGradient>';
const u=n=>'url(#'+id+n+')';
let s='<svg viewBox="0 0 100 170" xmlns="http://www.w3.org/2000/svg"><defs>'+gr('t',T)+gr('u',U)+gr('a',A)+gr('s',S)+gr('p',P)
+'<radialGradient id="'+id+'f" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="'+renkTon(T,1.1)+'"/><stop offset="1" stop-color="'+renkTon(T,.82)+'"/></radialGradient></defs>';
s+='<ellipse cx="50" cy="164" rx="27" ry="4.500" fill="rgba(0,0,0,.35)"/>';
s+='<rect x="34" y="104" width="14" height="54" rx="6" fill="'+u('a')+'"/><rect x="52" y="104" width="14" height="54" rx="6" fill="'+u('a')+'"/>';
s+='<path d="M32 156h17v6q0 3-3 3H35q-3 0-3-3z" fill="#262626"/><path d="M51 156h17v6q0 3-3 3H54q-3 0-3-3z" fill="#262626"/><rect x="32" y="162" width="17" height="3" rx="1.500" fill="#e8e8e8"/><rect x="51" y="162" width="17" height="3" rx="1.500" fill="#e8e8e8"/>';
const uz=k.ustT===0?20:44;
[[18,0],[68,1]].forEach(a=>{const x=a[0];
s+='<rect x="'+x+'" y="60" width="14" height="'+(46)+'" rx="7" fill="'+u('t')+'"/>';
s+='<rect x="'+x+'" y="60" width="14" height="'+uz+'" rx="7" fill="'+u('u')+'"/>';
s+='<circle cx="'+(x+7)+'" cy="109" r="7" fill="'+u('t')+'"/>';});
s+='<path d="M29 62q0-8 9-8h24q9 0 9 8v42H29z" fill="'+u('u')+'"/><rect x="29" y="98" width="42" height="9" rx="2" fill="'+u('a')+'"/><rect x="29" y="98" width="42" height="3.500" fill="#2a2a2a"/><rect x="46" y="98" width="8" height="3.500" fill="#d9b44a"/>';
if(k.ustT===1)s+='<path d="M29 62q0-8 9-8h6l4 46H29zM71 62q0-8-9-8h-6l-4 46h19z" fill="#ff8a1f"/><rect x="29" y="82" width="15" height="4" fill="#fff0a0" opacity=".9"/><rect x="56" y="82" width="15" height="4" fill="#fff0a0" opacity=".9"/><rect x="29" y="68" width="15" height="3" fill="#fff0a0" opacity=".7"/><rect x="56" y="68" width="15" height="3" fill="#fff0a0" opacity=".7"/>';
if(k.ustT===2)s+='<path d="M26 62q0-9 10-9h28q10 0 10 9v44H26z" fill="#26303c"/><rect x="48.500" y="56" width="3" height="50" fill="#0f151c"/><path d="M36 53l14 11 14-11-4-3-10 7-10-7z" fill="#1a222c"/><rect x="31" y="84" width="14" height="9" rx="2" fill="#1a222c"/><rect x="55" y="84" width="14" height="9" rx="2" fill="#1a222c"/>';
if(k.ustT===2)s+='<rect x="16" y="60" width="16" height="46" rx="7" fill="#26303c"/><rect x="68" y="60" width="16" height="46" rx="7" fill="#26303c"/><circle cx="24" cy="109" r="7" fill="'+u('t')+'"/><circle cx="76" cy="109" r="7" fill="'+u('t')+'"/>';
s+='<rect x="44" y="46" width="12" height="14" fill="'+u('t')+'"/><path d="M44 56q6 6 12 0v-4h-12z" fill="rgba(0,0,0,.14)"/>';
if(k.sacT===1)s+='<path d="M26 30q-4 36 6 56h36q10-20 6-56z" fill="'+u('s')+'"/>';
if(k.sacT===2)s+='<circle cx="50" cy="8" r="10" fill="'+u('s')+'"/>';
s+='<circle cx="27.500" cy="35" r="4.500" fill="'+u('t')+'"/><circle cx="72.500" cy="35" r="4.500" fill="'+u('t')+'"/>';
s+='<ellipse cx="50" cy="33" rx="22" ry="25" fill="'+u('f')+'"/>';
s+='<ellipse cx="38" cy="43" rx="4.500" ry="3" fill="#ff7a7a" opacity=".22"/><ellipse cx="62" cy="43" rx="4.500" ry="3" fill="#ff7a7a" opacity=".22"/>';
if(k.sacT!==3)s+='<path d="M27 34c-3-19 9-30 23-30s26 11 23 30c-2-8-5-13-9-15-7 3-17 4-26 0-5 3-9 8-11 15z" fill="'+u('s')+'"/>';
const kc=hx(renkTon(S,.7));
s+='<path d="M35 28q6-3 11 0M54 28q5-3 11 0" stroke="'+kc+'" stroke-width="2.200" fill="none" stroke-linecap="round"/>';
s+='<ellipse cx="41" cy="34" rx="4.200" ry="3.800" fill="#fff"/><ellipse cx="59" cy="34" rx="4.200" ry="3.800" fill="#fff"/><circle cx="41.500" cy="34.500" r="2.500" fill="#3a2a1e"/><circle cx="58.500" cy="34.500" r="2.500" fill="#3a2a1e"/><circle cx="42.300" cy="33.500" r=".9" fill="#fff"/><circle cx="59.300" cy="33.500" r=".9" fill="#fff"/>';
s+='<path d="M50 36q-2 6 1 7" stroke="'+renkTon(T,.65)+'" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M43.500 47q6.500 4.500 13 0" stroke="#8a3f2e" stroke-width="2" fill="none" stroke-linecap="round"/>';
if(k.goz===1)s+='<path d="M33 30h15q1 9-7 9-8 0-8-9zM52 30h15q0 9-8 9-8 0-7-9z" fill="#111"/><path d="M48 31h4" stroke="#111" stroke-width="2"/><path d="M36 32l6 0" stroke="#fff" stroke-width="1.200" opacity=".5"/><path d="M33 31l-6-2M67 31l6-2" stroke="#111" stroke-width="1.500"/>';
if(k.goz===2)s+='<circle cx="41" cy="34" r="7.500" fill="rgba(170,215,255,.28)" stroke="#2a2a2a" stroke-width="1.800"/><circle cx="59" cy="34" r="7.500" fill="rgba(170,215,255,.28)" stroke="#2a2a2a" stroke-width="1.800"/><path d="M48.500 33h3" stroke="#2a2a2a" stroke-width="1.800"/><path d="M37 30q2-2 5-2" stroke="#fff" stroke-width="1.200" opacity=".6" fill="none"/>';
if(k.sapT===1)s+='<path d="M26 28c0-17 11-24 24-24s24 7 24 24z" fill="'+u('p')+'"/><rect x="24" y="22" width="52" height="9" rx="4.500" fill="'+renkTon(P,.85)+'"/><path d="M30 23v6M37 23v6M44 23v6M51 23v6M58 23v6M65 23v6M72 23v6" stroke="rgba(0,0,0,.18)" stroke-width="1.200"/><circle cx="50" cy="3" r="4" fill="'+renkTon(P,1.1)+'"/>';
if(k.sapT===2)s+='<path d="M27 27c0-16 10-23 23-23s23 7 23 23z" fill="'+u('p')+'"/><path d="M27 27h52q5 0 5 4t-5 4H27z" fill="'+renkTon(P,.8)+'"/><circle cx="50" cy="5" r="2.500" fill="'+renkTon(P,.7)+'"/>';
if(k.sapT===3)s+='<ellipse cx="50" cy="23" rx="42" ry="8" fill="#d9bd78"/><ellipse cx="50" cy="22" rx="40" ry="6.500" fill="#e8d196"/><path d="M33 22c0-14 8-19 17-19s17 5 17 19z" fill="#e8d196"/><rect x="33" y="17" width="34" height="5" fill="'+sap+'"/>';
return s+'</svg>';
}
function karakterYap(k){
k=karDuz(k);
const g=new THREE.Group(),ten=K_TEN[k.ten],ust=K_UST[k.ust],alt=K_ALT[k.alt],sac=K_SAC[k.sacR],sap=K_SAPKA[k.sapR];
const siyah=0x1a1a1a,ceket=0x26303c,vest=0xff8a1f;
const ellip=(p,r,c,x,y,z,sx,sy,sz)=>kre(p,r,c,x,y,z,sx,sy,sz);
const govde=new THREE.Group();g.add(govde);
const pelv=ellip(govde,0.5,alt,0,0.84,0,0.5,0.32,0.34);
const tor=silindir(0.25,0.2,0.64,14,mt(k.ustT===2?ceket:ust),0,1.13,0,govde);tor.scale.z=0.64;
[-1,1].forEach(s=>ellip(govde,0.11,k.ustT===2?ceket:ust,s*0.3,1.42,0,1,1,1));
cl(govde,0.07,0.08,0.16,ten,0,1.54,0,8);
const belt=silindir(0.215,0.215,0.06,14,mt(0x2a2a2a),0,0.8,0,govde);belt.scale.z=0.66;
bx(govde,0.07,0.05,0.02,0xd9b44a,0,0.8,0.16);
if(k.ustT===1){
const v=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.23,0.5,14,1,true,0.3,5.7),mt(vest,{side:THREE.DoubleSide}));v.scale.z=0.66;v.position.set(0,1.18,0);govde.add(v);
[1.05,1.28].forEach(y=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(0.272,0.272,0.045,14,1,true,0.3,5.7),mt(0xfff0a0,{side:THREE.DoubleSide}));r.scale.z=0.66;r.position.set(0,y,0);govde.add(r);});
}
if(k.ustT===2){
const c=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.045,6,12),mt(0x1a222c));c.rotation.x=Math.PI/2;c.position.set(0,1.5,0);govde.add(c);
bx(govde,0.03,0.6,0.02,0x0f151c,0,1.12,0.17);
[-1,1].forEach(s=>bx(govde,0.13,0.14,0.02,0x1a222c,s*0.14,0.95,0.17));
const hm=silindir(0.265,0.22,0.2,14,mt(ceket),0,0.9,0,govde);hm.scale.z=0.66;
}
birles(govde);
const bacak=[];
[-1,1].forEach(s=>{
const b=new THREE.Group();b.position.set(s*0.13,0.8,0);g.add(b);
silindir(0.105,0.085,0.74,10,mt(alt),0,-0.37,0,b);
ellip(b,0.1,alt,0,-0.02,0,1,0.8,1);
ellip(b,0.1,alt,0,-0.45,0.015,1,1,1);
const sh=ellip(b,0.1,0x262626,0,-0.73,0.05,1.0,0.7,1.55);
bx(b,0.2,0.035,0.33,0xe8e8e8,0,-0.795,0.05);
birles(b);bacak.push(b);
});
const kol=[];
const uzun=k.ustT!==0,kum=k.ustT===2?ceket:ust;
[-1,1].forEach(s=>{
const a=new THREE.Group();a.position.set(s*0.355,1.42,0);g.add(a);
ellip(a,0.105,kum,0,0,0,1,1,1);
const ul=uzun?0.62:0.3;
cl(a,0.085,0.072,ul,kum,0,-ul/2-0.02,0,10);
if(!uzun)cl(a,0.068,0.06,0.34,ten,0,-0.32-0.17+0.0,0,10);
if(k.ustT===2)cl(a,0.085,0.085,0.05,0x1a222c,0,-0.62,0,10);
ellip(a,0.075,ten,0,-0.7,0,1,1.1,0.9);
birles(a);kol.push(a);
});
const bas=new THREE.Group();bas.position.y=1.72;g.add(bas);
ellip(bas,0.25,ten,0,0.1,0,1,1.08,1);
[-1,1].forEach(s=>{ellip(bas,0.05,ten,s*0.245,0.08,0,0.6,1,0.9);
ellip(bas,0.044,0xffffff,s*0.09,0.13,0.205,1,1,0.55);ellip(bas,0.024,0x3a2a1e,s*0.09,0.13,0.236,1,1,0.5);
const kas=bx(bas,0.1,0.022,0.02,k.sacT===3?0x3a2a1e:sac,s*0.09,0.205,0.222);kas.rotation.z=s*0.12;});
ellip(bas,0.035,ten,0,0.06,0.25,1,1,1);
bx(bas,0.09,0.016,0.012,0x8a3f2e,0,-0.03,0.232);
if(k.sacT!==3){const h=ellip(bas,0.268,sac,0,0.12,-0.015,1,1,1);h.geometry=new THREE.SphereGeometry(0.268,16,12,0,6.283,0,1.62);h.rotation.x=-0.28;
[-1,1].forEach(s=>bx(bas,0.04,0.12,0.1,sac,s*0.245,0.08,0.0));}
if(k.sacT===1){ellip(bas,0.28,sac,0,-0.12,-0.1,0.95,1.7,0.55);[-1,1].forEach(s=>ellip(bas,0.07,sac,s*0.21,-0.2,0.02,0.7,2.6,1));}
if(k.sacT===2)ellip(bas,0.12,sac,0,0.4,-0.1,1,1,1);
if(k.goz===1){[-1,1].forEach(q=>bx(bas,0.15,0.075,0.03,0x111111,q*0.095,0.135,0.245));bx(bas,0.05,0.02,0.03,0x111111,0,0.15,0.245);}
if(k.goz===2){[-1,1].forEach(q=>{const r=new THREE.Mesh(new THREE.TorusGeometry(0.065,0.011,6,14),mt(0x2a2a2a));r.position.set(q*0.095,0.135,0.245);bas.add(r);});bx(bas,0.04,0.012,0.012,0x2a2a2a,0,0.14,0.248);}
if(k.sapT===1){const h=ellip(bas,0.29,sap,0,0.13,-0.01,1,1,1);h.geometry=new THREE.SphereGeometry(0.29,16,12,0,6.283,0,1.35);
const c=new THREE.Mesh(new THREE.TorusGeometry(0.275,0.04,6,16),mt(sap));c.rotation.x=Math.PI/2;c.position.set(0,0.14,-0.01);bas.add(c);ellip(bas,0.045,sap,0,0.42,-0.01,1,1,1);}
if(k.sapT===2){const h=ellip(bas,0.28,sap,0,0.13,-0.01,1,1,1);h.geometry=new THREE.SphereGeometry(0.28,16,12,0,6.283,0,1.4);
bx(bas,0.34,0.03,0.24,sap,0,0.16,0.34).rotation.x=0.12;}
if(k.sapT===3){silindir(0.52,0.5,0.025,18,mt(0xdcc07a),0,0.27,0,bas);
const h=ellip(bas,0.23,0xe8d196,0,0.27,0,1,1,1);h.geometry=new THREE.SphereGeometry(0.23,14,10,0,6.283,0,1.5);
silindir(0.235,0.235,0.06,14,mt(sap),0,0.3,0,bas);}
birles(bas);
g.userData={bacak:bacak,kol:kol,bas:bas};
return g;
}
_y('Yükleniyor: 19-ag');
const AG={rol:null,kod:'',peer:null,baglar:{},uzak:{},id:'',t:0,wt:0,adet:1,yolcular:new Set(),bekle:null};
const KOD_AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function kodUret(){let s='';for(let i=0;i<5;i++)s+=KOD_AL[Math.floor(Math.random()*KOD_AL.length)];return s;}
const PEER_URL=['https://unpkg.com/peerjs@1.5.2/dist/peerjs.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.2/dist/peerjs.min.js'];
function peerYukle(tamam,hata){
if(window.Peer)return tamam();
let i=0;
(function d(){
if(i>=PEER_URL.length)return hata('Çok oyunculu bileşeni indirilemedi. İnternet bağlantını kontrol et.');
const s=document.createElement('script');let bitti=false;
const zm=setTimeout(()=>{if(!bitti){bitti=true;i++;d();}},8000);
s.onload=()=>{if(bitti)return;bitti=true;clearTimeout(zm);if(window.Peer)tamam();else{i++;d();}};
s.onerror=()=>{if(bitti)return;bitti=true;clearTimeout(zm);i++;d();};
s.src=PEER_URL[i];document.head.appendChild(s);
})();
}
function agGonder(c,m){try{if(c&&c.open)c.send(m);}catch(e){}}
function agYayin(m,haric){
if(AG.rol==='host'){for(const k in AG.baglar)if(k!==haric)agGonder(AG.baglar[k],m);}
else if(AG.rol==='misafir'&&AG.host)agGonder(AG.host,m);
}
function agRozet(){
const sb=document.getElementById('btnSohbet');if(sb)sb.style.display=AG.rol?'flex':'none';
const e=document.getElementById('agRozet');if(!e)return;
if(!AG.rol){e.style.display='none';return;}
e.style.display='block';e.textContent='Dünya kodu '+AG.kod+'  •  '+AG.adet+' oyuncu';
}
function uzakEkle(id,kar,ad){
if(AG.uzak[id]){uzakSil(id);}
kar=karDuz(kar);
const g=karakterYap(kar),et=etiketYap(kar.ad,'#7fd1ff');et.position.y=2.45;g.add(et);
g.visible=false;scene.add(g);golge(g);
AG.uzak[id]={g:g,kar:kar,x:0,z:0,ey:2,yw:0,ilk:true,hiz:0,tg:null,tk:-1,ts:'',pt:0};
AG.adet=Object.keys(AG.uzak).length+1;agRozet();
}
function uzakSil(id){
const u=AG.uzak[id];if(!u)return;
AG.yolcular.delete(id);
if(yolcu&&yolcu.o===id)yolcuSuya('Sürücü ayrıldı.');
scene.remove(u.g);if(u.tg)scene.remove(u.tg);
delete AG.uzak[id];AG.adet=Object.keys(AG.uzak).length+1;agRozet();
}
function uzakDurum(id,m){
const u=AG.uzak[id];if(!u)return;
u.hx=m.x;u.hz=m.z;u.hy=m.ey;u.hw=m.yw;u.pt=m.pt||0;
u.rb=m.rb||'';u.hlx=m.lx||0;u.hlz=m.lz||0;u.hly=m.ly||0;u.hlw=m.lw||0;u.ob=m.ob?1:0;u.yl=Array.isArray(m.yl)?m.yl:[];u.md=m.md?1:0;
if(u.ilk){u.x=m.x;u.z=m.z;u.ey=m.ey;u.yw=m.yw;u.lx=u.hlx;u.lz=u.hlz;u.ly=u.hly;u.lw=u.hlw;u.ilk=false;u.g.visible=true;}
if(m.tk>=0&&TEKNELER[m.tk]){
if(u.tk!==m.tk||!u.tg){
if(u.tg)scene.remove(u.tg);
u.tg=new THREE.Group();u.tg.rotation.order='YXZ';tekneDoldur(u.tg,m.tk);scene.add(u.tg);u.tk=m.tk;
u.tgIlk=undefined;
}
u.tx=m.tx;u.tz=m.tz;u.ty=m.ty;
if(u.tgIlk===undefined){u.tgIlk=1;u.tg.position.set(m.tx,0,m.tz);u.tg.rotation.y=m.ty;}
}
if(AG.yolcular.has(id)&&u.rb!==AG.id){AG.yolcular.delete(id);mesaj(u.kar.ad+' tekneden ayrıldı.',2500);}
}
function aci(a,b,k){let d=b-a;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return a+d*k;}
function gozTk(tk){return TEKNELER[tk]&&TEKNELER[tk].jet?2.3:2.6;}
function uzakGuncelle(dt,t){
const k=Math.min(1,dt*9);
for(const id in AG.uzak){
const u=AG.uzak[id];if(!u.tg)continue;
const g=u.tg,ox=g.position.x,oz=g.position.z;
g.position.x+=(u.tx-g.position.x)*k;g.position.z+=(u.tz-g.position.z)*k;g.rotation.y=aci(g.rotation.y,u.ty,k);
g.position.y=waveH(g.position.x,g.position.z,t)*0.85-0.45;
const sab=TEKNELER[u.tk]&&TEKNELER[u.tk].sabit?0.35:1;
g.rotation.x=Math.sin(t*1.0)*0.015*sab;g.rotation.z=Math.sin(t*1.2)*0.03*sab;
}
for(const id in AG.uzak){
const u=AG.uzak[id];
if(u.bal){u.balT-=dt;if(u.balT<=0){u.g.remove(u.bal);u.bal=null;}}
if(u.hx===undefined)continue;
const ox=u.x,oz=u.z;
let b=null,btk=0;
if(u.rb)b=(u.rb===AG.id)?tekneOwn:(AG.uzak[u.rb]?AG.uzak[u.rb].tg:null);
if(b){
u.lx+=(u.hlx-u.lx)*k;u.lz+=(u.hlz-u.lz)*k;u.ly+=(u.hly-u.ly)*k;u.lw=aci(u.lw,u.hlw,k);
const c=Math.cos(b.rotation.y),s=Math.sin(b.rotation.y);
btk=(u.rb===AG.id)?D.tekne:(AG.uzak[u.rb]?AG.uzak[u.rb].tk:0);
u.x=b.position.x+u.lx*c+u.lz*s;u.z=b.position.z-u.lx*s+u.lz*c;u.ey=b.position.y+gozTk(btk)+u.ly;u.yw=u.lw+b.rotation.y;
u.hx=u.x;u.hz=u.z;u.hy=u.ey;u.hw=u.yw;
} else {
u.x+=(u.hx-u.x)*k;u.z+=(u.hz-u.z)*k;u.ey+=(u.hy-u.ey)*k;u.yw=aci(u.yw,u.hw,k);
}
const hiz=dt>0?Math.hypot(u.x-ox,u.z-oz)/dt:0;u.hiz+=(Math.min(hiz,12)-u.hiz)*Math.min(1,dt*6);
const g=u.g;g.position.set(u.x,u.ey-1.72,u.z);g.rotation.y=u.yw+Math.PI;
const jet=!!(b&&TEKNELER[btk]&&TEKNELER[btk].jet);
const hr=b?(Math.hypot(u.hlx-u.lx,u.hlz-u.lz)/Math.max(dt,0.016)):u.hiz;
const sw=jet?0:Math.sin(t*9)*Math.min(1,(b?Math.min(hr,3):u.hiz)/3)*0.7,ud=g.userData;
ud.bacak[0].rotation.x=jet?-1.2:sw;ud.bacak[1].rotation.x=jet?-1.2:-sw;ud.kol[0].rotation.x=jet?-0.9:-sw*0.8;ud.kol[1].rotation.x=jet?-0.9:sw*0.8;
ud.bas.rotation.x=-u.pt*0.8;
}
}
function agKapat(){
try{if(AG.peer)AG.peer.destroy();}catch(e){}
uzakTemizle();AG.rol=null;AG.peer=null;AG.baglar={};AG.host=null;AG.adet=1;agRozet();
}
function uzakTemizle(){for(const id in AG.uzak)uzakSil(id);}
function agKur(wid,tamam,hata){
peerYukle(()=>{
const w=dunyalar().find(x=>x.id===wid);let kod=(w&&w.kod)||kodUret(),den=0;
(function ac(){
const p=new Peer('balikci-'+kod,{debug:0});
p.on('open',id=>{
AG.rol='host';AG.kod=kod;AG.peer=p;AG.id=id;AG.adet=1;dunyaKodYaz(wid,kod);agRozet();tamam(kod);
});
p.on('connection',c=>hostBag(c));
p.on('disconnected',()=>{try{p.reconnect();}catch(e){}});
p.on('error',e=>{
if(e.type==='unavailable-id'&&den++<6){try{p.destroy();}catch(x){}kod=kodUret();ac();}
else if(!AG.rol)hata('Bağlantı kurulamadı ('+e.type+'). İnterneti kontrol edip tekrar dene.');
});
})();
},hata);
}
function hostBag(c){
c.on('data',m=>hostVeri(c,m));
c.on('close',()=>hostAyril(c.peer));
c.on('error',()=>hostAyril(c.peer));
}
function hostVeri(c,m){
if(!m||typeof m.t!=='string')return;
const id=c.peer;
if(m.t==='hi'){
if(Object.keys(AG.baglar).length>=7){agGonder(c,{t:'dolu'});return;}
const kar=karDuz(m.kar);
const liste=[{i:AG.id,k:KAR}];for(const k in AG.uzak)liste.push({i:k,k:AG.uzak[k].kar});
AG.baglar[id]=c;uzakEkle(id,kar);
agGonder(c,{t:'wel',z:zaman,h:hava.tip,l:liste});
agYayin({t:'j',i:id,k:kar},id);
mesaj(kar.ad+' dünyaya katıldı!',3000);if(typeof sesTik==='function')sesTik();
} else if(m.t==='p'){
m.i=id;uzakDurum(id,m);agYayin(m,id);
} else if(m.t==='m'&&typeof m.m==='string'){
m.m=m.m.slice(0,80);mesaj(m.m,3500);agYayin(m,id);
} else if(m.t==='s'&&typeof m.m==='string'){
m.i=id;m.m=m.m.slice(0,20);konus(id,m.m);agYayin(m,id);
} else if(m.t==='r'){
if(m.to===AG.id)islem(id,m.m);
else if(AG.baglar[m.to]){m.i=id;agGonder(AG.baglar[m.to],m);}
else if(m.m&&m.m.t==='bin')agGonder(c,{t:'r',to:id,i:m.to,m:{t:'binr',ok:0,r:'Oyuncu bulunamadı.'}});
}
}
function hostAyril(id){
if(!AG.baglar[id])return;
const u=AG.uzak[id];delete AG.baglar[id];
if(u)mesaj(u.kar.ad+' ayrıldı.',3000);
uzakSil(id);agYayin({t:'l',i:id});
}
function agKatil(kod,tamam,hata){
kod=String(kod||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
if(kod.length<4)return hata('Geçerli bir dünya kodu gir.');
peerYukle(()=>{
let bitti=false;
const p=new Peer({debug:0});AG.peer=p;
const hataVer=m=>{if(bitti)return;bitti=true;try{p.destroy();}catch(e){}AG.peer=null;hata(m);};
const zm=setTimeout(()=>hataVer('Bağlanılamadı. Kodu kontrol et ve ev sahibinin oyunda olduğundan emin ol.'),18000);
p.on('error',e=>{
if(e.type==='peer-unavailable')hataVer('Bu kodla açık bir dünya bulunamadı.');
else if(!bitti)hataVer('Bağlantı hatası ('+e.type+').');
});
p.on('open',id=>{
AG.id=id;
const c=p.connect('balikci-'+kod,{reliable:true});
c.on('open',()=>agGonder(c,{t:'hi',kar:KAR}));
c.on('data',m=>{
if(!m||typeof m.t!=='string')return;
if(m.t==='dolu'){hataVer('Bu dünya dolu.');return;}
if(m.t==='wel'&&!bitti){
bitti=true;clearTimeout(zm);
AG.rol='misafir';AG.kod=kod;AG.host=c;
misafirVeri(m);tamam(kod);return;
}
misafirVeri(m);
});
c.on('close',()=>{if(AG.rol==='misafir'){if(yolcu)yolcuSuya('Bağlantı koptu, tekneden ayrıldın.');mesaj('Ev sahibiyle bağlantı koptu.',5000);AG.host=null;uzakTemizle();AG.adet=1;const e=document.getElementById('agRozet');if(e)e.textContent='Bağlantı koptu';}});
});
},hata);
}
function misafirVeri(m){
if(m.t==='wel'){
zaman=m.z;hava.tip=m.h;hava.sayac=1e9;
(m.l||[]).forEach(o=>uzakEkle(o.i,o.k));
} else if(m.t==='w'){
if(Math.abs(m.z-zaman)>0.05)zaman=m.z;
if(HAVA_P[m.h])hava.tip=m.h;hava.sayac=1e9;
} else if(m.t==='j'){uzakEkle(m.i,m.k);mesaj(karDuz(m.k).ad+' dünyaya katıldı!',3000);}
else if(m.t==='l'){const u=AG.uzak[m.i];if(u)mesaj(u.kar.ad+' ayrıldı.',3000);uzakSil(m.i);}
else if(m.t==='p'){uzakDurum(m.i,m);}
else if(m.t==='m'&&typeof m.m==='string'){mesaj(m.m.slice(0,80),3500);}
else if(m.t==='s'&&typeof m.m==='string'){konus(m.i,m.m.slice(0,20));}
else if(m.t==='r'){islem(m.i,m.m);}
}
function agGuncelle(dt,t){
if(!AG.rol)return;
uzakGuncelle(dt,t);
AG.t-=dt;AG.wt-=dt;
if(AG.t<=0){
AG.t=0.12;
const r=n=>Math.round(n*100)/100;
const rbk=(yer==='tekne')?(yolcu?yolcu.o:AG.id):'';
agYayin({t:'p',i:AG.id,x:r(camera.position.x),z:r(camera.position.z),ey:r(camera.position.y),yw:r(camera.rotation.y),pt:r(oyuncu.pitch),tx:r(tekneOwn.position.x),tz:r(tekneOwn.position.z),ty:r(yolcu?yawSakla:tekneYaw),tk:D.tekne,rb:rbk,lx:r(oyuncu.x),lz:r(oyuncu.z),ly:r(yy),lw:r(oyuncu.yaw),ob:(yer==='tekne'&&!yolcu)?1:0,yl:Array.from(AG.yolcular),md:mod==='surus'?1:0});
}
if(AG.rol==='host'&&AG.wt<=0){AG.wt=4;agYayin({t:'w',z:zaman,h:hava.tip});}
}
const SOHBET=['Selam!','Balık var!','Bana gel','Yardım!','Harika!','Tebrikler!','Hadi balığa','Görüşürüz'];
const sohbetEl=document.getElementById('sohbet'),btnSohbet=document.getElementById('btnSohbet');
sohbetEl.innerHTML=SOHBET.map((m,i)=>'<button onclick="sohbetGonder('+i+')">'+m+'</button>').join('');
btnSohbet.onclick=()=>{sohbetEl.style.display=sohbetEl.style.display==='grid'?'none':'grid';};
function sohbetGonder(i){
sohbetEl.style.display='none';const m=SOHBET[i];if(!m)return;
mesaj(KAR.ad+': '+m,2500);agYayin({t:'s',i:AG.id,m:m});
}
function konus(id,m){
const u=AG.uzak[id];if(!u)return;
if(u.bal){u.g.remove(u.bal);if(u.bal.material.map)u.bal.material.map.dispose();u.bal.material.dispose();}
u.bal=etiketYap(String(m).slice(0,20),'#ffffff');u.bal.position.y=3.1;u.g.add(u.bal);u.balT=5;
mesaj(u.kar.ad+': '+m,2500);
}
_y('Yükleniyor: 20-yolcu');
function rGonder(hedef,m){
if(!AG.rol)return;
if(hedef===AG.id){islem(AG.id,m);return;}
if(AG.rol==='host')agGonder(AG.baglar[hedef],{t:'r',to:hedef,i:AG.id,m:m});
else agGonder(AG.host,{t:'r',to:hedef,m:m});
}
function islem(k,m){
if(!m||typeof m.t!=='string')return;
if(m.t==='bin')ownerBin(k);
else if(m.t==='binr')yolcuYanit(k,m);
else if(m.t==='ayr'){
if(AG.yolcular.delete(k)){const u=AG.uzak[k];mesaj((u?u.kar.ad:'Yolcu')+' tekneden ayrıldı.',2500);}
}
}
function ownerBin(pid){
const u=AG.uzak[pid];
let ok=true,r='';
if(!u){ok=false;r='Oyuncu bulunamadı.';}
else if(yer!=='tekne'||yolcu){ok=false;r='Sürücü şu an teknede değil.';}
else if(!AG.yolcular.has(pid)&&AG.yolcular.size>=TEKNELER[D.tekne].kap-1){ok=false;r='Tekne dolu.';}
else if(Math.hypot(u.x-tekne.position.x,u.z-tekne.position.z)>14){ok=false;r='Tekneden çok uzaktasın.';}
if(ok&&!AG.yolcular.has(pid)){AG.yolcular.add(pid);mesaj(u.kar.ad+' teknene bindi!',3000);}
rGonder(pid,{t:'binr',ok:ok?1:0,r:r,tk:D.tekne});
}
function yakinUzakTekne(x,z,r,hepsi){
let en=null,ed=r;
for(const id in AG.uzak){
const u=AG.uzak[id];
if(!u.tg||u.tk<0||!u.ob)continue;
const dolu=(u.yl?u.yl.length:0)>=TEKNELER[u.tk].kap-1;
if(dolu&&!hepsi)continue;
const d=Math.hypot(u.tg.position.x-x,u.tg.position.z-z);
if(d<ed){ed=d;en={id:id,u:u,ad:u.kar.ad,dolu:dolu};}
}
return en;
}
function yolcuIste(id){
if(yolcu||gecisde||!AG.rol)return;
const u=AG.uzak[id];if(!u||!u.tg)return;
const n=performance.now();
if(AG.bekle&&n-AG.bekle.t<3000)return;
AG.bekle={id:id,t:n};
mesaj(u.kar.ad+' teknesine binmek için istek gönderildi...',2000);
rGonder(id,{t:'bin'});
}
function yolcuYanit(o,m){
AG.bekle=null;
if(!m.ok){mesaj(m.r||'Tekneye binemedin.',3000);return;}
if(yolcu||(yer!=='yuz'&&yer!=='kara')){rGonder(o,{t:'ayr'});return;}
yolcuBasla(o,m.tk);
}
function yolcuBasla(o,tk){
const u=AG.uzak[o];
if(!u||!u.tg||!TEKNELER[tk]){rGonder(o,{t:'ayr'});mesaj('Tekne artık yok.',2500);return;}
yawSakla=tekneYaw;
yolcu={o:o,tk:tk,t0:performance.now()};
tekneDoldur(tasiyici,tk);tasiyici.visible=true;tekne=tasiyici;
tekne.position.set(u.tg.position.x,u.tg.position.y,u.tg.position.z);tekneYaw=u.tg.rotation.y;tekneHiz=0;
const jet=!!TEKNELER[tk].jet;
yer='tekne';mod='yuru';yy=0;vy=0;
oyuncu.x=jet?0:0.8;oyuncu.z=jet?0.95:-0.9;oyuncu.yaw=0;
olta.durum='bos';samandira.visible=false;
motorKur(tk);sesTirman();
mesaj(u.kar.ad+' teknesine bindin! '+(jet?'Sıkı tutun!':'Birlikte balık tutabilirsiniz.'),3500);
}
function yolcuBitir(bildir){
if(!yolcu)return;
const o=yolcu.o;
yolcu=null;tekne=tekneOwn;tasiyici.visible=false;tekneYaw=yawSakla;tekneHiz=0;
motorKur();
if(bildir!==false)rGonder(o,{t:'ayr'});
}
function yolcuSuya(msg){
if(!yolcu)return;
const c=Math.cos(tekneYaw),s=Math.sin(tekneYaw);
let p=null;
const adaylar=[3.2,-3.2,5.5,-5.5];
for(let i=0;i<adaylar.length;i++){const lx=adaylar[i],x=tekne.position.x+lx*c+oyuncu.z*s,z=tekne.position.z-lx*s+oyuncu.z*c;if(suda(x,z)){p=[x,z];break;}}
if(!p)p=[tekne.position.x,tekne.position.z];
oyuncu.yaw+=tekneYaw;sx=p[0];sz=p[1];yer='yuz';mod='yuru';yy=0;vy=0;
olta.durum='bos';samandira.visible=false;
const bildir=!!AG.uzak[yolcu.o];
yolcuBitir(bildir);
if(msg)mesaj(msg,3500);
}
function yolcuSenk(dt){
const u=AG.uzak[yolcu.o];
if(!u||!u.tg){yolcuSuya('Sürücü ayrıldı.');return;}
if(dt<=0)return;
const b=u.tg,px=tekne.position.x,pz=tekne.position.z;
tekne.position.x=b.position.x;tekne.position.z=b.position.z;tekneYaw=b.rotation.y;
const vx=(b.position.x-px)/dt,vz=(b.position.z-pz)/dt;
const hh=-(vx*Math.sin(tekneYaw)+vz*Math.cos(tekneYaw));
tekneHiz+=(Math.max(-30,Math.min(40,hh))-tekneHiz)*Math.min(1,dt*6);
if(u.tk!==yolcu.tk&&TEKNELER[u.tk]){yolcu.tk=u.tk;tekneDoldur(tasiyici,u.tk);motorKur(u.tk);}
if(!yolcu.uyar&&!u.ob){yolcu.uyar=1;mesaj('Sürücü tekneden ayrıldı. İstersen suya atlayabilirsin.',3500);}
if(u.ob)yolcu.uyar=0;
if(performance.now()-yolcu.t0>4000&&u.yl&&u.yl.indexOf(AG.id)<0){yolcuSuya('Tekneden ayrıldın.');}
}
function ortakK(){return (yer==='tekne'&&AG.rol&&(yolcu||AG.yolcular.size>0))?0.8:1;}
_y('Yükleniyor: 13-dongu');
const saat=new THREE.Clock();
const paraEl=document.getElementById('para'),bilgiEl=document.getElementById('bilgi');
const btnOltaEl=document.getElementById('btnOlta'),btnTekneEl=document.getElementById('btnTekne'),btnInEl=document.getElementById('btnIn'),btnEvEl=document.getElementById('btnEv'),btnUyuEl=document.getElementById('btnUyu');
const gecici=new THREE.Vector3();
let carpmaCd=0,isaretKare=0,oncekiYY=0,introT=0,wakeT=0,bob=0,sonPara='',sonBilgi='';
const IK_PARA='<svg class="ik" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.500 9.500c0-1.700 5-1.700 5 0s-5 1.800-5 3.500 5 1.800 5 0"/></svg>';
function introSurucu(dt){
introT+=dt;
if(olta.durum==='bos'){
if(introT>2){
introT=0;
const a=oyuncu.yaw+tekneYaw,bx=camera.position.x-Math.sin(a)*9,bz=camera.position.z-Math.cos(a)*9;
olta.durum='atis';olta.t=0;olta.sure=0;olta.isirma=0;olta.isirmaSure=3;olta.hx=bx;olta.hz=bz;
rod.localToWorld(olta.bas.set(0,1.6,0));samandira.position.copy(olta.bas);samandira.visible=true;rodKick=0.8;sesAt();
}
} else if(olta.durum==='isirdi'&&olta.isirma>0.8){
introT=-2;
const i=Math.random()<0.3?4+Math.floor(Math.random()*4):Math.floor(Math.random()*4);
sesMakara();balikBaslat(BALIKLAR[i]);olta.durum='bos';samandira.visible=false;rodKick=0.8;
}
}
function dongu(){
requestAnimationFrame(dongu);
const rdt=Math.min(saat.getDelta(),0.1),dt=duraklat?0:rdt,t=saat.elapsedTime;
if(!document.hidden)perfGuncelle(rdt);
if(!basladi){yer='tekne';mod='yuru';oyuncu.x=0.3;oyuncu.z=-1.0;oyuncu.yaw=-0.12+Math.sin(t*0.2)*0.12;oyuncu.pitch=-0.13;tekne.position.x=0;tekne.position.z=-30;tekneYaw=0;tekneHiz=0;introSurucu(dt);}
suMat.uniforms.time.value=t;
zaman=(zaman+dt*0.05)%24;
gokGuncelle();
havaGuncelle(dt);
agGuncelle(dt,t);
vy-=9.8*dt;yy+=vy*dt;if(yy<0){yy=0;vy=0;}
if(yer==='tekne'&&!yolcu&&tekJet())mod='surus';
const gir=(basladi&&!duraklat)?1:0;
const ileri=gir*(-(joy.y)+((tus['w']?1:0)-(tus['s']?1:0))),yan=gir*(joy.x+((tus['d']?1:0)-(tus['a']?1:0)));
if(yer==='tekne'){
if(mod==='surus'){
tekneHiz+=(ileri*TEKNELER[D.tekne].hiz-tekneHiz)*dt*0.8;
tekneYaw-=yan*dt*0.8*(Math.abs(tekneHiz)>0.5?1:0);
oyuncu.x=0;oyuncu.z=tekJet()?-0.1:0.6;
} else {
tekneHiz*=0.95;
const a=oyuncu.yaw;
oyuncu.x+=(-Math.sin(a)*ileri+Math.cos(a)*yan)*YURU*dt;
oyuncu.z+=(-Math.cos(a)*ileri-Math.sin(a)*yan)*YURU*dt;
oyuncu.z=Math.max(-3.6,Math.min(1.45,oyuncu.z));
const hw=oyuncu.z>-1?1.25:Math.max(0.4,1.25-(-1-oyuncu.z)*0.28);
oyuncu.x=Math.max(-hw,Math.min(hw,oyuncu.x));
if(tekJet()){oyuncu.x=0;oyuncu.z=0.95;}
}
} else if(yer==='kara'){
tekneHiz*=0.9;
const a=oyuncu.yaw;
const dx=(-Math.sin(a)*ileri+Math.cos(a)*yan)*YURU*1.3*dt,dz=(-Math.cos(a)*ileri-Math.sin(a)*yan)*YURU*1.3*dt;
if(yuruyebilir(kx+dx,kz))kx+=dx;
if(yuruyebilir(kx,kz+dz))kz+=dz;
} else if(yer==='yuz'){
tekneHiz*=0.9;
const a=oyuncu.yaw;
const dx=(-Math.sin(a)*ileri+Math.cos(a)*yan)*3.0*dt,dz=(-Math.cos(a)*ileri-Math.sin(a)*yan)*3.0*dt;
if(suda(sx+dx,sz)&&Math.hypot(sx+dx,sz)<DUNYA_R-20)sx+=dx;
if(suda(sx,sz+dz)&&Math.hypot(sx,sz+dz)<DUNYA_R-20)sz+=dz;
} else {
tekneHiz*=0.9;
const a=oyuncu.yaw;
const dx=(-Math.sin(a)*ileri+Math.cos(a)*yan)*YURU*dt,dz=(-Math.cos(a)*ileri-Math.sin(a)*yan)*YURU*dt;
if(evYuruyebilir(ex+dx,ez))ex+=dx;
if(evYuruyebilir(ex,ez+dz))ez+=dz;
}
carpmaCd-=dt;
if(yolcu)yolcuSenk(dt);else {
const nx=tekne.position.x-Math.sin(tekneYaw)*tekneHiz*dt,nz=tekne.position.z-Math.cos(tekneYaw)*tekneHiz*dt;
const bx=nx-Math.sin(tekneYaw)*3.8,bz=nz-Math.cos(tekneYaw)*3.8;
if(karaCarpar(nx,nz)||karaCarpar(bx,bz)||Math.hypot(nx,nz)>DUNYA_R-30){
if(Math.abs(tekneHiz)>2&&carpmaCd<=0){sesCarpma();mesaj(Math.hypot(nx,nz)>DUNYA_R-30?'Dünyanın sonu! Geri dön.':'Karaya çarptın! Yön değiştir.',1500);carpmaCd=1.5;}
tekneHiz*=-0.25;
} else {tekne.position.x=nx;tekne.position.z=nz;}
}
const salla=(TEKNELER[tekIdx()].sabit?0.35:1)*(1+hava.yagis*(hava.tip==='firtina'?2:0.5));
wakeT-=dt;
if(Math.abs(tekneHiz)>3&&wakeT<=0){wakeT=0.09;const sp=Math.min(1,Math.abs(tekneHiz)/14);for(let q=0;q<2;q++){const sd=q?1:-1;sicra(tekne.position.x+Math.sin(tekneYaw)*3.2+Math.cos(tekneYaw)*sd*1.4,0.2,tekne.position.z+Math.cos(tekneYaw)*3.2-Math.sin(tekneYaw)*sd*1.4,2,0.9+sp,0.8+sp);}}
tekne.position.y=waveH(tekne.position.x,tekne.position.z,t)*0.85-0.45;
tekne.rotation.set(Math.sin(t*1.0)*0.015*salla,tekneYaw,Math.sin(t*1.2)*0.03*salla);
camera.rotation.order='YXZ';
{const hr=(Math.hypot(ileri,yan)>0.2&&yy<=0.001&&!(yer==='tekne'&&mod==='surus')&&yer!=='yuz')?1:0;bob+=(hr-bob)*Math.min(1,dt*8);}
const bobY=Math.sin(t*9)*0.035*bob;
if(yer==='tekne'){
const c=Math.cos(tekneYaw),s=Math.sin(tekneYaw);
camera.position.set(tekne.position.x+oyuncu.x*c+oyuncu.z*s,tekne.position.y+tekGoz()+yy+bobY,tekne.position.z-oyuncu.x*s+oyuncu.z*c);
camera.rotation.y=oyuncu.yaw+tekneYaw;
} else if(yer==='kara'){
camera.position.set(kx,2.65+yy+bobY,kz);
camera.rotation.y=oyuncu.yaw;
} else if(yer==='yuz'){
camera.position.set(sx,waveH(sx,sz,t)+0.9+Math.sin(t*2)*0.04,sz);
camera.rotation.y=oyuncu.yaw;
} else {
camera.position.set(ex,1.65+yy+bobY,ez);
camera.rotation.y=oyuncu.yaw;
}
camera.rotation.x=oyuncu.pitch;
camera.updateMatrixWorld(true);
gok.position.copy(camera.position);
yildizlar.position.copy(camera.position);
ay.position.copy(camera.position).addScaledVector(SUN,-1000);
ay.visible=SUN.y<0.05;
su.position.set(Math.round(camera.position.x/CELL)*CELL,0,Math.round(camera.position.z/CELL)*CELL);
gunes.position.set(camera.position.x+SUN.x*100,SUN.y*100,camera.position.z+SUN.z*100);
gunes.target.position.set(camera.position.x,0,camera.position.z);
bulutlar.forEach(b=>{b.userData.a+=dt*b.userData.v;b.position.set(camera.position.x+Math.cos(b.userData.a)*b.userData.d,b.userData.h,camera.position.z+Math.sin(b.userData.a)*b.userData.d);});
gulls.forEach(g=>{
g.a+=dt*g.v;
const cx=g.c?tekne.position.x:0,cz=g.c?tekne.position.z:-60;
g.m.position.set(cx+Math.cos(g.a)*g.r,g.h+Math.sin(t+g.o)*2,cz+Math.sin(g.a)*g.r);
g.m.rotation.y=Math.atan2(-Math.sin(g.a)*g.v,Math.cos(g.a)*g.v);
const f=Math.sin(t*6+g.o)*0.5;g.k1.rotation.z=f;g.k2.rotation.z=-f;
});
if(basladi&&yer!=='ev'){
const px=camera.position.x,pz=camera.position.z;
if(Math.hypot(px-sonSisX,pz-sonSisZ)>12){sisAc(px,pz,95);sonSisX=px;sonSisZ=pz;}
ADALAR.forEach(a=>{
if(D.adaKesif[a.id])return;
const dx=(px-a.cx)/(a.rx+70),dz=(pz-a.cz)/(a.rz+70);
if(dx*dx+dz*dz<1){
D.adaKesif[a.id]=true;D.para+=150;sisAc(a.cx,a.cz,Math.max(a.rx,a.rz)+80);
mesaj('KEŞİF: '+a.ad+'! (+150 TL) Tüccar: '+(TUCCARLAR.find(x=>x.ada===a.id)||{ad:''}).ad,5000);
sesKesif();kaydet();
}
});
}
rod.visible=(yer==='tekne'||yer==='kara')&&!(yer==='tekne'&&(mod==='surus'||tekJet()))&&panel.style.display!=='block';
rodKick*=Math.exp(-dt*5);
rod.rotation.x=-1.05+rodKick+(olta.durum==='isirdi'?0.2+Math.sin(t*35)*0.05:0);
rod.rotation.z=olta.durum==='isirdi'?-0.15+Math.sin(t*40)*0.03:-0.15;
if(olta.durum==='atis'){
olta.t+=dt;const u=Math.min(olta.t/0.7,1);
const hh=waveH(olta.hx,olta.hz,t);
samandira.position.set(lr(olta.bas.x,olta.hx,u),lr(olta.bas.y,hh,u)+Math.sin(u*Math.PI)*3,lr(olta.bas.z,olta.hz,u));
if(u>=1){olta.durum='bekle';olta.sure=0;sesSuya();sicra(olta.hx,hh,olta.hz,16,2,3);mesaj('Olta atıldı...');}
} else if(olta.durum==='bekle'){
olta.sure+=dt;
if(olta.sure>=olta.isirmaSure){olta.durum='isirdi';olta.isirma=0;sesIsirma();mesaj('BALIK YEMLEDİ! ÇEK!',1500);}
} else if(olta.durum==='isirdi'){
olta.isirma+=dt;
if(olta.isirma>OLTALAR[D.olta].pencere){olta.durum='bos';samandira.visible=false;sesKacti();mesaj('Çok geç kaldın, balık kaçtı.');}
}
if(olta.durum!=='bos'){
const bx=samandira.position.x,bz=samandira.position.z,bh=waveH(bx,bz,t);
if(olta.durum!=='atis')samandira.position.y=bh+(olta.durum==='isirdi'?-0.12+Math.sin(t*25)*0.1:0.02+Math.sin(t*3)*0.03);
const hizli=olta.durum==='isirdi';
const fr=hizli?(t*2.5)%1:(t*0.4)%1;
halka.visible=olta.durum!=='atis';if(hizli&&Math.random()<dt*6)sicra(bx,bh,bz,5,1.2,2.2);halka.position.set(bx,bh+0.06,bz);halka.scale.setScalar(1+fr*(hizli?4:2));
halka.material.opacity=(hizli?0.7:0.25)*(1-fr);
const tip=rod.localToWorld(gecici.set(0,1.6,0));
const pa=lineGeo.attributes.position;
pa.setXYZ(0,tip.x,tip.y,tip.z);pa.setXYZ(1,bx,samandira.position.y+0.3,bz);pa.needsUpdate=true;
misina.visible=true;
} else {halka.visible=false;misina.visible=false;}
damla.guncelle(dt);altin.guncelle(dt);
koepekGuncelle(dt,t);
balikGuncelle(dt);
npcGuncelle(t,camera.position.x,camera.position.z);
if(basladi&&!duraklat){
const hareket=Math.hypot(ileri,yan)>0.2;
if(hareket&&yy<=0.001&&!(yer==='tekne'&&mod==='surus')){
SES.adimT-=dt;
if(SES.adimT<=0){if(yer==='yuz'){SES.adimT=0.8;sesYuz();}else{SES.adimT=yer==='kara'?0.36:0.44;sesAdim(yer==='kara'?'tahta':(yer==='ev'?'ev':'guverte'));}}
} else SES.adimT=Math.min(SES.adimT,0.1);
if(oncekiYY>0.001&&yy<=0.001)sesIn(yer);
oncekiYY=yy;
}
sesGuncelle(dt,t,Math.abs(tekneHiz)/TEKNELER[tekIdx()].hiz);
bitCd-=dt;
if(yer!=='yuz'&&can<100)can=Math.min(100,can+dt*4);
hKare++;if(hKare>=7){hKare=0;haritaCiz();}
isaretKare++;
if(isaretKare>=20){isaretKare=0;npcler.forEach(n=>{const m=gorevHazir(n.t)?n.tex2:n.tex1;if(n.is.material.map!==m){n.is.material.map=m;n.is.material.needsUpdate=true;}});}
const yt=(yer!=='ev'&&yer!=='yuz')?enYakinTuccar():null;
btnDukkan.style.display=yt?'flex':'none';
if(yt)bt(btnDukkan,yt.ad);
btnOltaEl.style.display=(yer==='ev'||yer==='yuz'||(yer==='tekne'&&tekJet()))?'none':'flex';
document.getElementById('btnAt').style.display=(((yer==='tekne'&&(mod==='yuru'||tekJet()))||yer==='kara')&&olta.durum==='bos')?'flex':'none';
bt(btnZiplaEl,yer==='yuz'?'Tırman':'Zıpla');
haritaEl.style.display=yer==='ev'?'none':'block';
btnTekneEl.style.display=(yer==='tekne'&&!yolcu&&!tekJet())?'flex':'none';
bt(btnOltaEl,olta.durum==='bos'?'Olta At':(olta.durum==='bekle'?'Oltayı Çek':(olta.durum==='atis'?'...':'ÇEK!')));
let inYazi='';
if(yer==='tekne'&&(mod==='yuru'||tekJet())&&olta.durum==='bos'){
const e=enYakinYuru(tekne.position.x,tekne.position.z);
if(e&&e.d<12)inYazi='Tekneden İn';
} else if(yer==='kara'&&olta.durum==='bos'){
if(Math.hypot(kx-tekne.position.x,kz-tekne.position.z)<9)inYazi='Tekneye Bin';
else if(AG.rol&&!yolcu){const r=yakinUzakTekne(kx,kz,10);if(r)inYazi='Bin: '+r.ad;}
}
btnInEl.style.display=inYazi?'flex':'none';
if(inYazi)bt(btnInEl,inYazi);
let evYazi='';
if(yer==='kara'&&olta.durum==='bos'&&Math.hypot(kx+4,kz+71.5)<3)evYazi='Eve Gir';
else if(yer==='ev'&&Math.hypot(ex,ez-3)<2.3)evYazi='Dışarı Çık';
btnEvEl.style.display=evYazi?'flex':'none';
if(evYazi)bt(btnEvEl,evYazi);
btnUyuEl.style.display=(yer==='ev'&&Math.hypot(ex+2.5,ez+1.8)<2.8)?'flex':'none';
const sa=Math.floor(zaman),dk=Math.floor((zaman-sa)*60);
const pS=IK_PARA+'<span>'+D.para.toLocaleString('tr-TR')+' TL</span>';
if(pS!==sonPara){sonPara=pS;paraEl.innerHTML=pS;}
const bS='<div class="chip"><b>'+(sa<10?'0':'')+sa+':'+(dk<10?'0':'')+dk+'</b><span class="sep">|</span>'+(yer==='ev'?'Ev':bolgeAdi())+'<span class="sep">|</span>'+HAVA_AD[hava.tip]+'</div><div class="chip"><i>Yem</i><b>'+YEMLER[D.yemSecili].ad+' '+D.yemler[D.yemSecili]+'</b><i>Olta</i><b>'+OLTALAR[D.olta].ad+'</b><i>Tekne</i><b>'+(yolcu&&AG.uzak[yolcu.o]?AG.uzak[yolcu.o].kar.ad+' ('+TEKNELER[yolcu.tk].ad+')':TEKNELER[D.tekne].ad)+'</b><i>Sepet</i><b>'+D.sepet.length+'</b>'+(can<100?'<i>Can</i><b style="color:#ff8a80">'+Math.round(can)+'</b>':'')+'</div>';
if(bS!==sonBilgi){sonBilgi=bS;bilgiEl.innerHTML=bS;}
basKontT-=dt;if(basladi&&basKontT<=0){basKontT=2;basarimKontrol();}
golgeKare();
renderer.render(yer==='ev'?evSahne:scene,camera);
}
_y('Yükleniyor: 15-menu');
const KAL={dusuk:{pr:0.9,golge:false,sis:500,msh:512,seg:90,gk:3,ad:'Düşük'},orta:{pr:1.5,golge:true,sis:850,msh:1024,seg:130,gk:2,ad:'Orta'},yuksek:{pr:2,golge:true,sis:1200,msh:2048,seg:180,gk:1,ad:'Yüksek'}};
function kaliteUygula(){
const k=KAL[AY.kalite]||KAL.orta;
const dpr=window.devicePixelRatio||1;
renderer.setPixelRatio(Math.max(0.45,Math.min(dpr,k.pr)*AY.coz*dinK));
suSeg(k.seg);renderer.shadowMap.needsUpdate=true;
renderer.setSize(innerWidth,innerHeight);
const acik=k.golge&&AY.golge;
if(gunes.castShadow!==acik)gunes.castShadow=acik;
if(gunes.shadow.mapSize.x!==k.msh){
gunes.shadow.mapSize.set(k.msh,k.msh);
if(gunes.shadow.map){gunes.shadow.map.dispose();gunes.shadow.map=null;}
}
scene.fog.far=k.sis;
}
let golgeSay=0;
function golgeKare(){const k=KAL[AY.kalite]||KAL.orta;if(!gunes.castShadow||!gunes.visible)return;if(++golgeSay>=k.gk){golgeSay=0;renderer.shadowMap.needsUpdate=true;}}
const fpsEl=document.getElementById('fps');
let ema=0.02,perfT=4,perfIyi=0,fpsN=0,fpsT=0;
function perfGuncelle(dt){
dt=Math.min(dt,0.1);ema+=(dt-ema)*0.04;fpsN++;fpsT+=dt;
if(fpsT>=0.5){if(AY.fps)fpsEl.textContent=Math.round(fpsN/fpsT)+' FPS  ·  çözünürlük %'+Math.round(dinK*100);fpsN=0;fpsT=0;}
if(!AY.oto)return;
perfT-=dt;if(perfT>0)return;
if(ema>0.029&&dinK>0.5){dinK=Math.max(0.5,dinK-0.1);perfT=2;perfIyi=0;kaliteUygula();}
else if(ema<0.0185&&dinK<1){perfIyi+=dt;if(perfIyi>25){dinK=Math.min(1,dinK+0.05);perfIyi=0;perfT=3;kaliteUygula();}}
else perfIyi=0;
}
const ayarEl=document.getElementById('ayarlar'),girisEl=document.getElementById('giris');
let ayarOyun=false;
function ayMsg(m){const e=document.getElementById('aym');if(e)e.textContent=m;}
function ayarAc(oyundan){
ayarOyun=!!oyundan;
if(oyundan){duraklat=true;}
const sl=(ad,k)=>'<div class="satir"><span>'+ad+'</span><input type="range" min="0" max="100" value="'+Math.round(AY[k]*100)+'" oninput="ayarSes(\''+k+'\',this.value)"><b>%</b></div>';
let h=ustBar('Ayarlar','ayarKapat()')+'<div class="msg" id="aym"></div>';
h+='<h3>Ses</h3>'+sl('Genel ses','ses')+sl('Efektler','sfx')+sl('Müzik ve ortam','muzik');
h+='<h3>Grafik</h3><div>';
Object.keys(KAL).forEach(k=>{h+='<button class="sek'+(AY.kalite===k?' acik':'')+'" onclick="kaliteSec(\''+k+'\')">'+KAL[k].ad+'</button>';});
h+='<button class="sek'+(AY.golge?' acik':'')+'" onclick="golgeDeg()">Gölgeler: '+(AY.golge?'Açık':'Kapalı')+'</button><button class="sek'+(AY.oto?' acik':'')+'" onclick="otoDeg()">Otomatik performans: '+(AY.oto?'Açık':'Kapalı')+'</button><button class="sek'+(AY.fps?' acik':'')+'" onclick="fpsDeg()">FPS göster: '+(AY.fps?'Açık':'Kapalı')+'</button></div>';
h+='<div class="satir"><span>Çözünürlük</span><input type="range" min="50" max="100" value="'+Math.round(AY.coz*100)+'" oninput="cozAyar(this.value)"><b>%</b></div>';
h+='<div class="not">Telefon kasıyorsa Düşük seç, çözünürlüğü azalt veya gölgeleri kapat.</div>';
h+='<h3>Kayıt</h3><div class="not">Oyun telefonda otomatik kaydedilir. Gerçek bir sunucu yok; "Buluta Kaydet" kayıt kodunu paylaşma menüsüyle Drive, Telegram (Kayıtlı Mesajlar) veya WhatsApp gibi bir yere göndermeni sağlar. Başka telefonda "Kod Yükle" ile yeni bir dünya olarak açarsın.'+(oyundan?'':' Dünyanı yedeklemek için oyunun içindeki Ayarlar menüsünü kullan.')+'</div>';
h+=(oyundan?'<button class="yesil" onclick="bulutaKaydet()">Buluta Kaydet</button><button onclick="kodKopyala()">Kodu Kopyala</button><button onclick="kayitIndir()">Dosya İndir</button>':'')+'<button class="gri" onclick="kodYukle()">Kod Yükle</button>';
h+='<textarea id="kodKutu" placeholder="Kayıt kodunu buraya yapıştır, sonra Kod Yükle\'ye bas"></textarea>';
if(AG.rol)h='<div class="msg">Çok oyunculu: dünya kodu '+AG.kod+' ('+(AG.rol==='host'?'ev sahibi':'misafir')+', '+AG.adet+' oyuncu)</div>'+h;
h+='<div style="margin-top:10px"><button class="kapat" onclick="ayarKapat()">'+(oyundan?'Oyuna Dön':'Kapat')+'</button>'+(oyundan?'<button class="gri" onclick="anaMenu()">Ana Menü</button>':'')+'</div>';
ayarEl.innerHTML=h;ayarEl.style.display='block';
}
function ayarKapat(){ayarEl.style.display='none';duraklat=false;ayarKaydet();}
function anaMenu(){kaydet();location.reload();}
function ayarSes(k,v){AY[k]=v/100;sesBaslat();sesVolGuncelle();ayarKaydet();if(k==='sfx')sesTik();}
function kaliteSec(k){AY.kalite=k;kaliteUygula();ayarKaydet();ayarAc(ayarOyun);}
function otoDeg(){AY.oto=!AY.oto;if(!AY.oto){dinK=1;kaliteUygula();}ayarKaydet();ayarAc(ayarOyun);}
function fpsDeg(){AY.fps=!AY.fps;fpsEl.style.display=AY.fps?'block':'none';ayarKaydet();ayarAc(ayarOyun);}
function golgeDeg(){AY.golge=!AY.golge;kaliteUygula();ayarKaydet();ayarAc(ayarOyun);}
function cozAyar(v){AY.coz=v/100;kaliteUygula();ayarKaydet();}
function kayitKodu(){
kaydet();
return 'BALIKCI1:'+btoa(unescape(encodeURIComponent(JSON.stringify(D))));
}
async function bulutaKaydet(){
const kod=kayitKodu();
document.getElementById('kodKutu').value=kod;
try{
if(navigator.share){await navigator.share({title:'Balıkçı kaydı',text:kod});ayMsg('Paylaşma menüsü açıldı. Drive, Telegram Kayıtlı Mesajlar gibi bir yere kaydet.');return;}
}catch(e){if(e&&e.name==='AbortError'){ayMsg('Paylaşma iptal edildi.');return;}}
kodKopyala();
}
async function kodKopyala(){
const kod=kayitKodu();document.getElementById('kodKutu').value=kod;
try{await navigator.clipboard.writeText(kod);ayMsg('Kayıt kodu kopyalandı. İstediğin yere yapıştırıp sakla.');}
catch(e){const k=document.getElementById('kodKutu');k.focus();k.select();ayMsg('Kod aşağıdaki kutuda, elle kopyala.');}
}
function kayitIndir(){
try{
const b=new Blob([kayitKodu()],{type:'text/plain'}),a=document.createElement('a');
a.href=URL.createObjectURL(b);a.download='balikci-kayit.txt';a.click();ayMsg('Dosya indirildi.');
}catch(e){ayMsg('İndirme çalışmadı, "Kodu Kopyala" kullan.');}
}
function kodYukle(){
try{
let k=document.getElementById('kodKutu').value.trim();
if(k.indexOf('BALIKCI1:')!==0){ayMsg('Geçerli bir kayıt kodu değil.');return;}
const o=JSON.parse(decodeURIComponent(escape(atob(k.slice(9)))));
if(typeof o.para!=='number'){ayMsg('Kayıt bozuk.');return;}
const w=dunyaYeni('Yüklenen dünya');localStorage.setItem(w.key,JSON.stringify(o));ayMsg('Yeni dünya olarak eklendi! Tek Oyuncu listesinde göreceksin.');
}catch(e){ayMsg('Kod okunamadı.');}
}
function tamEkran(){
try{const d=document.documentElement;if(d.requestFullscreen&&!document.fullscreenElement)d.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}
try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}
}
function oyunuBaslat(yeni,key){
sesBaslat();tamEkran();
Dyukle(key);
sisX.globalCompositeOperation='source-over';sisX.fillStyle='#0b1a2e';sisX.fillRect(0,0,SIS_N,SIS_N);sisAc(0,-70,140);
if(!localStorage.getItem(key))yeni=true;
if(yeni){zaman=9;D.zaman=9;}
else{zaman=D.zaman;sisYukle();}
sonSisX=1e9;sonSisZ=1e9;
tekneKur();rodKur();
olta.durum='bos';samandira.visible=false;mod='yuru';tekneHiz=0;yy=0;vy=0;
const p=D.poz;
tekne.position.set(0,0,-30);tekneYaw=0;yer='tekne';oyuncu.x=0;oyuncu.z=0.3;oyuncu.yaw=0;oyuncu.pitch=-0.1;
if(!yeni&&p&&isFinite(p.tx)&&isFinite(p.tz)&&!karaCarpar(p.tx,p.tz)){
tekne.position.set(p.tx,0,p.tz);tekneYaw=p.tyaw||0;oyuncu.yaw=p.yaw||0;
if(p.yer==='kara'&&yuruyebilir(p.kx,p.kz)){yer='kara';kx=p.kx;kz=p.kz;}
else if(p.yer==='ev'){yer='ev';ex=0;ez=2.6;oyuncu.yaw=0;}
}
basladi=true;duraklat=false;
document.body.classList.remove('menu');girisEl.style.display='none';ekranEl.style.display='none';
kaydet();agRozet();
mesaj(AG.rol==='misafir'?'Dünyaya katıldın! Diğer oyuncuları denizde görebilirsin.':AG.rol==='host'?'Dünya hazır. Arkadaşların kodu girip katılabilir.':(yeni?'Hoş geldin! Yem al, olta at, haritadaki adaları keşfet.':'Tekrar hoş geldin.'),4500);
}
function soru(metin,evet){
const k=document.getElementById('soruKutu');document.getElementById('soruMetin').textContent=metin;k.style.display='flex';
document.getElementById('soruEvet').onclick=()=>{k.style.display='none';evet();};
document.getElementById('soruHayir').onclick=()=>{k.style.display='none';};
}
function guvenliBaslat(yeni,key){
try{oyunuBaslat(yeni,key);}catch(e){hataGoster('Başlatma hatası: '+(e&&e.stack?e.stack:e));}
}
function hataGoster(m){const h=document.getElementById('hataKutu');if(h.style.display==='none'){h.style.display='block';h.textContent=m;}}
window.onerror=function(m,u,l,c,e){hataGoster('Hata: '+m+' (satır '+l+')'+(e&&e.stack?'\n'+e.stack.split('\n').slice(0,3).join('\n'):''));};
const ekranEl=document.getElementById('ekran');
function menuyeDon(){ekranEl.style.display='none';girisEl.style.display='flex';}
function ekranAc(h){ekranEl.innerHTML=h;ekranEl.style.display='block';girisEl.style.display='none';}
function esc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const IK_DUNYA='<svg class="ik" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>';
let secDunya=null,dunyaMod='tek';
function dunyaEkrani(mod,msg){
dunyaMod=mod;
const l=dunyalar();
if(!l.some(x=>x.id===secDunya))secDunya=l.length?l[l.length-1].id:null;
let h=ustBar(mod==='tek'?'Tek Oyuncu - Dünyalar':'Çok Oyunculu - Dünyanı Seç',mod==='tek'?'menuyeDon()':'mpEkrani()');
if(mod==='host')h+='<div class="not">Ev sahibi bir dünya seçer ve oyun kodu alır. Arkadaşların "Katıl" ile bu kodu girer.</div>';
h+='<div class="msg" id="em">'+(msg||'')+'</div>';
if(!l.length)h+='<div class="not" style="padding:18px 0">Henüz dünyan yok. "Yeni Dünya Oluştur" ile başla.</div>';
l.slice().reverse().forEach(w=>{
const o=dunyaOzet(w);
h+='<div class="dk'+(w.id===secDunya?' sec':'')+'" onclick="dunyaSecTik(\''+w.id+'\')"><div class="ik2">'+IK_DUNYA+'</div><div><b>'+esc(w.ad)+'</b><div>'+esc(o.txt)+'</div></div></div>';
});
h+='<div class="alt-bar"><button class="yesil" id="dOyna"'+(secDunya?'':' disabled')+' onclick="dunyaOyna()">'+(mod==='tek'?'Seçili Dünyayı Oyna':'Dünyayı Aç ve Kod Al')+'</button><button onclick="dunyaOlustur()">Yeni Dünya Oluştur</button>'+(mod==='tek'?'<button class="kirmizi"'+(secDunya?'':' disabled')+' onclick="dunyaSilSor()">Sil</button>':'')+'<button class="gri" onclick="'+(mod==='tek'?'menuyeDon()':'mpEkrani()')+'">Geri</button></div>';
ekranAc(h);
}
function dunyaSecTik(id){secDunya=id;sesTik();dunyaEkrani(dunyaMod);}
function dunyaOlustur(){
sesTik();
ekranAc(ustBar('Yeni Dünya','dunyaEkrani(dunyaMod)')+'<div class="not">Dünyana bir isim ver. Her dünyanın kendi parası, balıkları ve keşfi vardır.</div><input type="text" id="dAd" maxlength="20" placeholder="Dünya adı" style="letter-spacing:1px;text-transform:none;margin:12px 0"><div class="alt-bar"><button class="yesil" onclick="dunyaOlusturTamam()">Oluştur</button><button class="gri" onclick="dunyaEkrani(dunyaMod)">İptal</button></div>');
}
function dunyaOlusturTamam(){
const w=dunyaYeni(document.getElementById('dAd').value);secDunya=w.id;
dunyaEkrani(dunyaMod,'"'+w.ad+'" oluşturuldu.');
}
function dunyaSilSor(){
const w=dunyalar().find(x=>x.id===secDunya);if(!w)return;
soru('"'+w.ad+'" dünyası kalıcı olarak silinsin mi?',()=>{dunyaSil(w.id);secDunya=null;dunyaEkrani('tek','Dünya silindi.');});
}
function dunyaOyna(){
const w=dunyalar().find(x=>x.id===secDunya);if(!w)return;
sesBaslat();sesTik();
if(dunyaMod==='tek'){guvenliBaslat(false,w.key);return;}
const em=document.getElementById('em');em.textContent='Çok oyunculu bağlantı kuruluyor...';
document.getElementById('dOyna').disabled=true;
agKur(w.id,kod=>{
ekranAc(ustBar('Dünya hazır','agKapat();mpEkrani()')+'<div class="not">Arkadaşların Çok Oyunculu &rarr; Katıl bölümünde bu kodu girsin:</div><div class="kod">'+kod+'</div><div class="not">Oyun açıkken kod geçerlidir. Ev sahibi oyundan çıkarsa dünya kapanır. Kod paylaşımı için kopyalayabilirsin.</div><div class="alt-bar"><button onclick="kodPaylas(\''+kod+'\')">Kodu Paylaş</button><button class="yesil" onclick="guvenliBaslat(false,\''+w.key+'\')">Dünyaya Gir</button></div>');
},m=>{dunyaEkrani('host',m);});
}
function kodPaylas(kod){
const m='Balıkçı oyununda dünyama katıl! Çok Oyunculu > Katıl > Kod: '+kod;
try{if(navigator.share){navigator.share({text:m}).catch(()=>{});return;}}catch(e){}
try{navigator.clipboard.writeText(m);}catch(e){}
}
function mpEkrani(msg){
ekranAc(ustBar('Çok Oyunculu','menuyeDon()')+'<div class="not">Çok oyunculu mod, tek oyunculu haritadan FARKLI bir haritada oynanır. Ev sahibi dünyasını açıp bir kod alır, arkadaşları kodu girerek aynı dünyada buluşur. Tekneler iki kişiliktir: arkadaşının teknesine binip birlikte balık tutabilir, Jet Ski ile arkana yolcu alabilirsin. Herkesin parası ve balıkları kendisinindir; saat, hava ve oyuncular ortaktır. İnternet gerekir.</div><div class="msg" id="em">'+(msg||'')+'</div><div class="alt-bar"><button class="yesil" onclick="sesTik();dunyaEkrani(\'host\')">Dünya Kur (Ev Sahibi)</button><button onclick="sesTik();katilEkrani()">Katıl (Kod Gir)</button><button class="gri" onclick="menuyeDon()">Geri</button></div>');
}
function katilEkrani(msg){
ekranAc(ustBar('Dünyaya Katıl','mpEkrani()')+'<div class="not">Ev sahibinin verdiği kodu gir:</div><input type="text" id="kodGir" maxlength="6" placeholder="KOD" style="margin:12px 0"><div class="msg" id="em">'+(msg||'')+'</div><div class="alt-bar"><button class="yesil" id="katilBtn" onclick="katilTikla()">Katıl</button><button class="gri" onclick="mpEkrani()">Geri</button></div>');
}
function katilTikla(){
sesBaslat();sesTik();
const kod=document.getElementById('kodGir').value;
document.getElementById('em').textContent='Bağlanılıyor...';document.getElementById('katilBtn').disabled=true;
agKatil(kod,()=>{
guvenliBaslat(false,'balikci_misafir');
},m=>katilEkrani(m));
}
function swH(arr,anah,mevcut){
let h='';arr.forEach((c,i)=>{h+='<button class="sw'+(i===mevcut?' acik':'')+'" style="background:'+hx(c)+'" onclick="karDeg(\''+anah+'\','+i+')"></button>';});return h;
}
function stpH(ad,anah,v,n,liste){
return '<div class="stp"><button onclick="karDeg(\''+anah+'\','+((v+n-1)%n)+')">&#8249;</button><span>'+liste[v]+'</span><button onclick="karDeg(\''+anah+'\','+((v+1)%n)+')">&#8250;</button></div>';
}
function karDeg(a,v){KAR[a]=v;karKaydet();sesTik();karEkraniCiz();}
function karCiz(){
const k=karDuz(KAR);KAR=k;
document.getElementById('karKart').innerHTML='<div class="kad">'+esc(k.ad)+'</div>'+karSvg(k)+'<button onclick="sesTik();karEkraniAc()">Kişiselleştir</button>';
}
const karEkranEl=document.getElementById('karEkran');
function karEkraniAc(){karEkranEl.style.display='block';girisEl.style.display='none';karEkraniCiz();}
function karEkraniKapat(){karEkranEl.style.display='none';girisEl.style.display='flex';karCiz();}
function karRastgele(){const r=n=>Math.floor(Math.random()*n);Object.assign(KAR,{ten:r(5),sacT:r(4),sacR:r(7),ust:r(8),alt:r(6),sapT:r(4),sapR:r(6),goz:r(3),ustT:r(3)});karKaydet();sesTik();karEkraniCiz();}
function karSifirla(){const ad=KAR.ad;KAR=Object.assign({},KAR0,{ad:ad});karKaydet();sesTik();karEkraniCiz();}
function karEkraniCiz(){
const k=karDuz(KAR);KAR=k;
const eskiKay=karEkranEl.querySelector('.sec');const kay=eskiKay?eskiKay.scrollTop:0;
karEkranEl.innerHTML=ustBar('Karakterini Kişiselleştir','karEkraniKapat()')+'<div class="govde"><div class="onizle">'+karSvg(k)+'<input id="karAd" maxlength="14" value="'+esc(k.ad)+'" placeholder="Karakter adı"></div><div class="sec">'+
'<h4>Ten rengi</h4>'+swH(K_TEN,'ten',k.ten)+
'<h4>Saç stili</h4>'+stpH('','sacT',k.sacT,4,SAC_AD)+'<h4>Saç rengi</h4>'+swH(K_SAC,'sacR',k.sacR)+
'<h4>Gözlük</h4>'+stpH('','goz',k.goz,3,GOZ_AD)+
'<h4>Şapka</h4>'+stpH('','sapT',k.sapT,4,SAPKA_AD)+(k.sapT?'<h4>Şapka rengi</h4>'+swH(K_SAPKA,'sapR',k.sapR):'')+
'<h4>Üst giyim</h4>'+stpH('','ustT',k.ustT,3,UST_AD)+'<h4>Üst rengi</h4>'+swH(K_UST,'ust',k.ust)+
'<h4>Alt giyim rengi</h4>'+swH(K_ALT,'alt',k.alt)+
'<div class="alt"><h4>Hızlı işlemler</h4><button class="b" onclick="karRastgele()">Rastgele</button><button class="b" onclick="karSifirla()">Sıfırla</button><button class="b" style="background:linear-gradient(180deg,#34b36a,#238a4f)" onclick="karEkraniKapat()">Tamam</button></div></div></div>';
const ae=document.getElementById('karAd');
ae.oninput=()=>{KAR.ad=ae.value.slice(0,14)||'Oyuncu';karKaydet();};
const sc=karEkranEl.querySelector('.sec');if(sc)sc.scrollTop=kay;
}
function goGec(k){try{sessionStorage.setItem('balikci_mp',k==='mp'?'1':'0');sessionStorage.setItem('balikci_go',k);}catch(e){}location.reload();}
document.getElementById('bTek').onclick=()=>{sesBaslat();sesTik();if(MP)goGec('tek');else dunyaEkrani('tek');};
document.getElementById('bCok').onclick=()=>{sesBaslat();sesTik();if(!MP)goGec('mp');else mpEkrani();};
document.getElementById('bAyar').onclick=()=>{sesBaslat();sesTik();ayarAc(false);};
document.getElementById('menuBtn').onclick=()=>{sesTik();if(basladi)ayarAc(true);};
document.addEventListener('pointerdown',()=>sesBaslat(),{once:true});
addEventListener('resize',()=>{kaliteUygula();});
kaliteUygula();fpsEl.style.display=AY.fps?'block':'none';
karCiz();
if(MP){const al=document.querySelector('#giris .alt');if(al)al.textContent='ÇOK OYUNCULU HARİTA';}
document.body.classList.add('menu');
zaman=17.4;
gokGuncelle();
dongu();
_y('Hazır ✓');
try{const go=sessionStorage.getItem('balikci_go');sessionStorage.removeItem('balikci_go');if(go==='tek')dunyaEkrani('tek');else if(go==='mp')mpEkrani();}catch(e){}