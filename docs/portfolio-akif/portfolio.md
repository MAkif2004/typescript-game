# Voortgangsevaluaties semester 2

#### Naam: Akif

#### Datum voortgangsevaluatie: 18-3-25

In deze voortgangsevaluatie behandel ik de leeruitkomsten uit semester 2.

*Hieronder geef je bij iedere leeruitkomst bewijsstukken waaruit blijkt dat je aan die leeruitkomst gewerkt
hebt. Per leeruitkomst hieronder worden voorbeelden gegeven van wat voor bewijzen je kunt opnemen. Gebruik
passende opmaak om te zorgen dat duidelijk is wat bij elkaar hoort. Geef ieder bewijs een duidelijke
naam/kopje. Als je klaar bent met het toevoegen van jouw eigen werk, dan kun je de toelichting die er stond
verwijderen uit het template. Uiteraard verwijder je ook dit stukje toelichting. Dit bestand geef je zelf een
logische naam en zet je in de map interne-documentatie in je learning journey. In je Scorion-formulier neem je
de URL op naar de locatie van dit bestand in je learning journey.*

De bewijsstukken in dit portfolio zijn er om te bewijzen dat je de leeruitkomst beheerst. Leg per bewijsstuk
uit:

- Wat is het bewijsstuk? (3-4 zinnen)
- Welk onderdeel van de leeruitkomst wil je hiermee bewijzen? (1 zin)
- Welke feedback heb je tot nu toe gekregen (in Scorion)? (Minimaal 1 keer per bewijsstuk, maximaal 3 zinnen
  inclusief wie de feedback heeft gegeven)
- Wat heb je gedaan met de feedback? (3 zinnen)
- Waarom vind je dit een goed bewijs voor deze leeruitkomst voor een
  `in ontwikkeling/op niveau/boven niveau`? (max 3 zinnen)

**Let op:** Het is belangrijker om feedback toe te passen op nieuwe onderdelen van je project, dan om dat éne
onderdeel helemaal perfect te krijgen. Laat in het portfolio dan ook zien dat je relevante kennis op meerdere
plekken hebt toegepast.

**Let op:** Je mag een bewijsstuk voor meerdere leeruitkomsten gebruiken. Neem het bewijs dan bij een
leeruitkomst op en verwijs vanuit de andere leeruitkomst(en) naar dit bewijsstuk. Zorg er wel voor dat je hier
een duidelijke toelichting bij geeft. Alleen een verwijzing naar het bewijsstuk is niet voldoende.

---

### Leeruitkomst 1: Software

> Je ontwerpt, maakt en test een (web)applicatie met een relationele database op basis van requirements en
> acceptatiecriteria. Je maakt, volgens geldende standaarden, gebruik van opmaaktalen en programmacode en past
> daarbij standaardmethodes en algoritmes toe voor het ontwerpen en realiseren van onderhoudbare software. Je
> werkt in een team, houdt technische documentatie bij en beheert het software-ontwikkelproces in GitLab met
> behulp van gangbare samenwerkingsafspraken.

*Bij deze leeruitkomst horen de volgende beroepstaken:*

- *Software Ontwerpen*
- *Software Realiseren*
- *Software Manage & Control*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_software.png)

#### Wat heb ik gedaan en geleerd?

*Hieronder staan voorbeelden van wat voor bewijsstukken je op welke manier kunt opnemen.*

#### Voorbeelden van een Object georiënteerde code die door mij is gemaakt:

1
![OOP](img/oop1.png)

2
![OOP](img/oop1.png)

Dit is de code van de eerste kamer van het spel die ik heb gemaakt.

#### Screenshot van een zelf gemaakte class bovenop de engine van Luca Stars engine

![OOP](img/own-class.png)
Deze class is gemaakt om van elke object (image, karacters, misc) een object te maken. Dat zorgt ervoor dat we
elke object een naam kunnen geven, de bijbehorende afbeelding, de coordinaten en zelfs welke filetype het is,
zoals png, gif.

Ik kreeg feedback hierop van Lennard en Tyscho. Dit is de verzameling van hun feedback:

