// The songs. All lyrics are in the public domain (the youngest author died in 1880). The hymns follow
// Den Danske Salmebog's spelling.
//
// `code` goes into shared links (?p=…), so never change or reuse one.

export type Mood = 'stille' | 'fart';

export type Song = {
  id: string;
  code: string;
  title: string;
  credits: string;
  mood: Mood;
  /** What to do around the tree while singing it. */
  move: string;
  /** One string per verse, one line per line. */
  verses: string[];
};

const DAYS: [day: string, doing: string][] = [
  ['mandag', 'når vi vasker vort tøj'],
  ['tirsdag', 'når vi skyller vort tøj'],
  ['onsdag', 'når vi tørrer vort tøj'],
  ['torsdag', 'når vi ruller vort tøj'],
  ['fredag', 'når vi stryger vort tøj'],
  ['lørdag', 'når vi skurer vort gulv'],
  ['søndag', 'når til kirke vi går'],
];

// "når vi vasker vort tøj" is repeated as "vasker vort tøj".
const short = (doing: string) => doing.replace(/^når (vi )?/, '');

const juniper = DAYS.map(([day, doing]) => `Så går vi rundt om en enebærbusk,
enebærbusk, enebærbusk,
så går vi rundt om en enebærbusk
tidlig ${day} morgen.
Så gør vi såd'n, ${doing},
${short(doing)}, ${short(doing)},
så gør vi såd'n, ${doing}
tidlig ${day} morgen.`);

const bethlehem = ([
  ['Et barn er født i Betlehem,', 'Betlehem,', 'thi glæde sig Jerusalem!'],
  ['En fattig jomfru sad i løn,', 'sad i løn', 'og fødte Himlens kongesøn.'],
  ['Han lagdes i et krybberum,', 'krybberum,', 'Guds engle sang med fryd derom.'],
  ['Og Østens vise ofred der', 'ofred der', 'guld, røgelse og myrra skær.'],
  ['Forvunden er nu al vor nød,', 'al vor nød,', 'os er i dag en frelser fød.'],
  ['Guds kære børn vi blev på ny,', 'blev på ny,', 'skal holde jul i Himmel-by.'],
  ['På stjernetæpper lyseblå,', 'lyseblå,', 'skal glade vi til kirke gå.'],
  ['Guds engle der os lære brat,', 'lære brat', 'at synge, som de sang i nat.'],
  ['Da vorde engle vi som de,', 'vi som de,', 'Guds milde ansigt skal vi se.'],
  ['Ham være pris til evig tid,', 'evig tid,', 'for frelser bold og broder blid!'],
] as const).map(([a, echo, b]) => `${a}\n${echo}\n${b}\nHalleluja, halleluja!`);

// Mads Hansen's verses: the same three lines first, every half sung twice.
const twice = (...lines: string[]) => [...lines, ...lines].join('\n');
const again = twice('Nu har vi jul igen,', 'og nu har vi jul igen,', 'og julen varer ved til påske.');
const julIgen = [
  ['Nu har vi slædevej,', 'og nu kommer du til mig,', 'og du skal blive her så længe.'],
  ['Nu har vi risengrød', 'og klejner og hvedebrød,', 'og vi har nok til mange tider.'],
  ['Vi har vor juleleg', 'og fuglen sit havreneg,', 'og glæden, hun skal vare længe.'],
  ['Nu har vi klokkelyd,', 'og nu har vi julefryd,', 'og det skal ingen ende have.'],
  ['Nu har vi kirkegang,', 'og nu har vi julesang,', 'og julen varer ved til påske.'],
].map((lines) => `${again}\n${twice(...lines)}`);

