const wines = [
  {type:"Sparkling",name:"Laurent-Perrier La Cuvée Brut",year:"NV",region:"Champagne, France",note:"Fresh, floral and finely sparkling"},
  {type:"Sparkling",name:"Louis Pommery Brut",year:"NV",region:"Hampshire, England",note:"Citrus, apple and elegant brioche"},
  {type:"White",name:"Trebbiano",year:"2025",region:"Emilia Romagna, Italy",note:"Bright, light and lightly saline"},
  {type:"White",name:"Offida Pecorino 'Belato'",year:"2024",region:"Marche, Italy",note:"Stone fruit with a savoury finish"},
  {type:"White",name:"San Vincenzo",year:"2025",region:"Veneto, Italy",note:"Fresh orchard fruit and almond"},
  {type:"White",name:"Omina Romana Chardonnay",year:"2022",region:"Lazio, Italy",note:"Mineral, textured and citrus-led"},
  {type:"White",name:"Chablis",year:"2024",region:"Burgundy, France",note:"Precise, chalky and citrus fresh"},
  {type:"White",name:"Sancerre 'Le Petit Broux'",year:"2024",region:"Loire, France",note:"Gooseberry, lime and flint"},
  {type:"White",name:"Grüner Veltliner Löss",year:"2025",region:"Kamptal, Austria",note:"White pepper, apple and herbs"},
  {type:"White",name:"Chenin Blanc 'Kustard Pie'",year:"2025",region:"Stellenbosch, South Africa",note:"Ripe orchard fruit and bright acidity"},
  {type:"Rosé",name:"Pure",year:"2025",region:"Mirabeau, Provence",note:"Citrus, red berries and a dry finish"},
  {type:"Rosé",name:"Alie Rosé",year:"2024",region:"Frescobaldi, Tuscany",note:"Delicate red fruit and floral lift"},
  {type:"Rosé",name:"Rock Angel",year:"2024",region:"Côtes de Provence",note:"Peach, rose and mineral freshness"},
  {type:"Red",name:"Sospiro Rosso d'Italia",year:"NV",region:"Emilia Romagna, Italy",note:"Soft, fruity and wonderfully versatile"},
  {type:"Red",name:"Schioppettino 'Rinera'",year:"2022",region:"Friuli, Italy",note:"Pepper, cherry and savoury spice"},
  {type:"Red",name:"Nero d'Avola 'Libellula'",year:"2024",region:"Sicily, Italy",note:"Ripe cherry and sweet spice"},
  {type:"Red",name:"Dolcetto d'Alba",year:"2024",region:"Piedmont, Italy",note:"Juicy plum, almond and gentle tannin"},
  {type:"Red",name:"Chianti Classico Riserva",year:"2022",region:"Brancaia, Tuscany",note:"Red cherry, leather and Tuscan herbs"},
  {type:"Red",name:"Pinot Nero",year:"2025",region:"Puiatti, Friuli",note:"Red berry, silk and earthy perfume"},
  {type:"Red",name:"Barolo di Serralunga",year:"2020",region:"Fontanafredda, Piedmont",note:"Rose, tar and structured tannins"},
  {type:"Red",name:"Brunello di Montalcino",year:"2020",region:"Il Poggione, Tuscany",note:"Deep cherry, spice and long finesse"},
  {type:"Red",name:"Malbec",year:"2025",region:"Mendoza, Argentina",note:"Plum, violet and a plush finish"},
  {type:"Red",name:"Zinfandel 'Old Vine'",year:"2022",region:"Bogle, California",note:"Jammy berry, vanilla and warm spice"},
];

