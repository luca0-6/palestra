/* Esercizi: figure animate, macchinari e istruzioni.
   Ogni esercizio ha un codice fisso (id): kg e storico sono legati a quello, non alla posizione nella scheda. */
window.ESERCIZI = (() => {
const S='#5d636b',D='#2b2f35',CU='#3b4148',BODY='#ece7dc',ACC='#ff5a1f',CAB='#c9ccd1';
const R=(x,y,w,h,f,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const L=(a,b,c,d,w,s)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const mid=(a,b,dx=0,dy=0)=>[(a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy];
const seat=()=>R(108,270,150,6,S)+R(166,214,12,58,S)+R(128,204,92,13,CU,6);
const back=(x1,y1,x2,y2)=>L(x1,y1,x2,y2,14,CU);
const stack=(x,t)=>{let s=R(x,92,46,184,'none',4).replace('fill="none"','fill="none" stroke="'+S+'" stroke-width="5"')+L(x+15,98,x+15,272,2,'#444a51')+L(x+31,98,x+31,272,2,'#444a51');
 for(let i=0;i<12;i++){const up=i>=9?t*34:0;s+=R(x+4,262-i*9-up,38,7,i>=9?'#8f949b':'#4a4f56',2)}
 return s+L(x+23,98,x+23,262-11*9-t*34,2,CAB)};
const grip=w=>R(w[0]-4,w[1]-12,8,24,'#111316',3);
const rope=w=>L(w[0],w[1],w[0]-4,w[1]+16,5,'#d8c38a')+L(w[0],w[1],w[0]+5,w[1]+15,5,'#d8c38a')+C(w[0],w[1],4,'#111316');
const shin=(P,s)=>{const k=P.k,a=P.a,dx=a[0]-k[0],dy=a[1]-k[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;return[a[0]+uy*11*s-ux*5,a[1]-ux*11*s-uy*5]};
const SIDE=[['n','p',20],['p','k','a','f',14],['n','e','w',12]];
const mirror=o=>{const r={...o};for(const k in o)if(k.endsWith('L'))r[k.slice(0,-1)+'R']=[400-o[k][0],o[k][1]];return r};
const legs={p:[175,203],k:[222,202],a:[226,256],f:[242,259]};

const EX1=[
{n:'Chest Press',s:'3×10',up:'Spingi · espira',mus:['Pettorali','Deltoide anteriore','Tricipiti'],
 mac:'Macchina seduta con schienale verticale e due maniglie davanti al petto, collegate a leve. Di lato c\'è il pacco pesi con il perno per scegliere il carico; spesso un pedale aiuta a portare avanti le maniglie per partire.',
 st:['Regola il sedile: le maniglie devono stare all\'altezza di metà petto.','Schiena e testa appoggiate, piedi a terra, scapole strette indietro e in basso.','Spingi in avanti espirando fino a braccia quasi tese, senza bloccare i gomiti.','Torna indietro lentamente (2–3 secondi) finché le mani arrivano vicino al petto.'],
 er:['Staccare la schiena o alzare le spalle verso le orecchie.','Gomiti larghi a 90° dal busto: tienili a circa 45–60°.','Far sbattere il pacco pesi tra una ripetizione e l\'altra.'],
 k:[{h:[160,110],n:[166,131],e:[140,162],w:[193,148],...legs},{h:[160,110],n:[166,131],e:[205,141],w:[246,139],...legs}],
 m:()=>seat()+back(150,206,147,96)+L(128,276,128,42,8,S)+L(128,44,214,52,8,S)+C(214,52,7,S),
 d:(P,t)=>L(214,52,P.w[0],P.w[1],7,S)+grip(P.w)+stack(312,t),
 g:P=>[mid(P.n,P.e,10,4)]},
{n:'Incline Chest Press',s:'2×10',up:'Spingi in alto · espira',mus:['Pettorale alto','Deltoide anteriore','Tricipiti'],
 mac:'Come la chest press, ma lo schienale è inclinato all\'indietro e le maniglie salgono in diagonale, verso l\'alto e in avanti.',
 st:['Regola il sedile: maniglie all\'altezza della parte alta del petto.','Schiena appoggiata, petto in fuori, piedi ben piantati.','Spingi verso l\'alto e in avanti espirando, braccia quasi tese.','Riporta giù lentamente fino all\'altezza delle clavicole.'],
 er:['Inarcare la zona lombare staccandola dallo schienale.','Sedile troppo basso: lavorano soprattutto le spalle.'],
 k:[{h:[148,114],n:[157,134],e:[134,166],w:[184,142],...legs},{h:[148,114],n:[157,134],e:[193,114],w:[222,86],...legs}],
 m:()=>seat()+back(152,208,124,100)+L(110,276,110,36,8,S)+C(110,38,7,S),
 d:(P,t)=>L(110,38,P.w[0],P.w[1],7,S)+grip(P.w)+stack(312,t),
 g:P=>[mid(P.n,P.e,12,0)]},
{n:'Vertical Row presa larga',s:'2×12',up:'Tira i gomiti indietro',mus:['Dorsali','Romboidi','Trapezio medio','Deltoide posteriore'],
 mac:'Seduta con un cuscino verticale davanti per appoggiare il petto. Le maniglie sono davanti a te: usa quelle orizzontali, mani larghe e palmi verso il basso (presa larga).',
 st:['Regola il sedile così le maniglie siano all\'altezza del petto alto, e il cuscino in modo da arrivarci a braccia tese.','Petto contro il cuscino, busto dritto, spalle basse.','Tira portando i gomiti indietro e larghi, stringi le scapole per 1 secondo.','Torna avanti lentamente allungando la schiena, senza staccare il petto.'],
 er:['Staccare il petto dal cuscino e dondolare col busto.','Tirare solo con le braccia piegando i polsi.','Spalle che salgono verso le orecchie.'],
 k:[{h:[188,99],n:[190,121],e:[230,128],w:[266,130],p:[185,204],k:[228,200],a:[238,256],f:[254,259]},{h:[188,99],n:[190,121],e:[152,137],w:[200,130],p:[185,204],k:[228,200],a:[238,256],f:[254,259]}],
 m:()=>seat()+R(206,110,12,72,CU,6)+L(218,150,292,150,6,S)+L(292,58,292,276,8,S)+C(292,70,7,S),
 d:(P,t)=>L(292,70,P.w[0],P.w[1],7,S)+grip(P.w)+stack(322,t),
 g:P=>[mid(P.n,P.p,-10,-10)]},
{n:'High Row',s:'2×10',up:'Tira giù e indietro',mus:['Gran dorsale','Grande rotondo','Romboidi','Bicipiti'],
 mac:'Seduta con un cuscino che blocca le cosce. Le maniglie partono in alto davanti a te e si tirano verso il basso e indietro, descrivendo un arco.',
 st:['Regola il cuscino in modo che blocchi bene le cosce.','Afferra le maniglie in alto a braccia tese, busto appena inclinato indietro.','Tira i gomiti giù e indietro verso i fianchi, mani all\'altezza delle spalle.','Risali lentamente fino a sentire l\'allungamento dei dorsali.'],
 er:['Tirare di slancio usando il busto.','Inclinarsi troppo all\'indietro trasformandolo in un rematore.'],
 k:[{h:[180,100],n:[183,122],e:[213,92],w:[234,60],p:[185,204],k:[226,196],a:[230,256],f:[246,259]},{h:[180,100],n:[183,122],e:[160,154],w:[198,124],p:[185,204],k:[226,196],a:[230,256],f:[246,259]}],
 m:()=>seat()+R(204,176,40,11,CU,5)+L(244,182,300,182,6,S)+L(300,30,300,276,8,S)+C(300,40,7,S),
 d:(P,t)=>L(300,40,P.w[0],P.w[1],7,S)+grip(P.w)+stack(322,t),
 g:P=>[mid(P.n,P.p,-8,-4)]},
{n:'Curl al Cavo Basso',s:'2×12',up:'Piega · gomiti fermi',mus:['Bicipiti','Brachiale'],
 mac:'Colonna con cavo e carrucola regolabile: portala nel punto più basso e aggancia una barra corta (dritta o sagomata).',
 st:['Carrucola in basso, barra agganciata; mettiti in piedi a circa mezzo metro dalla colonna.','Presa con i palmi in su, larghezza spalle, gomiti incollati ai fianchi.','Piega le braccia portando la barra verso le spalle, senza muovere i gomiti.','Scendi lentamente fino a braccia quasi tese.'],
 er:['Portare i gomiti in avanti durante la salita.','Dare slancio con la schiena o le gambe.'],
 k:[{h:[196,84],n:[198,104],e:[202,150],w:[212,196],p:[198,178],k:[200,222],a:[200,266],f:[216,269]},{h:[196,84],n:[198,104],e:[202,150],w:[244,148],p:[198,178],k:[200,222],a:[200,266],f:[216,269]},{h:[196,84],n:[198,104],e:[202,150],w:[222,112],p:[198,178],k:[200,222],a:[200,266],f:[216,269]}],
 m:()=>C(298,258,8,S)+L(290,262,312,262,4,S),
 d:(P,t)=>L(298,258,P.w[0],P.w[1],2.5,CAB)+R(P.w[0]-6,P.w[1]-4,12,8,'#111316',3)+stack(312,t),
 g:P=>[mid(P.n,P.e,4,0)]},
{n:'Curl Martello Cavo Corda',s:'2×12',up:'Piega · palmi che si guardano',mus:['Brachioradiale','Brachiale','Bicipiti'],
 mac:'Stessa colonna con carrucola in basso, ma agganci la corda con i due pomelli alle estremità.',
 st:['Carrucola in basso, corda agganciata; impugnala appena sotto i pomelli.','Palmi che si guardano (presa neutra), gomiti ai fianchi.','Piega le braccia aprendo leggermente la corda in alto.','Scendi lentamente fino a braccia quasi tese.'],
 er:['Ruotare i polsi durante il movimento.','Alzare le spalle o portare avanti i gomiti.'],
 k:[{h:[196,84],n:[198,104],e:[202,150],w:[212,196],p:[198,178],k:[200,222],a:[200,266],f:[216,269]},{h:[196,84],n:[198,104],e:[202,150],w:[244,148],p:[198,178],k:[200,222],a:[200,266],f:[216,269]},{h:[196,84],n:[198,104],e:[202,150],w:[222,112],p:[198,178],k:[200,222],a:[200,266],f:[216,269]}],
 m:()=>C(298,258,8,S)+L(290,262,312,262,4,S),
 d:(P,t)=>L(298,258,P.w[0],P.w[1],2.5,CAB)+rope(P.w)+stack(312,t),
 g:P=>[mid(P.e,P.w)]},
{n:'Alzate Laterali Standing',s:'2×15',up:'Solleva fino alle spalle',front:1,view:'Vista da dietro',yt:'standing lateral raise machine esecuzione',mus:['Deltoide laterale'],
 mac:'Macchina in piedi con pedana, cuscino per il petto e due braccia che si aprono di lato. Il peso si carica con i dischi: meglio partire leggeri.',
 st:['In piedi sulla pedana, petto appoggiato al cuscino, ginocchia morbide.','Se la pedana è regolabile, mettila in modo che le spalle siano all\'altezza dei perni delle braccia.','Impugna le maniglie ai fianchi, gomiti leggermente piegati e fermi.','Solleva di lato fino all\'altezza delle spalle, guidando con i gomiti.','Scendi in 2–3 secondi, senza far sbattere i pesi.'],
 er:['Salire oltre le spalle o alzare il trapezio.','Staccare il petto dal cuscino per darsi lo slancio.'],
 k:[mirror({h:[200,80],n:[200,100],sL:[178,108],eL:[175,146],wL:[173,182],pL:[189,180],kL:[187,223],aL:[185,266],p:[200,180]}),mirror({h:[200,80],n:[200,100],sL:[178,108],eL:[142,112],wL:[106,116],pL:[189,180],kL:[187,223],aL:[185,266],p:[200,180]})],
 m:()=>L(200,56,200,276,14,S)+L(150,276,186,110,7,S)+L(250,276,214,110,7,S)+L(170,104,230,104,10,S)+R(180,116,40,40,CU,8)+R(140,268,120,9,CU,3),
 d:P=>[['L',172],['R',228]].map(([q,x])=>{const w=P['w'+q];return L(x,104,w[0],w[1],8,'#b3262e')+C(x,104,7,S)+C(w[0],w[1],12,'#111316')+C(w[0],w[1],5,'#8f949b')}).join(''),
 g:P=>[P.sL,P.sR]},
{n:'Leg Extension',s:'2×12',up:'Estendi · contrai 1s',mus:['Quadricipiti'],
 mac:'Seduta con schienale regolabile e un rullo imbottito davanti alle caviglie. Ai lati del sedile ci sono le maniglie per tenerti fermo.',
 st:['Regola lo schienale: il ginocchio deve essere allineato al perno della macchina.','Rullo appena sopra le caviglie, mani sulle maniglie laterali.','Estendi le gambe fino quasi tese e contrai per 1 secondo.','Scendi lentamente senza far toccare i pesi.'],
 er:['Ginocchio non allineato al perno: carichi male l\'articolazione.','Usare lo slancio o sollevare il sedere dal sedile.'],
 k:[{h:[156,104],n:[160,125],e:[178,162],w:[194,200],p:[172,203],k:[220,201],a:[224,256],f:[238,259]},{h:[156,104],n:[160,125],e:[178,162],w:[194,200],p:[172,203],k:[220,201],a:[272,188],f:[276,174]}],
 m:()=>seat()+back(146,206,143,100),
 d:(P,t)=>{const q=shin(P,1);return L(222,208,q[0],q[1],7,S)+C(q[0],q[1],9,CU)+C(222,208,6,ACC)+stack(312,t)},
 g:P=>[mid(P.p,P.k,0,-6)]},
{n:'Leg Curl',s:'2×12',up:'Fletti · talloni sotto',mus:['Femorali'],
 mac:'Versione seduta (la più comune): gambe tese appoggiate su un rullo, un cuscino blocca le cosce sopra le ginocchia. Esiste anche la versione da sdraiato a pancia in giù: stessa esecuzione.',
 st:['Ginocchio allineato al perno, rullo dietro le caviglie sopra il tallone.','Abbassa il cuscino sulle cosce finché sei ben bloccato.','Fletti le gambe portando i talloni sotto il sedile.','Risali lentamente fino a gambe quasi tese.'],
 er:['Sollevare i fianchi o la schiena dal sedile.','Fare solo metà movimento.'],
 k:[{h:[156,104],n:[160,125],e:[178,162],w:[194,200],p:[172,201],k:[222,198],a:[276,200],f:[280,186]},{h:[156,104],n:[160,125],e:[178,162],w:[194,200],p:[172,201],k:[222,198],a:[230,254],f:[246,256]}],
 m:()=>seat()+back(146,206,143,100)+R(186,177,40,11,CU,5)+L(206,177,206,150,5,S),
 d:(P,t)=>{const q=shin(P,-1);return L(224,208,q[0],q[1],7,S)+C(q[0],q[1],9,CU)+C(224,208,6,ACC)+stack(312,t)},
 g:P=>[mid(P.p,P.k,0,8)]},
{n:'Calf in Piedi',s:'2×15',up:'Sali sulle punte',mus:['Polpacci (gastrocnemio, soleo)'],
 mac:'Macchina in piedi con due cuscini che appoggiano sulle spalle e un gradino per l\'avampiede.',
 st:['Regola i cuscini all\'altezza delle spalle, avampiede sul bordo del gradino.','Ginocchia dritte ma non bloccate, talloni fuori dal gradino.','Sali sulle punte il più in alto possibile e tieni 1 secondo.','Scendi lentamente con i talloni sotto il gradino per allungare.'],
 er:['Piegare le ginocchia per aiutarti.','Rimbalzare in basso senza controllo.'],
 k:[{h:[197,82],n:[199,102],e:[214,124],w:[214,100],p:[201,172],k:[203,215],a:[205,262],f:[228,256]},{h:[199,60],n:[201,80],e:[216,102],w:[216,78],p:[203,150],k:[205,193],a:[208,240],f:[228,256]}],
 m:()=>R(214,256,40,20,S)+L(128,30,128,276,10,S),
 d:(P,t)=>L(128,P.n[1]-6,P.n[0]-18,P.n[1]-6,7,S)+R(P.n[0]-20,P.n[1]-15,40,11,CU,5)+stack(312,t),
 g:P=>[mid(P.k,P.a,-5,0)]},
{n:'Crunch al Cavo Alto',s:'2×15',up:'Arrotola · espira forte',mus:['Retto dell\'addome','Obliqui'],
 mac:'Colonna con carrucola portata nel punto più alto e corda agganciata. Ti metti in ginocchio davanti, su un tappetino.',
 st:['Carrucola in alto, corda agganciata; inginocchiati a circa mezzo metro.','Tieni la corda con le mani ai lati della testa.','Anche ferme: arrotola la schiena portando i gomiti verso le cosce, espirando forte.','Torna su lentamente senza far scaricare il peso.'],
 er:['Tirare con le braccia invece che con gli addominali.','Muovere le anche: deve essere un\'arrotolata, non un inchino.'],
 k:[{h:[208,108],n:[204,128],e:[226,132],w:[218,106],p:[198,200],k:[200,262],a:[146,266],f:[134,262]},{h:[266,162],n:[252,176],e:[238,208],w:[266,182],p:[192,203],k:[200,262],a:[146,266],f:[134,262]}],
 m:()=>R(116,268,120,8,'#2f4f6f',3)+C(298,36,8,S)+L(290,32,312,32,4,S),
 d:(P,t)=>L(298,36,P.w[0],P.w[1],2.5,CAB)+rope(P.w)+stack(312,t),
 g:P=>[mid(P.n,P.p,8,0)]}
];

const pol=(o,l,deg)=>[o[0]+l*Math.cos(deg*Math.PI/180),o[1]-l*Math.sin(deg*Math.PI/180)];
const mix=(a,b,t)=>a+(b-a)*t, mixp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
/* articolazione intermedia tra a e b, con segmenti di lunghezza l1 e l2 */
const ik=(a,b,l1,l2,side)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),l1+l2-.01),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q))*side;return[a[0]+dx/d*q-dy/d*h,a[1]+dy/d*q+dx/d*h]};
const DIM='#a9a59c';
const topArms=(up,fo)=>{const sR=[230,190],eR=pol(sR,45,up),wR=pol(eR,42,fo),m=q=>[400-q[0],q[1]];return{h:[200,190],sR,eR,wR,sL:m(sR),eL:m(eR),wL:m(wR)}};
const TOP=[['sL','sR',28],['sL','eL','wL',13],['sR','eR','wR',13]];
const topLegs=()=>L(187,186,183,136,18,DIM)+L(213,186,217,136,18,DIM);
const topStack=y=>R(168,y,64,30,S,4)+R(174,y+5,52,20,'#8f949b',2);
const topLev=P=>L(160,202,P.wL[0],P.wL[1],8,S)+L(240,202,P.wR[0],P.wR[1],8,S)+C(160,202,6,S)+C(240,202,6,S)+C(P.wL[0],P.wL[1],10,'#111316')+C(P.wR[0],P.wR[1],10,'#111316');
const stand={p:[198,178],k:[200,222],a:[200,266],f:[216,269]};
const hi=x=>L(x,26,335,26,7,S)+L(335,26,335,92,7,S)+C(x,34,8,S);
const U=[-.57,-.82],al=(o,d,q=0)=>[o[0]+U[0]*d-.82*q,o[1]+U[1]*d+.57*q];