wat goed gaat:

- Code conventies zitten er duidelijk in.
- Code goed gestructureerd met leuke toevoegingen (bijv. ImageProperty) bovenop de game engine.

Wat kan beter:

- Leesbaarheid: let op nieuwe regels tussen logische blokken (bijv. verschillende ifs), lange condities over
  meerdere regels spreiden, code die over de 110 characters gaat eventueel ook verspreiden over meerdere
  regels. Waar mogelijk eventueel wat inline commentaar om de logische blokken context te geven.
- TSDoc toevoegen aan je functies.

Voor de volgende keer:

- TSDoc toevoegen en dan typedoc uitvoeren.

Je hebt public readonly variabelen gemaakt ipv getters/setters. Je weet uit te leggen wat readonly betekend en
wat het verschil is van beide implementaties. Je kan uitleggen wat extends is en implements betekend. Na mijn
vraag of de functie simple een andere structuur zou kunnen hebben, gaf je zelf al aan dat een switch statement
gebruikt kan worden! Ik wees je nog even op knowledgebase Onderhoudbare code, niet specifiek omdat je code
niet voldeed, maar omdat je dit nog niet gezien had. Neem dit mee en ook je team zodat ze hier rekening mee
houden.

Ik heb aanpassingen gemaakt en denk dat deze versie beter aansluit bij de
verbeterpunten

#### Nieuwe Voorbeelden van een Object georiënteerde code die door mij is gemaakt:

1
![OOP](img/nieuw-oop1.png)
2
![OOP](img/nieuw-oop1.png)

Nieuwe imageproperty
![OOP](img/imageproperty-2.png)

----------------------------

Dit is mijn commit history
![OOP](img/commit-history.png)
Ik ben zelf verantwoordelijk voor het controleren van de merge requests, zoals checken voor merge conflicten,
kijken of de ingeleverde code echt voldoet aan de eisen die wij en Luca Stars stellen.

---

### Leeruitkomst 2: Gebruikersinteractie

> Je verbetert de gebruikersinteractie van je product door UX-standaarden en best practices te gebruiken. Je
> doet elke sprint een TMC-cyclus waarbij je je product met de eindgebruiker test. Je stelt eigen user stories
> op vanuit inzichten uit de test en werkt deze uit in je product. Ondersteunend aan dit proces maak je
> prototypes en bespreek je ontwerpkeuzes met al je stakeholders. Je houdt documentatie bij van het TMC-proces
> en presenteert de verschillende iteraties aan je product owner tijdens de product reviews.

*Bij deze leeruitkomst horen de volgende beroepstaken:*

- *Gebruikersinteractie Analyseren*
- *Gebruikersinteractie Ontwerpen*
- *Gebruikersinteractie Realiseren*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_gebruiksinteractie.png)

#### Wat heb ik gedaan en geleerd?

## TMC Cycli

In deze sectie ga ik mijn tmc cycli opslaan van een zelfgekozen pagina van ons spel The Game gemaakt voor Luca
Stars
bedrijf.

### Cafe Room

Voor onze text-based adventure spel moeten we een beginkamer hebben. Bij ons is dat de café kamer. Ik ben
verantwoordelijk voor het maken van deze kamer. In dit document ga ik tmc cyclussen maken over deze room en
uitbreiden.

### Eerste think-make-check

#### THINK:

Ik en mijn team hebben bedacht om de eerste kamer een cafe kamer te maken. Dus ik ging daarmee aan de slag.
Ik begon te denken wat de kamer nodig heeft om echt als een cafe kamer te voelen. Daarnaast is het ook de
eerste kamer
die aar de spelers geintroduceerd worden, daarom moet het een goede indruk geven.

Voor het cafe dacht ik aan wat ze nodig hebben:

- Koffieapparaat zichtbaar
- koffiekopjes
- borden
- een groot bord met een prijslijst een aanbieding(en)
- potten met willekeurige dingen erin
- vazen met bloemen of plant
- Een barista of barman die duidelijk voor de cafe werkt.

Eisen voor de speler

