// Valores aproximados por 100 g. id|nombre|alternativo LatAm|alias|kcal|prot|carb|grasa|grupo|ración g|precio 1-3|marcas
// grupo: P proteína C carbohidrato V verdura F fruta G grasa D capricho B bebida M plato
// marcas: b desayuno, u se cuenta por unidades, x carne, p pescado, m marisco, l lácteo, h huevo, g gluten, n frutos secos, c cacahuete, s soja
const FOODS=`pollo|Pechuga de pollo||pollo,pechuga|165|31|0|3.6|P|130|1|x
muslo|Muslo de pollo||muslo de pollo,contramuslo|209|26|0|11|P|130|1|x
pavo|Pavo||pavo,pechuga de pavo|135|29|0|1.7|P|130|2|x
fiambre|Jamón cocido o de pavo||jamon cocido,jamon york,jamon de pavo,jamon|110|18|2|3.5|P|40|1|xb
serrano|Jamón serrano||jamon serrano,jamon iberico|240|31|0|13|P|40|2|xb
ternera|Carne de ternera|Carne de res|carne,ternera,res,filete,bistec,carne molida,carne picada|217|26|0|12|P|130|2|x
cerdo|Lomo de cerdo||cerdo,lomo|190|28|0|8|P|130|1|x
huevo|Huevo||huevo,huevo frito,huevo cocido,huevos revueltos|148|12.5|0.8|10.5|P|55|1|hbu
clara|Claras de huevo||clara,claras de huevo|52|11|0.7|0.2|P|100|1|hb
atun|Atún al natural||atun,atun en lata|116|26|0|1|P|60|1|p
salmon|Salmón||salmon|206|22|0|13|P|130|3|p
merluza|Pescado blanco||merluza,pescado,bacalao,tilapia,lubina,dorada|105|22|0|1.6|P|150|2|p
sardina|Sardinas||sardina|208|25|0|11|P|80|1|p
gambas|Gambas|Camarones|gamba,camaron,langostino|99|24|0.2|0.3|P|120|3|m
tofu|Tofu||tofu|130|14|2|8|P|130|2|s
yogurg|Yogur griego natural||yogur griego,yogurt griego|97|9|4|5|P|170|1|lb
yogur|Yogur natural||yogur,yogurt|61|3.5|4.7|3.3|P|125|1|lb
skyr|Skyr o yogur proteico||skyr,yogur proteico,yogurt proteico|64|11|4|0.2|P|170|2|lb
quesof|Queso fresco batido o cottage||queso fresco,cottage,queso batido,requeson|85|11|3.5|3|P|150|1|lb
queso|Queso||queso,queso manchego,queso cheddar,mozzarella|370|24|1.5|30|G|30|1|lb
whey|Proteína en polvo||proteina en polvo,batido de proteina,whey|390|78|8|6|P|30|2|lb
lenteja|Lentejas cocidas||lenteja|116|9|20|0.4|P|250|1|
garbanzo|Garbanzos cocidos||garbanzo|164|9|27|2.6|P|200|1|
frijol|Alubias cocidas|Fríjoles cocidos|alubia,frijol,judia,poroto,habichuela roja|127|8.7|23|0.5|P|200|1|
arroz|Arroz cocido||arroz,arroz blanco|130|2.7|28|0.3|C|160|1|
arrozi|Arroz integral cocido||arroz integral|123|2.7|26|1|C|160|1|
pasta|Pasta cocida||pasta,espagueti,macarron,fideo|158|5.8|31|0.9|C|180|1|g
patata|Patata cocida|Papa cocida|patata,papa,pure de patata,pure de papa|87|1.9|20|0.1|C|180|1|
batata|Boniato asado|Batata asada|boniato,batata,camote|90|2|21|0.2|C|180|1|
quinoa|Quinoa cocida||quinoa,quinua|120|4.4|21|1.9|C|160|3|
yuca|Yuca cocida||yuca|140|1.2|33|0.3|C|150|2|
pan|Pan||pan,tostada,pan blanco|265|9|49|3.2|C|35|1|gb
pani|Pan integral||pan integral,tostada integral|247|12|41|3.4|C|35|1|gb
arepa|Arepa de maíz||arepa|180|4|37|1.8|C|90|1|bu
tortilla|Tortilla de maíz||tortilla de maiz|218|5.7|45|2.9|C|28|1|u
wrap|Tortilla de trigo||tortilla de trigo,wrap|310|8|50|8|C|60|1|gu
avena|Avena en copos||avena,porridge,copos de avena|380|13|60|7|C|45|1|gb
cereal|Cereales de desayuno||cereal,corn flakes|378|7|82|1.5|C|35|1|gb
granola|Granola||granola,muesli|450|10|62|17|C|40|2|gnb
maiz|Maíz||maiz,mazorca,elote|96|3.4|21|1.5|C|100|1|
platano|Plátano|Banano|platano,banano,banana,guineo|89|1.1|23|0.3|F|118|1|bu
manzana|Manzana||manzana|52|0.3|14|0.2|F|180|1|bu
pera|Pera||pera|57|0.4|15|0.1|F|170|1|bu
naranja|Naranja||naranja|47|0.9|12|0.1|F|150|1|bu
mandarina|Mandarina||mandarina|53|0.8|13|0.3|F|80|1|bu
fresa|Fresas||fresa,frutilla|32|0.7|7.7|0.3|F|150|2|b
arandano|Arándanos||arandano|57|0.7|14|0.3|F|80|3|b
kiwi|Kiwi||kiwi|61|1.1|15|0.5|F|75|1|bu
uva|Uvas||uva|69|0.7|18|0.2|F|120|2|b
pina|Piña||pina|50|0.5|13|0.1|F|150|2|b
mango|Mango||mango|60|0.8|15|0.4|F|180|2|b
sandia|Sandía o melón||sandia,melon|32|0.7|8|0.2|F|200|1|b
papaya|Papaya||papaya|43|0.5|11|0.3|F|180|2|b
ensalada|Ensalada verde||ensalada,lechuga|18|1.3|3|0.2|V|120|1|
tomate|Tomate||tomate|18|0.9|3.9|0.2|V|120|1|b
brocoli|Brócoli||brocoli|35|2.4|7|0.4|V|180|1|
espinaca|Espinacas||espinaca|23|2.9|3.6|0.4|V|150|1|
calabacin|Calabacín|Zucchini|calabacin,zucchini|20|1.2|3.5|0.3|V|180|1|
zanahoria|Zanahoria||zanahoria|41|0.9|10|0.2|V|80|1|
pimiento|Pimiento|Pimentón|pimiento,pimenton|31|1|6|0.3|V|120|1|
judiav|Judías verdes|Habichuelas|judia verde,habichuela,ejote,vainita|35|1.9|7.9|0.3|V|180|1|
verdura|Verduras salteadas||verdura,verduras salteadas,vegetal|55|2.5|7|2|V|180|1|
champi|Champiñones||champinon,seta,hongo|28|3.5|4|0.4|V|120|1|
pepino|Pepino||pepino|15|0.7|3.6|0.1|V|120|1|
gazpacho|Gazpacho||gazpacho|45|0.8|4|2.8|V|250|1|
aguacate|Aguacate||aguacate,palta|160|2|8.5|14.7|G|70|2|b
aceite|Aceite de oliva||aceite,aceite de oliva|884|0|0|100|G|10|1|
mantequilla|Mantequilla||mantequilla|717|0.9|0.1|81|G|10|1|lb
nuez|Nueces o almendras||nuez,nueces,almendra,frutos secos,anacardo,pistacho|610|20|18|52|G|25|2|nb
cacahuete|Cacahuetes|Maní|cacahuete,mani|580|26|16|49|G|25|1|cb
cremacac|Crema de cacahuete|Mantequilla de maní|crema de cacahuete,mantequilla de mani|600|24|20|50|G|16|1|cb
hummus|Hummus||hummus|240|7|14|17|G|50|1|
mayonesa|Mayonesa||mayonesa,mayo|690|1|1.5|75|G|15|1|h
ketchup|Kétchup||ketchup|110|1.2|26|0.2|D|15|1|
salsat|Salsa de tomate||salsa de tomate,tomate frito|75|1.5|9|3.5|G|60|1|
salsa|Salsa cremosa||salsa,salsa rosa,alioli,salsa cesar|400|1.5|7|40|G|20|1|lh
azucar|Azúcar o miel||azucar,miel,panela|390|0|98|0|D|7|1|
mermelada|Mermelada||mermelada|250|0.4|62|0.1|D|20|1|b
takis|Takis||takis,taquis,taki|520|7|61|28|D|28|1|
doritos|Doritos||dorito,nachos|498|7|60|25|D|42|1|
chips|Patatas de bolsa|Papas de paquete|patatas de bolsa,papas de paquete,patatas chips|536|6.5|51|34|D|40|1|
fritas|Patatas fritas|Papas a la francesa|patatas fritas,papas fritas,papas a la francesa|310|3.5|41|15|D|130|1|
galleta|Galletas||galleta,oreo|480|6|68|20|D|12|1|gu
chocolate|Chocolate||chocolate,chocolatina|540|7|57|31|D|25|1|l
chocon|Chocolate negro||chocolate negro,chocolate oscuro|580|8|40|42|D|20|1|
helado|Helado||helado|207|3.5|24|11|D|100|1|l
croissant|Cruasán||croissant,cruasan|406|8|46|21|D|60|1|glub
donut|Donut||donut,dona|430|5|50|23|D|55|1|glu
churros|Churros||churro|380|5|45|20|D|30|1|gu
tarta|Tarta o bizcocho|Torta o ponqué|tarta,bizcocho,torta,pastel,ponque|370|5|50|17|D|90|1|glh
turron|Turrón||turron|510|10|50|30|D|30|2|nh
polvoron|Polvorón o mantecado||polvoron,mantecado|520|7|55|30|D|30|1|gnu
bunuelo|Buñuelo||bunuelo|350|8|40|18|D|60|1|glhu
chuches|Gominolas|Gomitas|gominola,chuche,gomita,caramelo|340|5|79|0.2|D|40|1|
pizza|Pizza||pizza,porcion de pizza,pedazo de pizza|266|11|33|10|M|110|1|glu
burger|Hamburguesa||hamburguesa,burger|250|13|24|12|M|220|2|gxlu
perrito|Perrito caliente|Perro caliente|perrito caliente,perro caliente,hot dog|270|10|23|15|M|150|1|gxu
tortillap|Tortilla de patatas||tortilla,tortilla de patata,tortilla de papa,tortilla espanola|190|6|14|12|M|130|1|h
bocadillo|Bocadillo o sándwich|Sánduche|bocadillo,sandwich,sanduche,bocata|240|11|29|8.5|M|180|1|glxu
empanada|Empanada||empanada,empanadilla|290|8|30|15|M|90|1|gxu
croqueta|Croqueta||croqueta|230|7|20|13|M|35|1|glu
paella|Paella||paella|155|8|19|5|M|300|2|mx
sushi|Sushi||sushi|150|6|28|1.5|M|30|3|pu
nugget|Nuggets||nugget|280|14|17|17|M|18|1|gxu
kebab|Kebab||kebab,durum|215|12|19|10|M|300|1|gxlu
lasana|Lasaña||lasana|145|8|13|7|M|300|2|gxlh
sopa|Sopa de verduras||sopa,crema de verduras,caldo|40|1.5|6|1.2|V|300|1|
sancocho|Sancocho o cocido||sancocho,cocido madrileno,ajiaco|85|6|9|2.8|M|400|1|x
leche|Leche semidesnatada|Leche semidescremada|leche,vaso de leche|47|3.3|4.8|1.6|B|220|1|lb
lechev|Bebida de avena|Leche de avena|bebida de avena,leche de avena|45|0.8|7.5|1.3|B|220|1|gb
cafe|Café solo|Tinto|cafe,cafe solo,tinto,americano|2|0.1|0|0|B|100|1|b
cafel|Café con leche||cafe con leche,latte,cappuccino,capuchino|38|2.3|3.5|1.5|B|200|1|lb
matcha|Matcha latte||matcha,matcha latte|45|2|6|1.6|B|300|2|lb
te|Té o infusión||infusion,aromatica|1|0|0.2|0|B|200|1|b
cola|Coca-Cola||coca cola,cocacola,coca-cola,refresco,gaseosa|42|0|10.6|0|D|330|1|
colaz|Refresco sin azúcar||coca cola zero,coca zero,cola zero,refresco zero,coca-cola zero|0.5|0|0|0|B|330|1|
zumo|Zumo de naranja|Jugo de naranja|zumo,jugo,zumo de naranja,jugo de naranja|45|0.7|10|0.2|D|200|1|b
cerveza|Cerveza||cerveza,cana,pola|43|0.5|3.6|0|D|330|1|g
vino|Vino||vino,copa de vino,vino tinto,vino blanco|83|0.1|2.6|0|D|150|2|
batidof|Batido de fruta||batido,smoothie,batido de fruta|65|1.5|13|0.8|B|300|2|lb
agua|Agua||agua|0|0|0|0|W|250|1|`.split('\n').map(l=>{const a=l.split('|');return{id:a[0],n:a[1],alt:a[2],al:a[3].split(','),k:+a[4],p:+a[5],c:+a[6],f:+a[7],g:a[8],u:+a[9],pr:+a[10],m:a[11]||''}});
// nombre|MET|tipo F fuerza C cardio M movilidad|sticker|alias
const SPORTS=`Gimnasio|5|F|gym|gimnasio,gym,pesas,entrene fuerza
Yoga|2.8|M|yoga|yoga
Running|9|C|run|running,correr,corri,trote,trotar
Natación|7|C|swim|natacion,nadar,nade,piscina
Caminar|3.8|C|run|caminar,camine,caminata,paseo,pasee
Ping pong|4|C|racket|ping pong,tenis de mesa
Pádel|6|C|racket|padel
Tenis|7|C|racket|tenis
Bádminton|5.5|C|racket|badminton
Squash|7.5|C|racket|squash
Pilates|3|M|yoga|pilates
Estiramientos|2.3|M|yoga|estiramiento,estiramientos,estire
Entreno en casa|4.5|F|gym|entreno en casa,ejercicio en casa
CrossFit|8|F|gym|crossfit
HIIT|8|C|gym|hiit
Calistenia|6|F|gym|calistenia
Bicicleta|7|C|run|bicicleta,bici,ciclismo
Spinning|8|C|run|spinning
Elíptica|5|C|run|eliptica
Remo|7|C|swim|remo
Baile|5.5|C|run|baile,bailar,baile un rato
Zumba|6.5|C|run|zumba
Ballet|5|M|yoga|ballet
Senderismo|6|C|run|senderismo,hiking
Escalada|7|F|run|escalada,boulder
Fútbol|7.5|C|run|futbol
Baloncesto|6.5|C|run|baloncesto,basket
Voleibol|4|C|run|voleibol,voley
Balonmano|8|C|run|balonmano
Rugby|8|C|run|rugby
Béisbol|5|C|run|beisbol
Hockey|8|C|run|hockey
Golf|4.5|C|run|golf
Boxeo|7.5|C|gym|boxeo
Artes marciales|8|C|gym|artes marciales,karate,judo,taekwondo
Patinaje|7|C|run|patinaje,patinar
Esquí|6.5|C|run|esqui
Snowboard|5.5|C|run|snowboard
Surf|4|C|swim|surf
Kayak|5|C|swim|kayak
Aquagym|5|C|swim|aquagym
Equitación|5|C|run|equitacion
Saltar la cuerda|10|C|run|saltar la cuerda,comba
Subir escaleras|7|C|run|subir escaleras
Tai chi|3|M|yoga|tai chi`.split('\n').map(l=>{const a=l.split('|');return{n:a[0],met:+a[1],t:a[2],s:a[3],al:a[4].split(',')}});
const WORK={gym:[['Pierna y glúteo',[['Prensa o sentadilla','3 × 8–12','90 s'],['Peso muerto rumano','3 × 8–12','90 s'],['Hip thrust','3 × 10–12','90 s'],['Curl femoral','2 × 12–15','60 s'],['Plancha','3 × 30 s','45 s']]],['Espalda, pecho y hombro',[['Jalón al pecho','3 × 8–12','90 s'],['Press con mancuernas','3 × 8–12','90 s'],['Remo en polea','3 × 10–12','75 s'],['Press de hombro','2 × 10–12','75 s'],['Elevación lateral','2 × 12–15','60 s']]],['Cuerpo completo',[['Sentadilla goblet','3 × 10–12','75 s'],['Remo con mancuerna','3 × 10 por lado','75 s'],['Zancadas','3 × 10 por lado','75 s'],['Flexiones inclinadas','3 × 8–12','75 s'],['Press Pallof','2 × 12 por lado','45 s']]]],
casa:[['Pierna y glúteo en casa',[['Sentadilla','3 × 12–15','60 s'],['Puente de glúteo','3 × 15','60 s'],['Zancada atrás','3 × 10 por lado','60 s'],['Elevación de talones','2 × 15','45 s'],['Plancha','3 × 30 s','45 s']]],['Torso en casa',[['Flexiones en pared o suelo','3 × 8–12','75 s'],['Remo con mochila','3 × 12','60 s'],['Press de hombro con botellas','3 × 12','60 s'],['Superman','2 × 12','45 s'],['Bicho muerto','3 × 8 por lado','45 s']]],['Cuerpo completo en casa',[['Sentadilla con mochila','3 × 12','60 s'],['Flexiones inclinadas','3 × 10','60 s'],['Puente a una pierna','3 × 8 por lado','60 s'],['Remo con mochila','3 × 12','60 s'],['Plancha lateral','2 × 20 s por lado','45 s']]]]};

