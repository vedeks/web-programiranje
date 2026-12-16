
# Projekat 1 – Web programiranje

## Podaci o studentu

- Student: Vedad Beganović
- Predmet: Web programiranje
- Ustanova: Internacionalna poslovno-informaciona akademija Tuzla
- Projekat: 1

## Opis projekta

Projekat predstavlja unaprijeđenu verziju web stranice
IPI Akademije. Izvršena je modernizacija dizajna,
navigacije i korisničkog interfejsa te su dodane
interaktivne studentske aktivnosti.

Cilj projekta je primjena znanja iz HTML-a, CSS-a
i JavaScripta stečenog tokom auditornih i
laboratorijskih vježbi.

## Korištene tehnologije

- HTML5
- CSS3
- JavaScript
- Canvas API
- LocalStorage
- html2canvas
- jsPDF
- Git i GitHub
- Visual Studio Code

## Pokretanje projekta

1. Preuzeti ili klonirati GitHub repozitorij.
2. Otvoriti repozitorij u Visual Studio Code-u.
3. Instalirati ekstenziju Live Server.
4. Otvoriti folder projekt-01.
5. Desnim klikom na index.html odabrati
   Open with Live Server.
6. Stranica će se otvoriti u web pregledniku.

Za učitavanje vanjskih JavaScript biblioteka
potrebna je internetska konekcija.

## Funkcionalnosti

### Interaktivni Whiteboard

- Crtanje pomoću Canvas API-ja.
- Promjena boje i debljine četke.
- Brisanje dijelova crteža.
- Čišćenje cijele ploče.
- Spremanje crteža kao PNG slike.
- Spremanje crteža kao PDF dokumenta.
- Priprema e-mail poruke.

### Vision Board

- Dodavanje ljepljivih bilješki.
- Dodavanje slika i motivacijskih citata.
- Uređivanje i pomjeranje elemenata.
- Pojedinačno brisanje elemenata.
- Spremanje sadržaja pomoću LocalStorage-a.
- Čišćenje ploče.
- Izvoz sadržaja u PDF.
- Priprema e-mail poruke sa tekstualnim sadržajem.

### Kanban Board

- Dodavanje novih zadataka.
- Organizacija zadataka u tri kolone:
  To Do, In Progress i Done.
- Premještanje zadataka pomoću Drag and Drop metode.
- Modalni prozori za dodavanje i čišćenje zadataka.
- Spremanje ploče kao slike i PDF dokumenta.
- Priprema e-mail poruke sa zadacima.

### Bingo Challenge

- Tabela sa 25 polja.
- Pravila studentske igre.
- Prilagođen izgled tabele.
- Spremanje sadržaja u PDF putem opcije za štampanje.

### Studentski kviz

- Pet pitanja iz oblasti HTML-a.
- Pitanja sa jednim ili više tačnih odgovora.
- Automatska provjera odgovora.
- Prikaz ostvarenog rezultata.
- Mogućnost ponavljanja kviza.

### Kontakt forma

- Unos imena i prezimena.
- Unos e-mail adrese.
- Unos predmeta i sadržaja poruke.
- Validacija obaveznih polja.
- Priprema poruke pomoću mailto metode.

## Interaktivni akvarijum

Akvarijum omogućava korisnicima kreiranje i uređivanje
vlastitog podvodnog svijeta.

Funkcionalnosti:
- Dodavanje pet različitih vrsta riba.
- Dodavanje četiri vrste dekoracija.
- Povlačenje, premještanje i brisanje elemenata.
- Promjena boje vode.
- Izvoz akvarijuma u PNG i PDF format.
- Slanje putem e-maila korištenjem mailto metode.

Dodatne funkcionalnosti:
- Podjela akvarijuma na tri zone staništa.
- Animacija plivanja i mjehurića.
- Hranjenje riba.
- Čuvanje akvarijuma pomoću localStorage.
- Brojač riba i dekoracija.

Tehnologije: HTML, CSS, JavaScript i Canvas API.

Grafički resursi: ilustracije riba i dekoracija
programski su nacrtane pomoću Canvas API-ja,
bez korištenja vanjskih slika.

## Navigacija i integracija

Sve aktivnosti dostupne su putem padajućeg menija
Student Fun Zone i interaktivnih kartica.

Aktivnosti se učitavaju unutar postojeće stranice
IPI Akademije pomoću iframe elementa i JavaScripta,
bez otvaranja zasebnog taba.

## Dizajn

Originalni izgled stranice je moderniziran.
Korištena je plavo-bijela paleta boja, prilagođena
vizuelnom identitetu IPI Akademije.

Dodane su kartice, zaobljeni rubovi, sjene,
hover efekti i responzivni raspored elemenata.

## PDF i e-mail funkcionalnosti

Za generisanje PDF dokumenata korištene su
biblioteke jsPDF i html2canvas.

Za pripremu e-mail poruka korištena je mailto
metoda uz modalne prozore za unos adrese primaoca.

Mailto metoda otvara korisnikovu aplikaciju za
e-mail. PDF dokumenti i slike prilažu se ručno,
jer mailto ne podržava automatsko dodavanje priloga.

## Zaključak

Tokom izrade projekta primijenjeni su koncepti
manipulacije DOM-om, rukovanja događajima,
lokalne pohrane podataka, responzivnog dizajna
i rada sa JavaScript bibliotekama.

Razvoj projekta praćen je kroz više Git commitova
koji predstavljaju pojedinačne faze izrade.