- De cafe moet geen ingewikkelde puzzels of geheimen hebben die de spelers in de war laten raken.
- Het moet in pixel art gemaakt worden, dat is wat wij met het team voor het hele spel hebben afgesproken
- Het beeld moet overzichtelijk eruit zien. Dus niet te veel objecten op het scherm en karacters, items en
  objecten die
  er wel zijn, moetten helder eruitzien.

Dit is de schets van de cafe kamer die ik snel met pixel art heb gemaakt

![bar-pixel_art.png](img/cafe-room-sketch.PNG)
Na dit begon ik met de MAKE

#### MAKE

Dit is de finale versie
![bar-pixel_art.png](img/bar-pixel_art.png)
Ik had wat details toegevoegd die ik had vergeten in de schets te zetten. zoals de stoelen.

### CHECK

Dit is de verzameling van alle feedback die ik hiervoor heb ontvangen van mijn familie, vrienden en
teamgenoten:

- Pixel art geeft de kamer een retro gevoel, wat goed past bij een text based adventure spel omdat ze vaak aan
  de
  simpelere kant zijn.
- Het is duidelijk wat voor kamer je in bent dankzei de simpele maar duidelijke artstyle
- De point-en-click acties werken soepel zonder bugs

Dit zijn de verbeterpunten die ik heb grkregen

- De artstyle ziet er erg simpel uit, het kan wat meer details hebben. Dit kan gedaan worden door bijvoorbeeld
  gebruik
  te maken van een hogere resolutie of door shading te geven aan objecten
- Het is niet erg duidelijk hoe het spel gespeeld moet worden. Er wordt zo te zien gebruik gemaakt van point
  en klik
  acties om het spel te spelen, maar dat wordt nergens in het spel zelf uitgelegd

### THINK

Met al deze feedback die ik heb ontvangen, ben ik begonnen met mijn tweede think.
Dit zijn de verbeterpunten die ik heb verzameld in her kort

- Resolutie verhogen naar 200x100
- Spel duidelijker maken door de art meer overzichtelijk te maken die soort van een "klik op mij" gevoel
  geeft. Ik ben
  zelf wel in de mening dat het beter is als er niet te veel handholding is in het spel, dus ik ga niet veel
  uitleg
  bieden voor deze kamer.
- Meer details toevoegen
- beter design barista karacter maken

Ik ben dus begonnen met deze verbeteringen, Dit is de schets waar ik uiteindelijk op ben uitgekomen.
![Barista sketch](img/sketch-barista-npc.PNG)

### MAKE

![Barista sketch](img/bg.png)
![Barista sketch](img/cafe-table.png)

### CHECK

Hiervoor kreeg ik feedback van medestudenten

Wat goed gaat:

- Website ziet er overzichtelijk en duidelijk uit voor de gebruiker
- De point en klik acties werken goed
- Veel dialoogopties met de barista wat hem meer levend gevoel heeft

Wat beter kan:

- Het is niet heel duidelijk hoe je het moet spelen fo wat je moet doen, daarom zou het mooi zijn als je
  bijvoorbeeld een text hebt in de kamer met een monoloog.

---

### Leeruitkomst 3: Infrastructuur

> Je ontwerpt en realiseert een nieuwe infrastructuur op basis van de behoeften van de gebruiker. Je
> beschrijft welke informatie nodig is om deze infrastructuur goed op te zetten, en legt de relevantie hiervan
> uit. Je hebt de infrastructuur, zowel het geheel, de individuele componenten én de bijbehorende
> communicatieprotocollen, volledig en correct beschreven in bijbehorende documentatie, inclusief
> testprotocollen. Je hebt de infrastructuur gerealiseerd en getest, zowel op functionaliteit als veiligheid.

*Bij deze leeruitkomst horen de volgende beroepstaken:*

- *Infrastructuur Ontwerpen*
- *Infrastructuur Realiseren*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_infrastructuur.png)

#### Wat heb ik gedaan en geleerd?

---
title: The Game
---

# Inleiding