/* Rutinas de fuerza por objetivo: nombre|series|repeticiones|descanso (s)|subida (kg)|músculo principal|secundarios */
const RUT=Object.fromEntries(Object.entries({gym:`#Brazo y torso A
Press de banca|4|6-10|120|2.5|Pecho|Tríceps,Hombro
Remo con barra o en máquina|4|8-12|120|2.5|Espalda|Bíceps
Press de hombro con mancuernas|3|8-12|90|2|Hombro|Tríceps
Jalón al pecho|3|8-12|90|2.5|Espalda|Bíceps
Curl de bíceps|3|10-15|60|1|Bíceps|
Extensión de tríceps en polea|3|10-15|60|2.5|Tríceps|
#Pierna A
Sentadilla|4|6-10|150|5|Cuádriceps|Glúteo
Peso muerto rumano|4|8-12|120|5|Femoral|Glúteo
Zancadas|3|10-12|90|2|Cuádriceps|Glúteo
Curl femoral|3|10-15|75|2.5|Femoral|
Gemelo de pie|4|10-15|60|5|Gemelo|
Plancha|3|30-60 s|60|0|Abdomen|
#Brazo y torso B
Press inclinado con mancuernas|4|8-12|120|2|Pecho|Tríceps,Hombro
Dominadas o jalón cerrado|4|6-10|120|2.5|Espalda|Bíceps
Aperturas en polea|3|12-15|75|2.5|Pecho|
Remo en polea|3|10-12|90|2.5|Espalda|Bíceps
Elevación lateral|4|12-20|60|1|Hombro|
Curl martillo|3|10-15|60|1|Bíceps|
Press francés|3|10-15|60|1|Tríceps|
#Pierna B
Prensa|4|8-12|120|5|Cuádriceps|Glúteo
Hip thrust|4|8-12|120|5|Glúteo|Femoral
Extensión de cuádriceps|3|12-15|75|2.5|Cuádriceps|
Curl femoral sentado|4|10-15|75|2.5|Femoral|
Gemelo sentado|4|12-20|60|2.5|Gemelo|
Elevación de piernas|3|10-15|60|0|Abdomen|
#Glúteo y pierna
Hip thrust con barra|4|8-12|120|5|Glúteo|Femoral
Sentadilla búlgara con mancuernas|3|8-12 por lado|90|2|Glúteo|Cuádriceps
Peso muerto rumano|3|8-12|120|5|Femoral|Glúteo
Abducción en máquina|3|12-20|60|2.5|Glúteo|
Extensión de cuádriceps|3|12-15|75|2.5|Cuádriceps|
Gemelo de pie|3|10-15|60|5|Gemelo|
#Cuerpo completo
Prensa|3|8-12|120|5|Cuádriceps|Glúteo
Jalón al pecho|3|8-12|90|2.5|Espalda|Bíceps
Peso muerto rumano|3|8-12|120|5|Femoral|Glúteo
Press inclinado con mancuernas|3|8-12|90|2|Pecho|Tríceps,Hombro
Elevación lateral|3|12-20|60|1|Hombro|
Plancha|3|30-60 s|60|0|Abdomen|`,casa:`#Brazo y torso A en casa
Flexiones|4|8-15|90|0|Pecho|Tríceps,Hombro
Remo con mochila|4|10-15|90|1|Espalda|Bíceps
Press de hombro con mochila|3|10-15|75|1|Hombro|Tríceps
Curl con mochila|3|12-20|60|1|Bíceps|
Fondos entre sillas firmes|3|8-15|75|0|Tríceps|Pecho
#Pierna A en casa
Sentadilla búlgara|4|8-15 por lado|90|1|Cuádriceps|Glúteo
Peso muerto a una pierna|4|10-15 por lado|75|1|Femoral|Glúteo
Sentadilla con mochila|3|12-20|75|1|Cuádriceps|Glúteo
Gemelo a una pierna|4|12-20 por lado|45|0|Gemelo|
Plancha|3|30-60 s|60|0|Abdomen|
#Brazo y torso B en casa
Flexiones con pies elevados|4|8-15|90|0|Pecho|Tríceps,Hombro
Remo a una mano con mochila|4|10-15 por lado|75|1|Espalda|Bíceps
Flexiones en pica|3|6-12|90|0|Hombro|Tríceps
Flexiones con manos juntas|3|8-15|75|0|Tríceps|Pecho
Curl martillo con mochila|3|12-20|60|1|Bíceps|
#Pierna B en casa
Zancada atrás con mochila|4|10-15 por lado|90|1|Cuádriceps|Glúteo
Hip thrust con mochila|4|12-20|75|1|Glúteo|Femoral
Curl femoral deslizando|3|8-15|75|0|Femoral|Glúteo
Gemelo en escalón|4|12-20|45|0|Gemelo|
Elevación de piernas|3|10-15|60|0|Abdomen|
#Glúteo y pierna en casa
Hip thrust con mochila|4|12-20|75|1|Glúteo|Femoral
Sentadilla búlgara|3|8-15 por lado|90|1|Cuádriceps|Glúteo
Peso muerto a una pierna|3|10-15 por lado|75|1|Femoral|Glúteo
Patada de glúteo|3|15-20 por lado|45|0|Glúteo|
Abducción tumbada|3|15-20 por lado|45|0|Glúteo|
#Cuerpo completo en casa
Sentadilla con mochila|3|12-20|75|1|Cuádriceps|Glúteo
Flexiones|3|8-15|90|0|Pecho|Tríceps,Hombro
Remo con mochila|3|10-15|90|1|Espalda|Bíceps
Hip thrust con mochila|3|12-20|75|1|Glúteo|Femoral
Press de hombro con mochila|3|10-15|75|1|Hombro|Tríceps
Plancha|3|30-60 s|60|0|Abdomen|`}).map(([k,t])=>[k,t.split('#').slice(1).map(b=>{const l=b.trim().split('\n');return{n:l[0],e:l.slice(1).map(x=>{const a=x.split('|'),r=a[2].match(/\d+/g).map(Number);return{n:a[0],s:+a[1],lo:r[0],hi:r[1],u:/ s$/.test(a[2])?'s':'',side:/por lado/.test(a[2]),d:+a[3],up:+a[4],m:a[5],m2:a[6]?a[6].split(','):[]}})}})]));
const MUS=['Pecho','Espalda','Hombro','Bíceps','Tríceps','Cuádriceps','Femoral','Glúteo','Gemelo','Abdomen'];