// Faber's song ends every verse on its last word, sung six times over.
const alarm = ([
  [`Sikken voldsom trængsel og alarm,
det er koldt, og man må gå sig varm.
Lygten tændes klokken fire alt,
det skal være aften med gevalt.
Midt på gaden sælges træer og frugt,
se butikken, hvor den stråler smukt!
Varer kan man få i tusindvis,`, 'tænk Dem bare, under indkøbspris', 'pris'],
  [`Pyntet smukt af en usynlig hånd
står nu træet der med lys og bånd.
Døren åbnes, og man strømmer ind,
kredsen sluttes med begejstret sind.
Børnene, de hoppe rask af sted,
bedstefader, han er også med;
lad os tage del i deres sang,`, 'brødre, vi var også børn engang', 'gang'],
  [`Juleaften, o, hvor er du sød,
så skal alle folk ha' risengrød,
æbleskiven bliver flittigt vendt,
gåsestegen er til bageren sendt.
Bonden sidder tidligt ved sit fad,
sikken Guds velsignelse af mad;
lænkehunden selv får dobbelt sul,`, 'den skal også vide, det er jul', 'jul'],
  [`Når man ikke er en doven krop,
står man julemorgen tidlig op.
Klokken kimer, gaden er så glat,
kirken lyser i den stille nat.
Indenfor er sang og festlig fred,
og man føler sig så vel derved,
allerhelst når præk'nen ikke dur,`, 'thi så får man sig en lille lur', 'lur'],
  [`Du, som skænkte os den skønne fest,
hvad der båder os, det ved du bedst.
Dog har jeg det håb, at før jeg dør,
du ej nægter mig en vis favør:
Drej kun universet helt omkring,
vend kun op og ned på alle ting,
jorden med, thi den er falsk og hul,`, 'rør blot ikke ved min gamle jul', 'jul'],
] as const).map(([start, last, word]) => {
  const echo = `${Array(6).fill(word).join(', ')},\n${last}`;
  return `${start}\n${last},\n${echo},\n${echo}!`;
});