Dit is een IDD voor Luca Stars game dev studios nieuwste game The Game. De Luca Stars CEO Lennard Fontein
heeft ons een opdracht gegeven.
In dit document leggen wij belangrijke informatie vast over The Game. Dit veslag heeft als doel om mensen in
te lichten over alle eisen en doelen van het spel.
Hier wordt verchillende aspecten van de infrasturctuur van het spel behandeld zoals dataopslag, technische en
functionele eisen, gebruik van API, gebruiksvriendelijkheid, en beveiligingsmaatregelen van het spel.

# Context en Vereisten

Om een IT-infrastructuur te ontwerpen, moet je twee belangrijke onderdelen beschrijven: de organisatorische
context en de vereisten. Volg onderstaande stappen om dit helder en bondig op te stellen:

## Organisatorische Context

**Stap 1: Beschrijf de organisatorische context**

1. Opdracht en opdrachtgever

    - De game wordt ontwikkeld als Proof of Concept voor Game Studio Luca Stars.

    - CEO (Lennard Fontijn) heeft van tevoren minimale opdrachtseisen meegegeven met TheGame. Lennard Fontijn
      is de maker van de LucaStars game engine.

2. Gebruikers en hun rollen

    - Spelers: Spelen het spel. Spelers lossen puzzels en raadsels op om verder te komen in TheGame.

    - Ontwikkelteam: Developer van TheGame. Schrijven code en ontwikkelen het spel.

    - Docenten & begeleiders: Begeleiden het ontwikkelproces en beoordelen het eindproduct. Docenten geven
      belangrijke en cruciale feedback voor het ontwikkelen van het spel.
    - Testers: Door de developer gekozen testers van het spel. Schrijven code en ontwikkelen het spel.

## Technische Context

**Stap 2: Beschrijf de belangrijkste infrastructuur-concepten**

- Centrale data-opslag: Alle data wordt lokaal opgeslagen. Er is geen motief voor het gebruiken van een
  database. De player session wordt opgelagen in local storage.

- API's voor communicatie: Back-end endpoints gebouwd met Express om de frontend met de backend te verbinden.
  Informatie wordt doorgegeven van frontend naar backend en wederom.

- Authenticatie en beveiliging: Onze game is heel simpel omdat alles lokaal opgeslagen wordt en omdat er niet
  wordt gevraagd naar sensitieve data is er geen risico op verlies van gevoelige data.

- Frontend-componenten: Herbruikbare en modulaire elementen met Web Components om de gebruikersinterface te
  ondersteunen. Er zijn meerdere verschillende webcomponenten om gebruikersinteracties te verbeteren zoals
  map- en inventory componenten om TheGame te vereenvoudigen.

- Data-uitwisseling: Gebruik van de POST en GET API voor real-time communicatie tussen de frontend en backend.

## Vereisten, standaarden, en richtlijnen

**Stap 3: Beschrijf vereisten, standaarden, en richtlijnen**

Bij het ontwerpen van de infrastructuur moet je de vereisten, standaarden, en richtlijnen van de opdrachtgever
helder beschrijven. Je moet ze niet alleen noemen, maar ook uitleggen wat hier voor nodig is. Overleg met de
product owner over wat hij hier van jullie verwacht. Hier zijn enkele voorbeelden:

### Functionele vereisten

- Spelers moeten items oppakken en gebruiken.

- Game moet naadloos spelen zonder gestotter of vast te lopen.

- Game is toegankelijk via een webbrowser.

### Technische vereisten

- De API ondersteunt veilige communicatie via HTTPS.

- Data wordt lokaal opgeslagen in local storage.

- Foto's van maximaal 200x100 pixels om de optimalisatie van de game te verbeteren.

- De game moet API-endpoints gebruiken om acties te verwerken.

### Standaarden en richtlijnen

- Volg industriepraktijken zoals OWASP-beveiligingsrichtlijnen voor veilige API's.

- Gebruik coding standards voor TypeScript en Node.js, zoals de ESLint-configuratie in de HBO-ICT
  Knowledgebase.

### Wetten en regelgeving

- Voldoe aan privacywetten zoals de AVG (GDPR) bij het opslaan van gebruikersdata.

# Infrastructuur

## Inrichting van de infrastructuur