const EX2=[
{n:'Lat Machine',s:'3×10',view:'Vista da dietro',up:'Tira giù · espira',mus:['Gran dorsale','Grande rotondo','Bicipiti'],
 mac:'Sedile con due rulli che bloccano le cosce e, sopra la testa, una barra lunga appesa a un cavo. Il pacco pesi è nella colonna.',
 st:['Regola i rulli: devono bloccare le cosce con i piedi ben a terra.','Prendi la barra un po\' più larga delle spalle, palmi in avanti, e siediti tenendola.','Petto in fuori: porta i gomiti verso i fianchi finché la barra arriva alla parte alta del petto.','Risali in 2–3 secondi fino a braccia quasi tese, senza farti sollevare dal sedile.'],
 er:['Tirare la barra dietro la nuca.','Buttarsi indietro con il busto per prendere slancio.','Tirare con le mani: pensa a muovere i gomiti.'],
 front:1,k:[[250,82,48],[266,120,83],[250,157,118]].map(q=>mirror({h:[200,90],n:[200,112],p:[200,196],sL:[178,118],eL:[400-q[0],q[1]],wL:[136,q[2]],pL:[188,200],kL:[172,214],aL:[170,264]})),
 m:()=>hi(200)+R(146,184,108,11,CU,5)+R(194,216,12,58,S)+R(150,270,100,6,S),
 d:(P,t)=>{const y=P.wL[1];return L(200,34,200,y,2.5,CAB)+L(136,y,264,y,5,'#8f949b')+L(136,y,112,y+12,5,'#8f949b')+L(264,y,288,y+12,5,'#8f949b')+stack(312,t)},
 post:()=>R(166,202,68,14,CU,6),
 g:P=>[[186,152],[214,152]]},
{n:'Rear Delt',s:'2×12',view:'Vista dall\'alto',up:'Apri le braccia · espira',mus:['Deltoide posteriore','Romboidi','Trapezio medio'],
 mac:'Spesso è la stessa pectoral machine usata al contrario: ti siedi con il petto contro il cuscino e le maniglie partono unite davanti a te.',
 st:['Regola il sedile: maniglie e mani all\'altezza delle spalle. Porta i bracci nella posizione di partenza davanti.','Petto contro il cuscino, spalle basse, gomiti appena piegati.','Apri le braccia verso l\'esterno finché sono in linea con le spalle.','Torna avanti lentamente, senza far toccare i pesi.'],
 er:['Troppo peso: finisci per tirare con la schiena e i trapezi.','Piegare i gomiti trasformandolo in un rematore.','Staccare il petto dal cuscino.'],
 bones:TOP,top:1,k:t=>topArms(mix(86,2,t),mix(98,14,t)),
 m:()=>topStack(26)+R(194,56,12,104,S)+R(166,170,68,52,CU,10)+topLegs()+R(174,156,52,13,'#59616b',6),
 d:P=>topLev(P),g:P=>[[P.sL[0],196],[P.sR[0],196]]},
{n:'Hack Squat',s:'2×10',ecc:1,up:'Spingi · espira',down:'Scendi lento · inspira',mus:['Quadricipiti','Glutei'],
 mac:'Un carrello inclinato con schienale e cuscini per le spalle, che scorre su due binari. Sotto c\'è la pedana per i piedi; di solito si carica con i dischi ai lati e ha leve di sicurezza vicino alle mani.',
 st:['Schiena e bacino appoggiati, spalle sotto i cuscini, piedi larghi come le spalle a metà pedana.','Spingi per sollevare il carrello e apri le leve di sicurezza.','Scendi controllando finché le cosce sono circa parallele alla pedana, ginocchia in linea con le punte.','Risali spingendo con tutto il piede, senza bloccare le ginocchia. A fine serie richiudi le sicurezze.'],
 er:['Staccare il bacino dallo schienale in basso.','Far cadere le ginocchia verso l\'interno.','Sollevare i talloni: se succede, sposta i piedi più in alto.'],
 k:t=>{const p=al([206,152],-46*t),n=al(p,82),a=[258,232];return{p,n,h:al(p,105),a,f:[273,221],k:ik(p,a,49,50,-1),e:al(n,-24,-30),w:al(n,6,-30)}},
 m:()=>L(91,40,253,272,9,S)+L(91,40,91,276,8,S)+L(80,276,300,276,6,S)+L(243,262,293,227,9,'#8f949b')+L(290,231,290,274,7,S),
 d:P=>{const q=(d,o)=>al(P.p,d,o),b=q(-10,17),c=q(112,17),m=q(40,30),s=q(97,-8);return L(b[0],b[1],c[0],c[1],13,CU)+C(m[0],m[1],23,'#111316')+C(m[0],m[1],18,'#30353b')+C(m[0],m[1],5,'#8f949b')+L(q(96,16)[0],q(96,16)[1],s[0],s[1],12,'#59616b')},
 g:P=>[mid(P.p,P.k,0,0)]},
{n:'Standing Chest',s:'2×12',up:'Spingi · espira',mus:['Pettorali','Deltoide anteriore','Tricipiti'],yt:'standing chest press machine esecuzione',
 mac:'Chest press da fare in piedi: due maniglie all\'altezza del petto collegate a leve, con un appoggio per la schiena su alcuni modelli. Lavorano di più anche gli addominali, che devono tenerti fermo.',
 st:['Regola le maniglie, se possibile, all\'altezza di metà petto.','In piedi, un piede leggermente avanti, addome e glutei contratti, scapole indietro.','Spingi in avanti fino a braccia quasi tese, senza bloccare i gomiti.','Torna indietro in 2–3 secondi fino a sentire il petto allungarsi.'],
 er:['Inarcare la schiena quando spingi.','Spingere con il peso del corpo invece che con il petto.','Alzare le spalle verso le orecchie.'],
 k:t=>{const n=[172,106],w=mixp([200,126],[252,116],t);return{h:[170,85],n,p:[172,178],k:[178,222],a:[172,266],f:[188,269],w,e:ik(n,w,42,43,1)}},
 m:()=>L(132,34,132,276,9,S)+L(132,36,226,46,8,S)+C(226,46,7,S)+R(146,92,13,92,CU,6)+L(132,130,148,130,6,S)+L(108,276,250,276,5,S)+L(172,180,200,222,13,DIM)+L(200,222,206,264,13,DIM)+L(206,266,222,269,10,'#1d2024'),
 d:(P,t)=>L(226,46,P.w[0],P.w[1],7,S)+grip(P.w)+stack(312,t),
 g:P=>[[184,116]]},
{n:'Pectoral Machine',s:'2×12',view:'Vista dall\'alto',up:'Chiudi · espira',mus:['Pettorali','Deltoide anteriore'],
 mac:'Seduta con schienale e due bracci che si aprono ai lati, con maniglie o cuscini per gli avambracci. Il movimento è un abbraccio.',
 st:['Regola il sedile: maniglie e gomiti all\'altezza del petto, poco sotto le spalle.','Schiena appoggiata, petto in fuori, gomiti appena piegati.','Chiudi le braccia davanti a te come in un abbraccio e stringi 1 secondo.','Riapri lentamente finché senti il petto allungarsi, senza dolore alla spalla.'],
 er:['Aprire troppo, con i gomiti ben dietro le spalle.','Portare le spalle in avanti per chiudere.','Piegare e stendere i gomiti durante il movimento.'],
 bones:TOP,top:1,k:t=>topArms(mix(2,86,t),mix(24,126,t)),
 m:()=>topStack(250)+R(194,220,12,32,S)+R(166,150,68,60,CU,10)+topLegs()+R(164,208,72,14,'#59616b',6),
 d:P=>topLev(P),g:P=>[[186,176],[214,176]]},
{n:'Push Down',s:'2×15',up:'Spingi giù · espira',mus:['Tricipiti'],
 mac:'Colonna con cavo e carrucola nel punto più alto. Si aggancia una barra corta (dritta o a V) oppure la corda.',
 st:['Carrucola in alto, barra agganciata; mettiti in piedi vicino alla colonna.','Palmi verso il basso, gomiti fermi ai fianchi, busto appena inclinato in avanti.','Spingi la barra verso le cosce fino a stendere le braccia e contrai 1 secondo.','Risali lentamente finché gli avambracci superano di poco l\'orizzontale.'],
 er:['Allargare i gomiti o farli andare avanti e indietro.','Spingere con le spalle piegandosi sulla barra.'],
 k:t=>({h:[206,84],n:[204,105],e:[204,149],w:pol([204,149],45,mix(38,-78,t)),...stand}),
 m:()=>hi(254),
 d:(P,t)=>L(254,34,P.w[0],P.w[1],2.5,CAB)+stack(312,t),
 post:P=>R(P.w[0]-7,P.w[1]-5,14,10,'#111316',4),
 g:P=>[mid(P.n,P.e,-4,0)]},
{n:'Estens. Tricipiti 45°',s:'2×15',up:'Estendi · espira',mus:['Tricipiti (capo lungo)'],yt:'estensioni tricipiti manubri panca inclinata 45 gradi esecuzione',
 mac:'Panca con schienale inclinato a 45° e due manubri (oppure un bilanciere sagomato). Alcuni istruttori con questo nome intendono la versione al cavo, con il busto inclinato in avanti: chiedi conferma al tuo.',
 st:['Schienale a 45°, schiena e testa appoggiate, piedi a terra.','Braccia verso l\'alto, leggermente inclinate indietro, palmi che si guardano.','Piega solo i gomiti e porta i manubri lentamente ai lati della testa, un po\' dietro.','Stendi le braccia senza spostare i gomiti.'],
 er:['Muovere le spalle: devono piegarsi solo i gomiti.','Allargare troppo i gomiti.','Scendere veloce con i manubri vicino alla testa.'],
 k:t=>{const n=[136,146],e=pol(n,43,104);return{p:[192,204],n,h:[120,130],e,w:pol(e,43,mix(216,104,t)),k:[238,198],a:[242,256],f:[258,259]}},
 m:()=>L(181,215,108,142,14,CU)+L(186,216,224,214,14,CU)+L(150,190,150,274,8,S)+L(212,220,212,274,8,S)+L(126,276,236,276,6,S),
 d:()=>'',post:P=>C(P.w[0],P.w[1],11,'#111316')+C(P.w[0],P.w[1],7,'#8f949b'),
 g:P=>[mid(P.n,P.e,-3,0)]},
{n:'Reverse Curl Cavo',s:'2×15',up:'Piega · palmi in giù',mus:['Brachioradiale','Brachiale','Estensori del polso'],yt:'reverse curl cavo basso esecuzione',
 mac:'Colonna con carrucola nel punto più basso e barra corta, come nel curl al cavo, ma la impugni con i palmi verso il basso.',
 st:['Carrucola in basso, barra agganciata, in piedi a circa mezzo metro.','Impugna la barra con i palmi verso il basso, mani larghe come le spalle, gomiti ai fianchi.','Piega le braccia tenendo i polsi dritti, in linea con l\'avambraccio.','Scendi lentamente fino a braccia quasi tese.'],
 er:['Lasciar cadere i polsi verso il basso.','Usare lo stesso peso del curl normale: qui ne serve meno.','Spostare i gomiti in avanti.'],
 k:t=>({h:[196,84],n:[198,104],e:[202,149],w:pol([202,149],45,mix(-76,56,t)),...stand}),
 m:()=>C(298,258,8,S)+L(290,262,312,262,4,S),
 d:(P,t)=>L(298,258,P.w[0],P.w[1],2.5,CAB)+stack(312,t),
 post:P=>R(P.w[0]-7,P.w[1]-5,14,10,'#111316',4),
 g:P=>[mid(P.e,P.w)]},
{n:'Adduttori',s:'2×15',view:'Vista dall\'alto',up:'Chiudi · espira',mus:['Adduttori (interno coscia)'],yt:'adductor machine esecuzione corretta',
 mac:'Seduta con due cuscini che appoggiano all\'interno delle ginocchia. Una leva regola quanto partono aperte le gambe. Attenzione a non confonderla con l\'abductor, che ha i cuscini all\'esterno.',
 st:['Siediti a gambe chiuse, poi regola l\'apertura: deve tirare un po\', senza dolore.','Schiena appoggiata, mani sulle maniglie, cuscini all\'interno delle ginocchia.','Chiudi le gambe in modo controllato e stringi 1 secondo.','Riapri lentamente in 2–3 secondi, senza far sbattere i pesi.'],
 er:['Partire con un\'apertura eccessiva.','Chiudere di scatto e lasciarsi riaprire di colpo.'],
 bones:[['sL','sR',28],['sL','eL','wL',12],['sR','eR','wR',12]],top:1,
 k:t=>{const g=mix(46,83,t),pR=[214,194],kR=pol(pR,68,g),fR=pol(kR,24,g),m=q=>[400-q[0],q[1]];return{h:[200,212],sL:[171,212],sR:[229,212],eR:[248,196],wR:[246,172],eL:[152,196],wL:[154,172],pR,kR,fR,pL:m(pR),kL:m(kR),fL:m(fR)}},
 m:()=>topStack(256)+R(194,236,12,24,S)+R(164,160,72,66,CU,10)+R(162,228,76,14,'#59616b',6)+L(154,206,154,170,6,S)+L(246,206,246,170,6,S),
 d:P=>['L','R'].map(q=>{const p=P['p'+q],k=P['k'+q],f=P['f'+q],i=q==='L'?1:-1,dx=(k[0]-p[0])/68,dy=(k[1]-p[1])/68,px=-dy*i*1,py=dx*i,c=[k[0]-dx*6+px*15,k[1]-dy*6+py*15];
  return L(200+(q==='L'?-5:5),168,c[0],c[1],6,S)+L(p[0],p[1],k[0],k[1],20,BODY)+L(k[0],k[1],f[0],f[1],12,'#1d2024')+L(c[0]-dx*11,c[1]-dy*11,c[0]+dx*11,c[1]+dy*11,11,'#59616b')}).join(''),
 g:P=>[mid(P.pL,P.kL,3,0),mid(P.pR,P.kR,-3,0)]},
{...EX1[10]},
{n:'Reverse Crunch su Panca',s:'2×15',free:1,up:'Arrotola il bacino · espira',mus:['Retto dell\'addome (parte bassa)','Obliqui'],yt:'reverse crunch su panca esecuzione',
 mac:'Solo una panca piana, a corpo libero. Ti sdrai a pancia in su e ti tieni al bordo della panca dietro la testa.',
 st:['Sdraiati sulla panca e afferra il bordo dietro la testa.','Solleva le gambe con ginocchia e anche piegate a circa 90°.','Porta le ginocchia verso il petto staccando il bacino dalla panca, espirando.','Scendi lentamente, una vertebra alla volta, senza inarcare la zona lombare.'],
 er:['Dare slancio con le gambe.','Muovere solo le gambe senza sollevare il bacino.','Far scendere troppo le gambe perdendo il contatto della schiena.'],
 k:t=>{const p=mixp([212,186],[203,172],t),k=pol(p,49,mix(84,137,t));return{h:[116,184],n:[138,186],p,k,a:pol(k,46,mix(-6,24,t)),f:pol(pol(k,46,mix(-6,24,t)),16,mix(70,100,t)),e:[108,158],w:[88,192]}},
 m:()=>R(84,198,158,14,CU,6)+L(104,214,104,274,8,S)+L(222,214,222,274,8,S)+L(88,276,120,276,6,S)+L(206,276,238,276,6,S),
 d:()=>'',g:P=>[mid(P.n,P.p,16,-2)]}
];