export const SONGS: Song[] = [
  {
    id: 'et-barn-er-foedt-i-betlehem', code: 'a', title: 'Et barn er født i Betlehem',
    credits: 'N.F.S. Grundtvig, 1820', mood: 'stille', move: 'Hånd i hånd, stille rundt om træet',
    verses: bethlehem,
  },
  {
    id: 'dejlig-er-den-himmel-blaa', code: 'b', title: 'Dejlig er den himmel blå',
    credits: 'N.F.S. Grundtvig, 1810', mood: 'stille', move: 'Stille rundt – syng de sidste linjer to gange',
    verses: [
      `Dejlig er den himmel blå,
lyst det er at se derpå,
hvor de gyldne stjerner blinke,
hvor de smile, hvor de vinke
os fra jorden op til sig.`,
      `Det var midt i julenat,
hver en stjerne glimted mat,
men med ét der blev at skue
én så klar på himlens bue
som en lille stjernesol.`,
      `Når den stjerne lys og blid
sig lod se ved midnatstid,
var det sagn fra gamle dage,
at en konge uden mage
skulle fødes på vor jord.`,
      `Vise mænd fra Østerland
drog i verden ud på stand
for den konge at oplede,
for den konge at tilbede,
som var født i samme stund.`,
      `De ham fandt i Davids hjem,
de ham fandt i Betlehem
uden spir og kongetrone,
der kun sad en fattig kone,
vugged barnet i sit skød.`,
      `Stjernen ledte vise mænd
til vor Herre Kristus hen;
vi har og en ledestjerne,
og når vi den følger gerne,
kommer vi til Jesus Krist.`,
      `Denne stjerne lys og mild,
som kan aldrig lede vild,
er hans guddoms-ord det klare,
som han os lod åbenbare
til at lyse for vor fod.`,
    ],
  },
  {
    id: 'julen-har-bragt-velsignet-bud', code: 'c', title: 'Julen har bragt velsignet bud',
    credits: 'B.S. Ingemann, 1839', mood: 'stille', move: 'Roligt rundt, hånd i hånd',
    verses: [
      `Julen har bragt velsignet bud,
nu glædes gamle og unge.
Hvad englene sang i verden ud,
nu alle små børn skal sjunge.
Grenen fra livets træ står skønt
med lys som fugle på kviste;
det barn, som sig glæder fromt og kønt,
skal aldrig den glæde miste.`,
      `Glæden er jordens gæst i dag
med Himmel-kongen, den lille.
Du fattige spurv, flyv ned fra tag
med duen til julegilde!
Dans, lille barn, på moders skød!
En dejlig dag er oprunden:
I dag blev vor kære frelser fød
og Paradis-vejen funden.`,
      `Frelseren selv var barn som vi,
i dag han lå i sin vugge.
Den have, Guds engle flyve i,
vil Jesus for os oplukke.
Himmerigs konge blandt os bor,
han juleglæden os bringer;
han favner hver barnesjæl på jord
og lover os englevinger.`,
    ],
  },
  {
    id: 'her-kommer-jesus-dine-smaa', code: 'd', title: 'Her kommer, Jesus, dine små',
    credits: 'H.A. Brorson, 1732', mood: 'stille', move: 'Stille rundt om træet',
    verses: [
      `Her kommer, Jesus, dine små,
til dig i Betlehem at gå;
oplys enhver i sjæl og sind
at finde vejen til dig ind!`,
      `Vi løber dig med sang imod
og kysser støvet for din fod;
o salig stund, o klare nat,
da du blev født, vor sjæleskat!`,
      `Velkommen fra din himmelsal
til denne verdens tåredal,
hvor man dig intet andet bød
end stald og krybbe, kors og død!`,
      `Men, Jesus, ak, hvor går det til,
at dog så få betænke vil
den inderlige kærlighed,
der drog dig til vor jammer ned?`,
      `Så drag os ganske til dig hen,
o Jesus, du vor sjæleven,
at hver af os så inderlig
i troen må omfavne dig!`,
      `Lad verden ej med al sin magt
os rokke fra vor dåbes pagt;
men giv, at al vor længsel må
til dig, til dig alene stå!`,
      `Så skal det ske, at vi engang
blandt alle helgens frydesang
i Himlens søde Paradis
skal prise dig på englevis.`,
      `Her står vi nu i flok og rad
om dig, vor skønne hjerteblad!
Ak, hjælp, at vi og alle må
i Himlen for din trone stå!`,
    ],
  },
  {
    id: 'det-kimer-nu-til-julefest', code: 'e', title: 'Det kimer nu til julefest',
    credits: 'N.F.S. Grundtvig, 1817', mood: 'stille', move: 'Rundt om træet i roligt gangtempo',
    verses: [
      `Det kimer nu til julefest,
det kimer for den høje gæst,
som steg til lave hytter ned
med nytårsgaver: fryd og fred.`,
      `O, kommer med til Davids by,
hvor engle sjunger under sky;
o, ganger med på marken ud,
hvor hyrder hører nyt fra Gud!`,
      `Og lad os gå med stille sind
som hyrderne til barnet ind,
med glædestårer takke Gud
for miskundhed og nådesbud!`,
      `O Jesus, verden vid og lang
til vugge var dig dog for trang,
for ringe, om med guld tilredt
og perlestukken, silkebredt.`,
      `Men verdens ære, magt og guld
for dig er ikkun støv og muld;
i krybben lagt, i klude svøbt,
et himmelsk liv du har mig købt.`,
      `Velan, min sjæl, så vær nu glad,
og hold din jul i Davids stad,
ja, pris din Gud i allen stund
med liflig sang af hjertens grund!`,
      `Ja, sjunge hver, som sjunge kan:
Nu tændes lys i skyggers land,
og ret som midnatshanen gol,
blev Jakobs stjerne til en sol!`,
      `Nu kom han, patriarkers håb,
med flammeord og himmeldåb;
og barnet tyder nu i vang,
hvad David dunkelt så og sang.`,
      `Kom, Jesus, vær vor hyttegæst,
hold selv i os din julefest,
da skal med Davidsharpens klang
dig takke højt vor nytårssang!`,
    ],
  },
  {
    id: 'glade-jul', code: 'f', title: 'Glade jul, dejlige jul',
    credits: 'B.S. Ingemann, 1850', mood: 'stille', move: 'Stå stille, og se på lysene – sidste linje to gange',
    verses: [
      `Glade jul, dejlige jul,
engle dale ned i skjul!
Hid de flyve med Paradis-grønt,
hvor de se, hvad for Gud er kønt,
lønlig iblandt os de gå.`,
      `Julefryd, evige fryd,
hellig sang med himmelsk lyd!
Det er englene, hyrderne så,
dengang Herren i krybben lå,
evig er englenes sang.`,
      `Fred på jord, fryd på jord,
Jesusbarnet blandt os bor!
Engle sjunge om barnet så smukt,
han har Himmerigs dør oplukt,
salig er englenes sang.`,
      `Salig fred, himmelsk fred
toner julenat herned!
Engle bringe til store og små
bud om ham, som i krybben lå,
fryd dig, hver sjæl, han har frelst!`,
    ],
  },
  {
    id: 'dejlig-er-jorden', code: 'g', title: 'Dejlig er jorden',
    credits: 'B.S. Ingemann, 1850', mood: 'stille', move: 'Stå stille sammen, hånd i hånd',
    verses: [
      `Dejlig er jorden!
Prægtig er Guds Himmel!
Skøn er sjælenes pilgrimsgang!
Gennem de favre
riger på jorden
gå vi til Paradis med sang.`,
      `Tider skal komme,
tider skal henrulle,
slægt skal følge slægters gang;
aldrig forstummer
tonen fra Himlen
i sjælens glade pilgrimssang.`,
      `Englene sang den
først for markens hyrder;
skønt fra sjæl til sjæl det lød:
Fred over jorden!
Menneske, fryd dig!
Os er en evig frelser fød!`,
    ],
  },
  {
    id: 'hoejt-fra-traeets-groenne-top', code: 'h', title: 'Højt fra træets grønne top',
    credits: 'Peter Faber, 1847', mood: 'fart', move: 'Rask rundt – vend, når et nyt vers begynder',
    verses: [
      `Højt fra træets grønne top
stråler juleglansen,
spillemand, spil lystigt op,
nu begynder dansen.
Læg nu smukt din hånd i min,
ikke rør ved den rosin!
Først skal træet vises,
siden skal det spises.`,
      `Se, børnlil, nu går det godt,
I forstår at trave,
lad den lille Signe blot
få sin julegave.
Løs kun selv det røde bånd!
Hvor du ryster på din hånd!
Når du strammer garnet,
kvæler du jo barnet!`,
      `Peter har den gren så kær,
hvorpå trommen hænger,
hver gang han den kommer nær,
vil han ikke længer.
Hvad du ønsker, skal du få,
når jeg blot kan stole på,
at du ej vil tromme,
før min sang er omme.`,
      `Anna, hun har ingen ro,
før hun får sin pakke:
fire alen merino
til en vinterfrakke.
Barn, du bli'r mig alt for dyr,
men da du så propert syr,
sparer vi det atter,
ikke sandt, min datter?`,
      `Denne fane, ny og god,
giver jeg til Henrik,
du er stærk, og du har mod,
du skal være fændrik.
Hvor han svinger fanen kækt!
Børn, I skylder ham respekt!
Vid, det er en ære
Dannebrog at bære.`,
      `Træets allerbedste zir
skal min William have,
på det blanke guldpapir
må du gerne gnave.
Vær forsigtig, og giv agt,
indenfor er noget lagt,
som du ej må kramme,
det er til din amme.`,
      `O, hvor den er blød og rar,
sikken dejlig hue!
Den skal sikre bedstefa'r
imod frost og snue.
Lotte, hun kan være stolt,
tænk jer, hun har garnet holdt!
Det kan Hanne ikke,
hun kan bare strikke.`,
      `Børn, nu er jeg bleven træt,
og I får ej mere,
moder er i køkkenet,
nu skal hun traktere.
Derfor får hun denne pung,
løft engang, hvor den er tung!
Julen varer længe,
koster mange penge.`,
    ],
  },
  {
    id: 'sikken-voldsom-traengsel', code: 'i', title: 'Sikken voldsom trængsel og alarm',
    credits: 'Peter Faber, 1848', mood: 'fart', move: 'Rundt i rask gang – tramp i gulvet på gentagelserne',
    verses: alarm,
  },
  {
    id: 'enebaerbusk', code: 'j', title: 'Så går vi rundt om en enebærbusk',
    credits: 'Folkelig sangleg', mood: 'fart', move: 'Gå rundt, stop op, og lav bevægelserne',
    verses: juniper,
  },
  {
    id: 'nu-har-vi-jul-igen', code: 'k', title: 'Nu har vi jul igen',
    credits: 'Mads Hansen, 1860’erne', mood: 'fart', move: 'Hurtigt rundt – skift retning, når linjerne gentages',
    verses: julIgen,
  },
  {
    id: 'nu-er-det-jul-igen', code: 'l', title: 'Nu er det jul igen',
    credits: 'Folkelig', mood: 'fart', move: 'I kæde gennem hele huset – igen og igen',
    verses: [
      `Nu er det jul igen,
og nu er det jul igen,
og julen varer lige til påske.
Nu er det jul igen,
og nu er det jul igen,
og julen varer lige til påske.`,
      `Nej, det er ikke sandt,
nej, det er ikke sandt,
for ind imellem kommer fasten.
Nej, det er ikke sandt,
nej, det er ikke sandt,
for ind imellem kommer fasten.`,
    ],
  },
];