**Stap 4: Beschrijf de inrichting van de infrastructuur**

De infrastructuur voor dit project wordt volledig gehost op de HBO-ICT.Cloud, bestaande uit:

1. Frontend: Een statisch gehoste webapplicatie.

2. Backend: Een API-server, draaiend op Express.js.

3. Database: Een MySQL-server, die door het team wordt ingericht.

Teamgegevens

Vul hieronder de specifieke gegevens in die voor jouw team van toepassing zijn:

- Frontend URL: [\<URL van team\>](https://deesuufooguu39-pb3sed2425.hbo-ict.cloud/)

- Backend URL: [\<URL van API-server\>](https://api.hbo-ict.cloud)

- MySQL-server: [\<Serveradres\>](db.hbo-ict.cloud:3366)

- Poorten:
- PORT=3001
- DB_PORT=3366

## Communicatie en sequence diagram

**Stap 5: Beschrijf de communicatie tussen de systemen**

![Sequence diagram](/docs/infrastructure-design-document/assets/sequence-diagram.png)

## Beveiliging van de infrastructuur

**Stap 6: Omschrijf hoe de systemen veilig ingericht kunnen worden**

- HTTPS: website is met HTTPS beveiligd.

- Lokale opslag: Alle player data wordt lokaal opgeslagen.

- Environment variables: Er word gebruik gemaakt .env-bestanden om gevoelige gegevens zoals wachtwoorden en
  API-keys veilig te beheren.

----------------------------------------

# Realiseren

In dit hoofdstuk beschrijf je hoe het project live wordt gezet op de HBO-ICT.Cloud, welke
beveiligingsmaatregelen je implementeert, en hoe je omgaat met de inrichting van de database.

## Deployen op de HBO-ICT.Cloud

**Stap 7: Omschrijf hoe je het project uitrolt op de HBO-ICT.Cloud en welke methode je gebruikt:**

1. CI/CD-pipeline\
   Als je een CI/CD-pipeline gebruikt:

    - Beschrijf hoe de pipeline is opgezet:

        - Automatisch bouwen van frontend en backend.

        - Deployen naar de HBO-ICT.Cloud.

    - Vermeld configuraties, zoals een .gitlab-ci.yml-bestand of andere pipelines.

2. Handmatige deployment (FTP)\
   Als je handmatig deployt:

    - Frontend: Bouw de frontend (bijvoorbeeld met npm run build) en upload de bestanden naar de cloud.

    - Backend: Upload de backend-code naar de HBO-ICT.Cloud en configureer deze met de benodigde
      .env-variabelen.

    - Controleer de verbindingen: Zorg ervoor dat de frontend, backend, en database correct samenwerken.

## Beveiligingsmaatregelen

**Stap 8: Omschrijf welke maatregelen je implementeert**

Hoewel HTTPS standaard is geactiveerd op de HBO-ICT.Cloud, zijn aanvullende beveiligingen nodig voor de
backend en database, zoals:

- CORS: Beperk toegang tot de API vanuit specifieke domeinen om ongeautoriseerde toegang te voorkomen.

- Rate limiting: Voeg beperkingen toe aan het aantal verzoeken per tijdseenheid om misbruik te voorkomen.

- Environment variables: Gebruik een .env-bestand om gevoelige gegevens zoals databasewachtwoorden en
  API-sleutels te beheren.

## Database-inrichting

**Stap 9: Omschrijf welke gegevens je opslaat in de database en waarom, met aandacht voor "privacy by design":
**

- Data per tabel:

    - Gegevens: Welke gegevens sla je op? Voeg een ERD toe.

    - Waarom: Waarom heb je deze gegevens nodig?

- Privacy by design:

    - Minimaliseer opgeslagen data: sla alleen op wat nodig is voor de functionaliteit.

    - Gebruik versleuteling (bijv. hashing voor wachtwoorden).

    - Zorg dat gevoelige gegevens niet toegankelijk zijn zonder authenticatie.

## Implementatieplan

**Stap 10: Stel een implementatieplan op met duidelijke stappen**

1. Backend configureren

2. Frontend uploaden

3. Database-inrichting

4. Beveiliging implementeren

5. Controle en afronding

Dit hoofdstuk richt zich op een efficiënte en veilige uitrol van de applicatie. Door de stappen systematisch
te volgen, zorg je voor een goed functionerende infrastructuur. **Tip:** Raadpleeg de HBO-ICT Knowledgebase
voor voorbeelden van configuratie en deployment-methoden.

---

### Leeruitkomst 4: Organisatieprocessen

> Je kunt een (bedrijfs)proces analyseren en in kaart brengen met Business Process Model and Notation (BPMN).
> Daarnaast beschrijf je de functionaliteiten van de bij het proces behorende applicatie in de vorm van een
> Use
> Case Diagram. Deze procesbeschrijvingen en diagrammen gebruik je om bestaande requirements, user stories en
> bijbehorende acceptatiecriteria van de applicatie aan te scherpen of nieuwe toe te voegen. De keuzes die je
> gemaakt hebt kun je toelichten aan verschillende
> stakeholders.

*Bij deze leeruitkomst horen de volgende beroepstaken:*

- *Analyseren*
- *Ontwerpen*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_organisatieprocessen.png)

#### Wat heb ik gedaan en geleerd?

Ik heb helaas niet genoeg gegevens om deze sectie te maken. Ik ga mijn best doen om dit te verbeteren volgend
portfolio

---

### Leeruitkomst 5: Persoonlijk Leiderschap

> Je reflecteert op je gedrag en het effect daarvan op anderen binnen een team. Je neemt verantwoordelijkheid
> voor je rol in de samenwerking en betrekt je team actief bij je persoonlijke ontwikkeling door open te staan
> voor feedback. Je herkent en benoemt je sterke punten en ontwikkelpunten. Op basis van deze inzichten
> ontwikkel je een realistisch beeld van je functioneren als professional ter ondersteuning van je oriëntatie
> op
> de arbeidsmarkt.

*Bij deze leeruitkomst hoort de volgende professional skill:*

- *Persoonlijk Leiderschap*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_persoonlijk_leiderschap.png)

