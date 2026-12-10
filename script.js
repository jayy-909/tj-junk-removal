var TJ=(function(){
  var FR={"Home":"Accueil","Services & pricing":"Services et tarifs","Book":"Réserver","Ottawa and Gatineau":"Ottawa et Gatineau","Local junk removal, Ottawa and Gatineau":"Enlèvement de rebuts local, Ottawa et Gatineau","Gone":"Parti","today.":"aujourd’hui.","You point, we lift, we haul it away. Fast, friendly and priced up front.":"Vous pointez, on lève, on emporte. Rapide, courtois et prix annoncé d’avance.","Book a pickup":"Réserver un ramassage","See pricing":"Voir les tarifs","Upfront quotes":"Prix annoncé d’avance","You know the price before we lift.":"Vous connaissez le prix avant qu’on soulève quoi que ce soit.","We do the heavy lifting":"On s’occupe du gros travail","You don’t move a thing.":"Vous n’avez rien à déplacer.","Local and new":"Local et nouveau","Your neighbours, not a national call centre.":"Vos voisins, pas un centre d’appels national.","Donate and recycle":"Dons et recyclage","We keep what we can out of the landfill.":"On détourne de l’enfouissement tout ce qu’on peut.","Before and after":"Avant et après","Before: couch, boxes and an old fridge":"Avant : sofa, boîtes et vieux frigo","After: swept clean and ready to use":"Après : balayé et prêt à utiliser","Illustrations for now. Real before and after photos of our jobs will go here.":"Illustrations pour l’instant. Les vraies photos avant et après de nos travaux seront ajoutées ici.","How it works":"Comment ça marche","Tell us what’s going":"Dites-nous ce qui doit partir","Book online, call or text. Photos help.":"Réservez en ligne, appelez ou textez. Les photos aident.","Get your price":"Recevez votre prix","We quote before we lift, so there are no surprises.":"On donne un prix avant de soulever, sans surprise.","We haul it all":"On emporte tout","We load it, sweep up and take it away.":"On charge, on balaie et on emporte.","Where we work":"Où on travaille","Don’t see your neighbourhood? Ask. We cover the surrounding areas too.":"Votre quartier n’est pas listé? Demandez. On dessert aussi les environs.","Ready to clear it out?":"Prêt à faire le ménage?","Book a pickup or get a free estimate":"Réservez un ramassage ou demandez une estimation gratuite","What we take":"Ce qu’on ramasse","Furniture removal":"Enlèvement de meubles","Couches, chairs, tables, dressers, desks, bed frames":"Sofas, chaises, tables, commodes, bureaux, cadres de lit","Appliance removal":"Enlèvement d’électroménagers","Fridges, freezers, washers, dryers, stoves, dishwashers":"Frigos, congélateurs, laveuses, sécheuses, cuisinières, lave-vaisselle","Mattress and box spring removal":"Enlèvement de matelas et de sommiers","Any size, picked up from any floor":"Toutes les tailles, à tous les étages","Yard waste":"Résidus de jardin","Branches, brush, old fencing, play sets":"Branches, broussailles, vieilles clôtures, structures de jeu","Renovation debris":"Débris de rénovation","Drywall, flooring, cabinets, lumber":"Gypse, revêtements de sol, armoires, bois d’œuvre","Garage, basement and attic cleanouts":"Nettoyage de garage, sous-sol et grenier","We sort, load and sweep up":"On trie, on charge et on balaie","Move-out and estate cleanouts":"Déménagements et successions","Whole-home clearing on your schedule":"Vidage complet de la maison selon votre horaire","Electronics and small items":"Électroniques et petits objets","TVs, computers, boxes, bags, odds and ends":"Téléviseurs, ordinateurs, boîtes, sacs et petits articles","Pricing by truck load":"Tarifs selon le chargement","Load":"Chargement","Usually fits":"Contenu typique","From":"À partir de","Minimum":"Minimum","One or two single items, like a chair or a mattress":"Un ou deux articles, comme une chaise ou un matelas","¼ truck":"¼ de camion","A few items, or several bags and boxes":"Quelques articles, ou plusieurs sacs et boîtes","½ truck":"½ camion","A couch plus boxes, or a couple of appliances":"Un sofa et des boîtes, ou deux électroménagers","¾ truck":"¾ de camion","A full room of furniture and boxes":"Une pièce complète de meubles et de boîtes","Full truck":"Camion plein","Garage or basement cleanout, reno debris":"Nettoyage de garage ou de sous-sol, débris de réno","$99":"99 $","$179":"179 $","$299":"299 $","$419":"419 $","$549":"549 $","Prices are before HST. Stairs, very heavy items and hard-to-reach spots can change the price. We confirm the exact price before we start.":"Prix avant TVH. Les escaliers, les objets très lourds et les endroits difficiles d’accès peuvent changer le prix. On confirme le prix exact avant de commencer.","We can’t take:":"On ne peut pas prendre :","paint, chemicals, propane tanks and other hazardous items.":"peinture, produits chimiques, bonbonnes de propane et autres articles dangereux.","Get an exact price":"Obtenez un prix exact","Free estimate":"Estimation gratuite","Name":"Nom","Phone number":"Numéro de téléphone","Email":"Courriel","(optional)":"(facultatif)","Pickup address":"Adresse de ramassage","Type of junk":"Type de rebuts","Furniture":"Meubles","Appliances":"Électroménagers","Mattress":"Matelas","Reno debris":"Débris de réno","Cleanout":"Nettoyage","Other":"Autre","Describe what needs to go":"Décrivez ce qui doit partir","Photos of the items":"Photos des articles","Preferred pickup date":"Date de ramassage souhaitée","I’d like a free estimate first":"Je veux d’abord une estimation gratuite","Send my request":"Envoyer ma demande","Reach us":"Nous joindre","Call or text":"Appelez ou textez","Ottawa, surrounding areas and Gatineau":"Ottawa, environs et Gatineau","Languages":"Langues","Service in French and English":"Service en français et en anglais","Local junk removal in Ottawa, surrounding areas and Gatineau":"Enlèvement de rebuts local à Ottawa, environs et Gatineau"};
  var A={"TJ Junk Removal home":"TJ Junk Removal, accueil","Main":"Principal","Illustration of a cluttered garage":"Illustration d’un garage encombré","Illustration of an empty garage":"Illustration d’un garage vide"};
  var TE={home:"TJ Junk Removal | Ottawa & Gatineau",services:"Services & Pricing | TJ Junk Removal",contact:"Book a Pickup | TJ Junk Removal"};
  var TF={home:"TJ Junk Removal | Ottawa et Gatineau",services:"Services et tarifs | TJ Junk Removal",contact:"Réserver un ramassage | TJ Junk Removal"};
  var lang="en",ents=[],aents=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
  while(n=w.nextNode()){
    var p=n.parentNode;
    if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName)||p.id==="lang"||p.id==="phn")continue;
    var m=n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if(m[2])ents.push({n:n,l:m[1],e:m[2],t:m[3]});
  }
  document.querySelectorAll("[aria-label]").forEach(function(el){aents.push({el:el,e:el.getAttribute("aria-label")});});
  function setTitle(h){if(!TE[h])h="home";document.title=(lang==="fr"?TF:TE)[h];}
  function phText(c){
    if(lang==="fr")return c?c+" photo"+(c>1?"s":"")+" sélectionnée"+(c>1?"s":"")+". Joignez-"+(c>1?"les":"la")+" au courriel qui s’ouvrira, ou textez-"+(c>1?"les":"la")+" au 613-555-0100.":"Votre application de courriel va s’ouvrir. Joignez-y vos photos, ou textez-les au 613-555-0100.";
    return c?c+" photo"+(c>1?"s":"")+" selected. Please attach "+(c>1?"them":"it")+" in the email that opens next, or text "+(c>1?"them":"it")+" to 613-555-0100.":"Your email app will open next. Attach these photos there, or text them to 613-555-0100.";
  }
  function types(f){
    var t=Array.prototype.map.call(f.querySelectorAll("input[name=type]:checked"),function(i){return i.parentNode.textContent.trim();}).join(", ");
    return t||(lang==="fr"?"Non précisé":"Not specified");
  }
  function subj(nm){return (lang==="fr"?"Demande de ramassage de ":"Pickup request from ")+nm;}
  function body(f,d,t){
    var fr=lang==="fr",y=fr?"Oui":"Yes",no=fr?"Non":"No";
    return (fr?"Nom : ":"Name: ")+d.get("name")+(fr?"\nTéléphone : ":"\nPhone: ")+d.get("phone")+(fr?"\nCourriel : ":"\nEmail: ")+(d.get("email")||"n/a")+(fr?"\nAdresse de ramassage : ":"\nPickup address: ")+d.get("address")+(fr?"\nType de rebuts : ":"\nType of junk: ")+t+(fr?"\nDate souhaitée : ":"\nPreferred date: ")+(d.get("date")||(fr?"flexible":"flexible"))+(fr?"\nEstimation gratuite d’abord : ":"\nFree estimate first: ")+(f.est.checked?y:no)+(fr?"\n\nDétails : ":"\n\nDetails: ")+d.get("what")+(fr?"\n\n(Photos jointes ou envoyées par texto)":"\n\n(Photos attached or sent by text)");
  }
  function apply(l){
    lang=l;document.documentElement.lang=l;
    ents.forEach(function(x){x.n.nodeValue=x.l+(l==="fr"&&FR[x.e]?FR[x.e]:x.e)+x.t;});
    aents.forEach(function(x){x.el.setAttribute("aria-label",l==="fr"&&A[x.e]?A[x.e]:x.e);});
    var b=document.getElementById("lang");b.textContent=l==="fr"?"EN":"FR";b.setAttribute("aria-label",l==="fr"?"Switch to English":"Passer au français");
    document.getElementById("phn").textContent=phText(document.getElementById("ph").files.length);
    setTitle((location.hash||"#home").slice(1));
    try{localStorage.setItem("tjlang",l);}catch(e){}
  }
  var saved=null;try{saved=localStorage.getItem("tjlang");}catch(e){}
  document.getElementById("lang").addEventListener("click",function(){apply(lang==="fr"?"en":"fr");});
  if((saved||(/^fr/i.test(navigator.language||"")?"fr":"en"))==="fr")apply("fr");
  return {setTitle:setTitle,phText:phText,types:types,subj:subj,body:body};
})();

(function(){
  var pages=["home","services","contact"],titles={home:"TJ Junk Removal | Ottawa & Gatineau",services:"Services & Pricing | TJ Junk Removal",contact:"Book a Pickup | TJ Junk Removal"};
  function route(){
    var h=(location.hash||"#home").slice(1); if(pages.indexOf(h)<0)h="home";
    pages.forEach(function(p){document.getElementById("p-"+p).classList.toggle("on",p===h);});
    document.querySelectorAll("nav a").forEach(function(a){if(a.getAttribute("data-nav")===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    TJ.setTitle(h); window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",route); route();
  var ph=document.getElementById("ph"),phn=document.getElementById("phn");
  ph.addEventListener("change",function(){
    var n=ph.files.length;
    phn.textContent=TJ.phText(n);
  });
  document.getElementById("bf").addEventListener("submit",function(e){
    e.preventDefault();
    var f=e.target,d=new FormData(f),types=TJ.types(f);
    var body=TJ.body(f,d,types);
    location.href="mailto:hello@tjjunkremoval.ca?subject="+encodeURIComponent(TJ.subj(d.get("name")))+"&body="+encodeURIComponent(body);
  });
})();
