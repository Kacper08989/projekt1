// Ustalone hasło do dodawania wpisów
const POPRAWNE_HASLO = "admin123";

// Funkcja do logowania
function zaloguj() {
    const wpisaneHaslo = document.getElementById("haslo").value;
    const komunikatBledu = document.getElementById("blad-logowania");

    if (wpisaneHaslo === POPRAWNE_HASLO) {
        // Ukryj panel logowania i pokaż formularz dodawania wpisów
        document.getElementById("panel-logowania").style.display = "none";
        document.getElementById("panel-dodawania").style.display = "block";
        komunikatBledu.style.display = "none";
    } else {
        // Pokaż błąd przy złym haśle
        komunikatBledu.style.display = "block";
    }
}

// Funkcja do dodawania nowego wpisu na bloga
function dodajWpis() {
    const tytul = document.getElementById("tytul-wpisu").value.trim();
    const tresc = document.getElementById("tresc-wpisu").value.trim();

    if (tytul === "" || tresc === "") {
        alert("Uzupełnij zarówno tytuł, jak i treść wpisu!");
        return;
    }

    const listaWpisow = document.getElementById("lista-wpisow");
    const data = new Date().toLocaleDateString("pl-PL");

    // Tworzenie nowego elementu artykułu
    const nowyWpis = document.createElement("article");
    nowyWpis.style.borderBottom = "1px solid #ccc";
    nowyWpis.style.paddingBottom = "10px";
    nowyWpis.style.marginBottom = "10px";

    nowyWpis.innerHTML = `
        <h4>${tytul} <small style="color: gray;">(${data})</small></h4>
        <p>${tresc}</p>
    `;

    // Dodanie wpisu na górę listy (zaraz pod nagłówkiem h3)
    const naglowekSekcji = listaWpisow.querySelector("h3");
    naglowekSekcji.insertAdjacentElement("afterend", nowyWpis);

    // Wyczyszczenie pól formularza po dodaniu
    document.getElementById("tytul-wpisu").value = "";
    document.getElementById("tresc-wpisu").value = "";
}

// Funkcja obsługująca generator tekstu (jeśli jeszcze jej nie masz w main.js)
function generuj() {
    const tekst = document.getElementById("tekst").value;
    const czcionka = document.getElementById("czcionka").value;
    const rozmiar = document.getElementById("rozmiar").value;
    const kolor = document.getElementById("kolor").value;
    const tlo = document.getElementById("tlo").value;
    const pogrubienie = document.getElementById("pogrubienie").checked ? "bold" : "normal";
    const kursywa = document.getElementById("kursywa").checked ? "italic" : "normal";
    const podkreslenie = document.getElementById("podkreslenie").checked ? "underline" : "none";
    const wyrownanie = document.getElementById("wyrownanie").value;

    const wynik = document.getElementById("wynik");
    wynik.textContent = tekst;
    wynik.style.fontFamily = czcionka;
    wynik.style.fontSize = rozmiar;
    wynik.style.color = kolor;
    wynik.style.backgroundColor = tlo;
    wynik.style.fontWeight = pogrubienie;
    wynik.style.fontStyle = kursywa;
    wynik.style.textDecoration = podkreslenie;
    wynik.style.textAlign = wyrownanie;

    document.getElementById("kodHTML").value = wynik.outerHTML;
}