#### Wat heb ik gedaan en geleerd?

## Wat ging goed

Ik heb geleerd hoe ik beter met mijn team moet communiceren en zelfstandig werken waar nodig is. Ik heb ook
meer kennis opgepakt van de code die we hebben gekregen door elk stuk van de code te analyzeren.
Daarnaast voel ik mezelf meer als een software engineer dan een software developer. Daarmee bedoel ik dat ik
niet alleen denk aan het ontwikkelen van software, maar ook denk aan alle dingen die moeten gemaakt worden
voordat je aan het coderen begint. Paar voorbeelden zijn:

- Wireframes maken voordat ik begin met het realiseren van het designen
- Feedback vragen voor verbeteringen van de gebruiksinteractie
- Game-flow en story bedenken samen met mijn team voordat we beginnen met het coderen

## Wat kon beter

Bij het begin hadden we veel plannen en ambitie om ons spelidee tot stand te brengen, maar later viel veel
dingen tegen. Als we het over mij hebben, dan vind ik dat ik zelf vaker een oplossing moest vinden wanneer we
problemen hadden zoals wanneer sommige mensen in onze team niet aanwezig zijn en niet reageren, dat ik zelf
ook snel een oplossing zoek, zoals vragen om online aanwezig te zijn of buiten school te werken aan
opdrachten.

## Hoe ga ik dit verboten

Ik ga dit verbeteren door beter te communiceren met mijn teamgenoten. Dit dat ik mogelijk maken door in elke
sprint meer duidelijk uit te leggen wat ik wil en wat ik verwacht van anderen.

---

### Leeruitkomst 6: Doelgericht Interacteren

> Je communiceert zowel schriftelijk als mondeling op professionele wijze met belanghebbenden, en stemt
> behoeften en verwachtingen op elkaar af. Je presenteert verkregen resultaten en je aanbevelingen op
> professionele wijze volgens de daarvoor geldende kwaliteitsnormen. Je werkt bewust samen met je team,
> volgens
> de HvA HBO-ICT Agile/Scrum-methodiek en de daarbij behorende waarden, waarbij je verantwoordelijkheid neemt
> voor jouw deel in de samenwerking.