const Q=[.707,-.707];
const EX3=[
{n:'Leg Press 45',s:'3×10',ecc:1,up:'Spingi · espira',down:'Scendi lento · inspira',mus:['Quadricipiti','Glutei','Femorali'],
 mac:'Sei seduto in basso, quasi sdraiato, e spingi con i piedi una pedana che scorre su binari inclinati a 45°. Si carica con i dischi ai lati; vicino alle mani ci sono le maniglie di sicurezza.',
 st:['Schiena e bacino ben appoggiati, piedi larghi come le spalle a metà pedana.','Spingi per sollevare la pedana, poi apri le sicurezze e tieni le maniglie.','Scendi lentamente finché le ginocchia sono a circa 90°, in linea con le punte.','Spingi con tutto il piede senza bloccare le ginocchia. A fine serie richiudi le sicurezze.'],
 er:['Scendere tanto da staccare il bacino dal sedile.','Bloccare le ginocchia di colpo in alto.','Far cadere le ginocchia verso l\'interno.'],
 k:t=>{const p=[140,222],d=mix(95,54,t),a=[p[0]+Q[0]*d,p[1]+Q[1]*d];return{p,n:[86,164],h:[70,146],e:[106,204],w:[140,238],a,f:[a[0]-13,a[1]-11],k:ik(p,a,48,50,-1)}},
 m:()=>L(154,254,322,86,9,S)+L(322,86,322,276,8,S)+L(70,276,330,276,6,S)+L(76,178,126,232,14,CU)+L(126,238,162,240,14,CU)+L(100,214,100,274,8,S)+L(142,244,142,274,8,S),
 d:P=>{const o=(q,z)=>[P.a[0]+.707*(q+z),P.a[1]+.707*(z-q)],a=o(13,-32),b=o(13,30),c=o(36,6);return L(o(13,6)[0],o(13,6)[1],c[0],c[1],10,S)+L(a[0],a[1],b[0],b[1],9,'#8f949b')+C(c[0],c[1],22,'#111316')+C(c[0],c[1],17,'#30353b')+C(c[0],c[1],5,'#8f949b')},
 g:P=>[mid(P.p,P.k)]},
{...EX1[7],s:'3×12'},
{n:'Manubri Panca 15°',s:'3×10',up:'Spingi · espira',mus:['Pettorali (parte alta)','Deltoide anteriore','Tricipiti'],yt:'distensioni manubri panca inclinata 15 gradi esecuzione',
 mac:'Panca regolabile con lo schienale alzato di una sola tacca (circa 15°) e due manubri. È quasi piana: l\'inclinazione leggera sposta un po\' di lavoro sulla parte alta del petto.',
 st:['Schienale a circa 15°. Siediti con i manubri sulle cosce e sdraiati portandoli al petto.','Scapole strette contro la panca, piedi a terra, polsi dritti sopra i gomiti.','Spingi i manubri verso l\'alto avvicinandoli, senza farli sbattere.','Scendi in 2–3 secondi finché i manubri sono ai lati del petto.'],
 er:['Gomiti larghi a 90° dal busto: tienili a circa 45–60°.','Alzare il bacino dalla panca.','Lasciar cadere i manubri a fine serie: riportali prima sulle cosce.'],
 k:t=>({p:[206,200],n:[130,179],h:[107,172],e:mixp([160,190],[139,138],t),w:mixp([160,146],[137,95],t),k:[252,203],a:[256,257],f:[272,259]}),
 m:()=>L(204,217,96,188,14,CU)+L(210,218,238,216,14,CU)+L(128,204,128,274,8,S)+L(222,222,222,274,8,S)+L(106,276,244,276,6,S),
 d:()=>'',post:P=>R(P.w[0]-19,P.w[1]-4,38,8,'#8f949b')+R(P.w[0]-22,P.w[1]-10,11,20,'#111316')+R(P.w[0]+11,P.w[1]-10,11,20,'#111316'),
 g:P=>[[150,176]]},
{...EX2[4]},
{n:'Shoulder Press Neutra',s:'2×12',up:'Spingi in alto · espira',mus:['Deltoidi','Tricipiti'],yt:'shoulder press machine presa neutra esecuzione',
 mac:'Seduta con schienale quasi verticale e maniglie ai lati delle spalle. Spesso le impugnature sono due: usa quelle con i palmi che si guardano (presa neutra).',
 st:['Regola il sedile: maniglie all\'altezza delle spalle o poco sopra.','Schiena appoggiata, addome contratto, palmi che si guardano, gomiti leggermente avanti.','Spingi verso l\'alto fino a braccia quasi tese, senza bloccare i gomiti.','Scendi lentamente finché le mani tornano all\'altezza delle spalle.'],
 er:['Inarcare la schiena staccandola dallo schienale.','Alzare le spalle verso le orecchie.','Sedile troppo alto: il movimento diventa troppo corto.'],
 k:t=>{const n=[170,125],w=mixp([198,113],[186,43],t);return{h:[169,102],n,w,e:ik(n,w,42,43,1),...legs}},
 m:()=>seat()+back(152,206,150,92)+L(122,276,122,84,8,S)+C(122,86,7,S),
 d:(P,t)=>L(122,86,P.w[0],P.w[1],7,S)+stack(312,t),
 post:P=>R(P.w[0]-12,P.w[1]-5,24,10,'#111316',4),
 g:P=>[[P.n[0]+2,P.n[1]+2]]},
{n:'Trazioni',s:'2×8',view:'Vista da dietro',up:'Tirati su · espira',down:'Scendi lento · inspira',mus:['Gran dorsale','Bicipiti','Romboidi'],yt:'trazioni alla sbarra esecuzione corretta principianti',
 mac:'Una sbarra fissa in alto. Se non arrivi a 8 ripetizioni usa la macchina per trazioni assistite (una pedana ti spinge verso l\'alto) o un elastico: lì più peso significa più aiuto.',
 st:['Afferra la sbarra un po\' più larga delle spalle, palmi in avanti.','Parti appeso con le spalle attive: abbassale prima di tirare.','Porta i gomiti verso i fianchi finché il mento supera la sbarra.','Scendi in 2–3 secondi fino a braccia quasi tese.'],
 er:['Dondolare o scalciare per salire.','Fare mezze ripetizioni.','Lasciarsi cadere in basso con le spalle rilassate.'],
 front:1,k:t=>{const y=-60*t,sR=[222,124+y],wR=[256,46],e=ik(sR,wR,43,43,1);return mirror({h:[200,96+y],n:[200,118+y],p:[200,198+y],sL:[178,124+y],eL:[400-e[0],e[1]],wL:[144,46],pL:[189,200+y],kL:[188,240+y],aL:[189,258+y]})},
 m:()=>L(100,44,100,276,9,S)+L(300,44,300,276,9,S)+L(80,276,120,276,6,S)+L(280,276,320,276,6,S)+L(100,44,300,44,8,'#8f949b'),
 d:()=>'',g:P=>[[186,P.n[1]+38],[214,P.n[1]+38]]},
{n:'Pullover',s:'2×10',up:'Porta giù · espira',mus:['Gran dorsale','Grande rotondo','Pettorali'],yt:'pullover machine dorsali esecuzione',
 mac:'Seduta con schienale e una barra (o cuscini per i gomiti) che parte sopra la testa e scende davanti a te con un grande arco. Se la tua palestra non ha la macchina si fa al cavo alto in piedi o con un manubrio sulla panca: chiedi all\'istruttore quale intende.',
 st:['Regola il sedile: le spalle devono essere all\'altezza del perno della macchina.','Schiena appoggiata, cintura allacciata se c\'è, gomiti appena piegati.','Porta la barra giù davanti a te con un arco fino alle cosce, usando i dorsali.','Risali lentamente finché senti i dorsali allungarsi, senza dolore alle spalle.'],
 er:['Piegare e stendere i gomiti: lavorano le braccia, non la schiena.','Inarcare la zona lombare quando le braccia sono in alto.'],
 k:t=>{const n=[170,125],g=mix(98,-52,t),e=pol(n,43,g);return{h:[166,102],n,e,w:pol(e,42,g+16),...legs}},
 m:()=>seat()+back(152,206,148,92)+L(120,276,120,120,8,S)+L(120,125,170,125,8,S),
 d:(P,t)=>L(170,125,P.w[0],P.w[1],8,S)+stack(312,t),
 post:P=>C(P.n[0],P.n[1],5,'#5d636b')+C(P.w[0],P.w[1],8,'#111316'),
 g:P=>[mid(P.n,P.p,-6,-6)]},
{n:'Curl Manubri Alternato',s:'2×12',up:'Piega · un braccio alla volta',mus:['Bicipiti','Brachiale'],yt:'curl manubri alternato esecuzione',
 mac:'Due manubri, in piedi oppure seduto su una panca. Lavora un braccio alla volta: le 12 ripetizioni si intendono di solito per ciascun braccio.',
 st:['In piedi, manubri ai fianchi, palmi verso le cosce, gomiti vicino al busto.','Piega un braccio ruotando il palmo verso l\'alto durante la salita.','Contrai 1 secondo in alto tenendo fermo il gomito.','Scendi lentamente, poi parti con l\'altro braccio.'],
 er:['Dondolare con la schiena.','Portare il gomito in avanti.','Far partire un braccio prima che l\'altro sia sceso.'],
 k:(t,rep=0)=>{const o=rep%2,e=[201,149],e2=[210,149],A=v=>mix(-80,58,v);return{h:[196,84],n:[198,104],e,w:pol(e,44,A(o?0:t)),e2,w2:pol(e2,44,A(o?t:0)),o,...stand}},
 m:()=>'',
 d:P=>L(204,106,P.e2[0],P.e2[1],12,DIM)+L(P.e2[0],P.e2[1],P.w2[0],P.w2[1],12,DIM)+C(P.w2[0],P.w2[1],10,'#111316')+C(P.w2[0],P.w2[1],6,'#5d636b'),
 post:P=>C(P.w[0],P.w[1],11,'#111316')+C(P.w[0],P.w[1],7,'#8f949b'),
 g:P=>[P.o?mid(P.n,P.e2,8,4):mid(P.n,P.e,2,2)]},
{...EX1[9]},
{...EX1[6]},
{...EX1[10],s:'3×15'}
];
const FRONT=[['n','p',22],['sL','sR',14],['sL','eL','wL',12],['sR','eR','wR',12],['pL','pR',16],['pL','kL','aL',13],['pR','kR','aR',13]];

/* Ordine della prima versione della scheda: serve anche a leggere i vecchi backup, che salvavano i kg per posizione. */
const slug = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const RECUPERO = {
  'chest-press': 120, 'incline-chest-press': 120, 'vertical-row-presa-larga': 120, 'high-row': 120, 'lat-machine': 120,
  'hack-squat': 150, 'standing-chest': 120, 'leg-press-45': 150, 'manubri-panca-15': 120, 'shoulder-press-neutra': 120,
  'trazioni': 150, 'pullover': 120, 'calf-in-piedi': 60, 'crunch-al-cavo-alto': 60, 'reverse-crunch-su-panca': 60
};
const LIB = {};
const GIORNI = [EX1, EX2, EX3].map(lista => lista.map(x => {
  const id = slug(x.n), [serie, reps] = x.s.split('×').map(Number);
  LIB[id] = LIB[id] || { ...x, id };
  return { id, serie, reps, rec: RECUPERO[id] || 90 };
}));
LIB['trazioni'].assistito = true;            /* più kg = più aiuto: il progresso si legge al contrario */
LIB['curl-manubri-alternato'].perBraccio = true;

return { LIB, GIORNI, slug, FRONT, SIDE, BODY, ACC, L, C };
})();
