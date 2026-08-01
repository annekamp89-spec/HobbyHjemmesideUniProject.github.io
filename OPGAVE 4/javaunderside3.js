
let imgs = [
    { imagepath: "billeder/MontVallon.jpg", desc: "Mont Vallon", land: "Frankrig", højde: "2.952 meter"},
    { imagepath: "billeder/Zermatt.jpg", desc: "Zermatt", land: "Schweiz", højde: "4.478 meter" },
    { imagepath: "billeder/GrandTeton.avif", desc: "Grand Teton", land: "Wyoming", højde: "4.197 meter" },
    { imagepath: "billeder/Whistler.jpg", desc: "Whistler", land: "Canada", højde: "2.181 meter" },
    { imagepath: "billeder/Niseko.jpg", desc: "Niseko", land: "Japan", højde: "1.308 meter" },
    { imagepath: "billeder/ValGardena.jpg", desc: "Val Gardena", land: "Italien", højde: "3.152 meter" },
    { imagepath: "billeder/Hakuba.jpg", desc: "Hakuba", land: "Japan", højde: "1.831 meter" },
    { imagepath: "billeder/MontBlanc.jpg", desc: "Mont Blanc", land: "Frankrig", højde: "4.810 meter" },
    { imagepath: "billeder/Valluga.jpg", desc: "Valluga", land: "Østrig", højde: "2.811 meter" },
    { imagepath: "billeder/CopenHill.jpg", desc: "CopenHill", land: "Danmark", højde: "85 meter" },
];

let pictures = document.getElementById("pictures"); //Her har jeg hentet div'en "pictures" og gemt den i variablen "pictures"

for (let img of imgs) { //Forløkke til at gå igennem hvert objekt i min imgs-liste 
    let path = img.imagepath; //En variable for billedets sti 

    let nyDiv = document.createElement('div'); //Opretter en ny div i hukommelsen
    nyDiv.classList.add('picture'); //tilføjer klassen "picture", så jeg kan style den i CSS

    let nytBillede = document.createElement("img"); //Her laver jeg billeder 
    nytBillede.setAttribute("src", path); //Her fortæller jeg hvor den ligger og henviser til variablen path
    nytBillede.setAttribute("alt", img.desc); //Her er tekst til billedet, hvor jeg henviser til desc i variablen imgs

    //Tekstfelter til property'ene 
    // Note: "$" er med til at tilføje værdien img.land
    let beskrivelse = document.createElement('h3'); //Navnet på bjerget sættes som h3
    beskrivelse.innerText = img.desc; //innerText indsætter ren tekst 

    let land = document.createElement('p'); // et <p> til landet 
    land.innerHTML = `<strong>Land:</strong> ${img.land}`; //innerHTML kan indeholde HTML-tags f.eks. <strong> for at gøre teksten fed

    let hoejde = document.createElement('p'); // et <p> til højden
    hoejde.innerHTML = `<strong>Højde:</strong> ${img.højde}`; //innerHTML kan indeholde HTML-tags f.eks. <strong> for at gøre teksten fed

    // Tilføjer elementerne i rækkefølge 
    nyDiv.appendChild(nytBillede); //Bruger appendChild til at tilføje et element som child til et andet HTML-element
    nyDiv.appendChild(beskrivelse);
    nyDiv.appendChild(land);
    nyDiv.appendChild(hoejde);

    pictures.appendChild(nyDiv);
}
pictures.addEventListener("click", () => { //Tilføjer event-listener "click" så baggrunden skifter farve 
    document.body.classList.toggle("skift");
});

let overskrift = document.querySelector("h1") //Finder elementet h1 og gemmer i variablen overskrift 

overskrift.addEventListener("mouseover", () => { //tilføjer event-listener mouseover, så man kan lave en form for hover effekt
    overskrift.classList.add ("stor");
});
overskrift.addEventListener("mouseout", () => { //Tilføjer event-listener mouseout, så jeg afslutter hover effekten
    overskrift.classList.remove ("stor");
});