*Bij deze leeruitkomst hoort de volgende professional skill:*

- *Doelgericht Interacteren*

#### Hoe sta ik ervoor?

![Evaluatievoortgang](img/beroepstaak_doelgericht_interacteren.png)

#### Wat heb ik gedaan en geleerd?

Wij gebruiken vooral discord om te communiceren wanneer wij niet fysiek op school zijn.

![Evaluatievoortgang](img/discord-screenshot.png)

Samenwerkingscontract link:
https://gitlab.fdmci.hva.nl/propedeuse-hbo-ict/onderwijs/student-projecten/2024-2025/out-d-gd-se/blok-3/deesuufooguu39/-/blob/main/docs/samenwerkingscontract.md?ref_type=heads

### Leeruitkomst 7: Onderzoekend Probleemoplossen

> Je onderzoekt mogelijke oplossingen voor een probleem of behoefte binnen je project. Je gebruikt betrouwbare
> bronnen om je keuzes te onderbouwen, stemt af met belanghebbenden en test de effectiviteit van de
> oplossingen
> door veldonderzoek uit te voeren, bijvoorbeeld aan de hand van gebruikersonderzoek of interviews. Je
> gebruikt
> de resultaten van je veldonderzoek en de feedback van belanghebbenden om je product te verbeteren. Je
> presenteert de onderzoeksresultaten helder en gestructureerd aan de hand van een gegeven format.

*Bij deze leeruitkomst hoort de volgende professional skill:*

- *Onderzoekend probleemoplossen*

#### Hoe sta ik ervoor?

*Plak hier de markdown-code uit
de [voortgangsevaluator op de knowledgebase](https://knowledgebase.hbo-ict-hva.nl/3_onderwijs/algemeen/voortgangsevaluator/).*

#### Wat heb ik gedaan en geleerd?

*Hieronder staan voorbeelden van wat voor bewijsstukken je op welke manier kunt opnemen.*

| Bewijs                                                                                                                                           | Wat schrijf je erbij                                                                                                                                                                                                                   |
|--------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Feedback van docent/studentmentor/medestudent op hoe je het onderzoek voor een bepaald probleem aanpakt, afstemt en (de resultaten) communiceert | Geef aan wat je met die feedback hebt gedaan en geef een URL naar de precieze plek in jouw documentatie die die verbetering illustreert. Indien je op de betreffende verbetering weer feedback ontvangen hebt, dan neem je dit ook op. |

---

### Leeruitkomst 8: Toekomstgericht Organiseren

> Je brengt de doelen, betrokkenen en aandachtspunten van de opdracht in kaart en past de opgedane kennis toe
> in het project. Hierbij volg je de afgesproken kwaliteitsnormen en bespreek je regelmatig risico’s en kansen
> met belanghebbenden. Je beschrijft welke ethische en/of maatschappelijke normen en waarden van belang zijn
> bij
> je keuzes. Je verdeelt de opdracht in haalbare deeltaken en plant deze in de beschikbare tijd

*Bij deze leeruitkomst hoort de volgende professional skill:*

- *Toekomstgericht Organiseren*

#### Hoe sta ik ervoor?

*Plak hier de markdown-code uit
de [voortgangsevaluator op de knowledgebase](https://knowledgebase.hbo-ict-hva.nl/3_onderwijs/algemeen/voortgangsevaluator/).*

#### Wat heb ik gedaan en geleerd?

*Hieronder staan voorbeelden van wat voor bewijsstukken je op welke manier kunt opnemen.*

| Bewijs                                                                                                         | Wat schrijf je erbij                                                                                                                                                                                                                   |
|----------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Feedback van docent/studentmentor/medestudent op hoe je Toekomstgericht Organiseren toepast binnen de opdracht | Geef aan wat je met die feedback hebt gedaan en geef een URL naar de precieze plek in jouw documentatie die die verbetering illustreert. Indien je op de betreffende verbetering weer feedback ontvangen hebt, dan neem je dit ook op. |
