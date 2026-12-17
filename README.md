# Nissebandens Julekalender 🎄

En interaktiv julekalender med 24 nummererede låger, små nisseopgaver og julegåder bygget med HTML, CSS og ren JavaScript.

👉 **[Åbn julekalenderen her]([https://github.io](https://henningklemme-code.github.io/julekalender/)**

## Funktioner
* **24 interaktive låger:** Hver låge åbner en popup-besked med en ny julegåde, hilsen eller nisseopgave.
* **Datostyring:** I december måned kan lågerne først åbnes på den pågældende dato. Uden for december er alle låger åbne til test og hygge.
* **Automatisk lagring:** Browseren husker hvilke låger, du allerede har åbnet (`localStorage`), og viser et flueben (✓) samt en samlet status (`0/24 låger åbnet`). Nulstilles automatisk i januar.
* **Responsivt design:** Lågernes placering skalerer automatisk i forhold til baggrundsbilledet.

## Filer i projektet
* `index.html` – Sidens opbygning og popup-vindue (`<dialog>`).
* `style.css` – Layout, placering af flueben og visuelt udtryk.
* `calendar.js` – Logik til låger, dato-tjek, popup-beskeder og lagring i browseren.
* `nissebanden_bagrund.jpg` & `nissebanden_låge.jpg` – Grafik til kalender og popup.