const cocktails = [
  {cat:"Signature",name:"Jardin d'Hiver",accent:"alt1",ingredients:["Grey Goose pear vodka","Pear liqueur","Rosemary syrup","Champagne"],method:"Shake the vodka, pear liqueur, rosemary syrup and verjus with ice. Strain into a flute and top with Champagne.",tip:"Express a small citrus peel over the top."},
  {cat:"Signature",name:"Chophouse Martini",accent:"",ingredients:["Beef-fat washed vodka","Fino sherry","Cocchi Americano"],method:"Stir all ingredients with ice until very cold. Strain into a chilled martini glass.",tip:"A pronounced savoury martini for steak."},
  {cat:"Signature",name:"Rum & Pippins",accent:"alt2",ingredients:["Mount Gay Eclipse","Elderflower cordial","Apple & ginger soda"],method:"Build over ice in a highball. Add elderflower cordial and top with house apple and ginger soda.",tip:"Churn once to preserve a lively finish."},
  {cat:"Classic",name:"Negroni",accent:"alt2",ingredients:["25ml Tanqueray","25ml Campari","25ml red vermouth"],method:"Stir all ingredients with ice. Strain over a large rock into a tumbler.",tip:"Always finish with a fresh orange peel."},
  {cat:"Classic",name:"Espresso Martini",accent:"",ingredients:["Ketel One vodka","Fresh espresso","Kahlua"],method:"Shake hard with ice. Double strain into a chilled coupe.",tip:"Fine espresso crema depends on fresh, hot coffee."},
  {cat:"Classic",name:"Margarita",accent:"alt1",ingredients:["50ml tequila","25ml Cointreau","25ml lime"],method:"Shake with ice and strain into a salt-rimmed coupette.",tip:"Use fresh lime and chill the glass first."},
  {cat:"Classic",name:"Mojito",accent:"alt1",ingredients:["Havana rum","Mint","Lime","Sugar","Soda"],method:"Gently press mint and lime with sugar. Add rum and ice, churn, then top with soda.",tip:"Don't crush the mint—gentle muddling avoids bitterness."},
  {cat:"Classic",name:"Old Fashioned",accent:"alt2",ingredients:["50ml bourbon","Angostura","Brown sugar syrup"],method:"Stir bourbon, syrup and bitters with ice. Strain over a large cube in a rocks glass.",tip:"Express an orange peel around the rim."},
  {cat:"Zero",name:"Afterlight",accent:"zero",ingredients:["Cygnet 0%","Chamomile cordial","Verjus"],method:"Shake all ingredients with ice and double strain into a chilled coupe.",tip:"Garnish with a fresh chamomile sprig if available."},
  {cat:"Zero",name:"Coastal 0.0",accent:"zero",ingredients:["Pentire Coastal","Grape juice","Lemon","Rosemary"],method:"Shake with ice, strain over ice and top with apricot soda.",tip:"Use a good quality soda for a clean finish."},
  {cat:"Signature",name:"Kreuzberg Sour",accent:"alt2",ingredients:["Patrón Silver","Plum liqueur","Lemon","Cinnamon syrup"],method:"Shake tequila, plum liqueur, lemon, cinnamon syrup and foamer with ice. Fine strain.",tip:"Finish with three dashes of pimento bitters."},
  {cat:"Classic",name:"Whisky Sour",accent:"",ingredients:["Buffalo Trace","Lemon","Gomme","Egg white"],method:"Dry shake all ingredients, add ice and shake again. Fine strain into a coupe.",tip:"Fresh egg white gives the smoothest foam."},
];

const dishes = [
  {cat:"To start",name:"Calamari Fritti",price:"£12",kcal:"683 Kcal",allergens:["gluten","shellfish"],desc:"Crispy squid, chilli jam"},
  {cat:"To start",name:"Cestino di Pane",price:"£7.50",kcal:"630 Kcal",allergens:["gluten"],desc:"Sourdough, focaccia, olive oil, balsamic vinegar"},
  {cat:"Antipasti",name:"Vitello Tonnato",price:"£18.50",kcal:"331 Kcal",allergens:["fish","eggs","dairy"],desc:"Veal carpaccio, tuna and caper sauce"},
  {cat:"Antipasti",name:"Polpo & Caponata",price:"£26",kcal:"319 Kcal",allergens:["shellfish","nuts","egg"],desc:"Octopus, aubergine, pine nuts, sweet paprika mayo"},
  {cat:"Antipasti",name:"Crudo di Tonno",price:"£20",kcal:"221 Kcal",allergens:["fish"],desc:"Tuna tartare with pickled Tropea onions"},
  {cat:"Antipasti",name:"Burrata & Peperonata",price:"£20",kcal:"672 Kcal",allergens:["gluten","dairy"],desc:"Crunchy peppers, burrata and carasau bread"},
  {cat:"Antipasti",name:"Pinzimonio",price:"£11",kcal:"330 Kcal",allergens:["sesame"],desc:"Candied beetroot, celeriac, artichokes, hummus"},
  {cat:"Antipasti",name:"Carpaccio di Filetto",price:"£20",kcal:"320 Kcal",allergens:["dairy"],desc:"Centre-cut fillet, rocket and Parmesan crisps"},
  {cat:"Primi",name:"Risotto Pigeon & Saffron",price:"£26",kcal:"846 Kcal",allergens:["dairy"],desc:"Aquarello rice, saffron, pigeon and jus"},
  {cat:"Primi",name:"Tagliatelle Ossobuco",price:"£29.50",kcal:"726 Kcal",allergens:["gluten","dairy","eggs"],desc:"Tagliatelle, ossobuco ragu, saffron, Parmesan"},
  {cat:"Primi",name:"Paccheri alla Rana Pescatrice",price:"£30",kcal:"701 Kcal",allergens:["gluten","fish","shellfish"],desc:"Roasted monkfish, pickled fennel and bottarga"},
  {cat:"Primi",name:"Tagliolini all'Astice",price:"£42",kcal:"808 Kcal",allergens:["gluten","shellfish","dairy"],desc:"Fresh tagliolini pasta with lobster"},
  {cat:"Primi",name:"Rigatoni alla Carbonara",price:"£19.50",kcal:"",allergens:["gluten","egg","dairy"],desc:"Rigatoni with guanciale and pecorino"},
  {cat:"Secondi",name:"Veal Milanese",price:"£39",kcal:"1874 Kcal",allergens:["gluten","dairy","egg"],desc:"Veal cutlet, tomato and lettuce salad"},
  {cat:"Secondi",name:"Filetto al Tartufo",price:"£40",kcal:"768 Kcal",allergens:["dairy"],desc:"Aberdeen Angus fillet, mashed potato, jus and truffle"},
  {cat:"Secondi",name:"Tonno alla Puttanesca",price:"£31",kcal:"502 Kcal",allergens:["fish"],desc:"Tuna loin, tomato sauce, olives, chilli and capers"},
  {cat:"Secondi",name:"Parmigiana di Melanzane",price:"£23",kcal:"832 Kcal",allergens:["dairy","egg"],desc:"Aubergine parmigiana"},
];

const quick = [
  {symbol:"♧",title:"By the glass",sub:"12 wines available"},
  {symbol:"◉",title:"Cocktail lab",sub:"Recipes & bar technique"},
  {symbol:"◇",title:"Dietary guide",sub:"Allergens by dish"},
  {symbol:"◌",title:"Sommelier chat",sub:"Ask Enoteca"},
];

const qs=s=>document.querySelector(s), qsa=s=>[...document.querySelectorAll(s)];

function renderWines(filter="All",query=""){
  const grid=qs("#wineGrid");
  const list=wines.filter(w=>(filter==="All"||w.type===filter)&&`${w.name} ${w.region} ${w.note}`.toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML=list.map(w=>`<article class="wine-card" data-name="${w.name}">
    <div class="bottle-mini ${w.type==="Red"?"red":w.type==="Rosé"?"rose":w.type==="Sparkling"?"spark":""}"></div>
    <div><p class="region">${w.type} · ${w.year}</p><h3>${w.name}</h3><p>${w.region}</p><p>${w.note}</p></div>
  </article>`).join("")||'<p>No wines match your search.</p>';
  qsa(".wine-card").forEach(card=>card.onclick=()=>openWine(card.dataset.name));
}
function renderCocktails(filter="All",query=""){
  const grid=qs("#cocktailGrid");
  const list=cocktails.filter(c=>(filter==="All"||(filter==="Zero"?c.cat==="Zero":c.cat===filter))&&`${c.name} ${c.ingredients.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML=list.map((c,i)=>`<article class="cocktail-card" data-name="${c.name}">
    <div class="cocktail-visual ${c.accent}"><div class="glass"></div></div>
    <div class="cocktail-card-body"><p class="eyebrow">${c.cat}</p><h3>${c.name}</h3><div class="ingredient-list">${c.ingredients.slice(0,3).map(x=>`<span>${x}</span>`).join("")}</div></div>
  </article>`).join("")||'<p>No cocktails match your search.</p>';
  qsa(".cocktail-card").forEach(card=>card.onclick=()=>openCocktail(card.dataset.name));
}
function renderFood(filter="All",query=""){
  const grid=qs("#foodGrid");
  const list=dishes.filter(d=>(filter==="All"||d.cat===filter)&&`${d.name} ${d.desc} ${d.allergens.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML=list.map(d=>`<article class="dish-card" data-name="${d.name}">
    <div><p class="eyebrow">${d.cat}</p><h3>${d.name}</h3><p>${d.desc}</p><p>${d.kcal}</p><div class="dish-tags">${d.allergens.map(a=>`<span>${a}</span>`).join("")}</div></div><span class="price">${d.price}</span>
  </article>`).join("")||'<p>No dishes match your search.</p>';
  qsa(".dish-card").forEach(card=>card.onclick=()=>openDish(card.dataset.name));
}
function renderQuick(){
  qs("#quickGrid").innerHTML=quick.map(q=>`<article class="quick-card"><div class="symbol">${q.symbol}</div><h3>${q.title}</h3><p>${q.sub}</p></article>`).join("");
}

function openWine(name){
  const w=wines.find(x=>x.name===name); if(!w)return;
  qs("#modalContent").innerHTML=`<p class="eyebrow">${w.type} · ${w.year}</p><h2 id="modalTitle">${w.name}</h2><p>${w.region}</p><div class="recipe"><div><h3>Tasting profile</h3><p>${w.note}</p></div><div><h3>Sommelier pairing</h3><p>${w.type==="Red"?"Excellent with beef, game or aged cheese.":w.type==="Sparkling"?"Perfect for aperitivo and delicate starters.":w.type==="Rosé"?"Pairs with grilled fish, Mediterranean vegetables or soft cheese.":"Ideal with seafood, risotto, pasta or white meats."}</p></div></div>`;
  qs("#modalBackdrop").classList.add("open");
}
function openCocktail(name){
  const c=cocktails.find(x=>x.name===name);
  qs("#modalContent").innerHTML=`<p class="eyebrow">${c.cat} · Recipe</p><h2 id="modalTitle">${c.name}</h2><div class="recipe"><div><h3>Ingredients</h3><ul>${c.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul></div><div><h3>Method</h3><p>${c.method}</p><h3>Bar note</h3><p>${c.tip}</p></div></div>`;
  qs("#modalBackdrop").classList.add("open");
}
function openDish(name){
  const d=dishes.find(x=>x.name===name);
  qs("#modalContent").innerHTML=`<p class="eyebrow">${d.cat} · ${d.kcal}</p><h2 id="modalTitle">${d.name}</h2><p>${d.desc}</p><div class="recipe"><div><h3>Allergens</h3><ul>${d.allergens.map(a=>`<li>${a}</li>`).join("")}</ul></div><div><h3>Sommelier pairing</h3><p>${d.cat==="Primi"?"Try a fresh Italian white with enough acidity to lift the sauce.":d.cat==="Secondi"?"A structured red will stand up to meat and savoury sauces.":"Choose a bright, crisp wine or classic aperitivo."}</p></div></div>`;
  qs("#modalBackdrop").classList.add("open");
}

function setView(view){
  qsa(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  qsa(".view").forEach(v=>v.classList.remove("active"));
  qs(`#${view}View`).classList.add("active");
}
qsa(".nav-item").forEach(b=>b.onclick=()=>setView(b.dataset.view));
qsa("[data-jump]").forEach(b=>b.onclick=()=>setView(b.dataset.jump));

qsa(".segmented button").forEach(btn=>btn.onclick=()=>{
  const group=btn.parentElement;
  group.querySelectorAll("button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  const query=qs("#searchInput").value;
  if(group.id==="wineFilters")renderWines(btn.dataset.filter,query);
  if(group.id==="cocktailFilters")renderCocktails(btn.dataset.filter,query);
  if(group.id==="foodFilters")renderFood(btn.dataset.filter,query);
});

qs("#searchInput").oninput=e=>{
  const q=e.target.value;
  const activeView=qs(".view.active").id;
  if(activeView==="wineView")renderWines(qs("#wineFilters .active").dataset.filter,q);
  if(activeView==="cocktailsView")renderCocktails(qs("#cocktailFilters .active").dataset.filter,q);
  if(activeView==="foodView")renderFood(qs("#foodFilters .active").dataset.filter,q);
};
document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key==="k"){e.preventDefault();qs("#searchInput").focus()}
  if(e.key==="Escape")qs("#modalBackdrop").classList.remove("open");
});
qs("#modalClose").onclick=()=>qs("#modalBackdrop").classList.remove("open");
qs("#modalBackdrop").onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.classList.remove("open")};
qs("#themeBtn").onclick=()=>document.body.classList.toggle("dark");

const voiceBtn=qs("#voiceBtn"),voicePanel=qs("#voicePanel");
voiceBtn.onclick=()=>{
  voicePanel.classList.add("open");
  if(!("webkitSpeechRecognition" in window||"SpeechRecognition" in window)){qs("#voiceAnswer").textContent="Voice is not supported here. Try the search above.";return}
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
  const recognition=new Rec();recognition.lang="en-GB";recognition.interimResults=false;
  recognition.onstart=()=>{qs("#voicePrompt").textContent="What are you having?"};
  recognition.onresult=e=>{
    const phrase=e.results[0][0].transcript;qs("#voicePrompt").textContent=`“${phrase}”`;
    const p=phrase.toLowerCase();
    if(p.includes("wine")||p.includes("pair"))qs("#voiceAnswer").textContent=p.includes("fish")||p.includes("seafood")?"Try the 2025 San Vincenzo or Sancerre—both have the acidity seafood loves.":"For rich meat, choose Chianti Classico Riserva or Dolcetto d'Alba.";
    else if(p.includes("cocktail")||p.includes("drink"))qs("#voiceAnswer").textContent="Open Cocktails, then choose a serve to see its exact recipe and bar method.";
    else if(p.includes("allerg"))qs("#voiceAnswer").textContent="Open the Food menu and use Dietary needs. All dish allergens are listed in each detail card.";
    else qs("#voiceAnswer").textContent="Try searching for a dish, wine or cocktail, or ask me for a pairing.";
  };
  recognition.onerror=()=>qs("#voiceAnswer").textContent="I couldn't hear that. Tap Ask Enoteca and try again.";
  recognition.start();
};
qs("#voiceClose").onclick=()=>voicePanel.classList.remove("open");

renderWines();renderCocktails();renderFood();renderQuick();
