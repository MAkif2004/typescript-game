---
title: The Game
---
# Inleiding

Dit is een IDD voor Luca Stars game dev studios nieuwste game The Game. De Luca Stars CEO Lennard Fontein heeft ons een opdracht gegeven.
In dit document leggen wij belangrijke informatie vast over The Game. Dit veslag heeft als doel om mensen in te lichten over alle eisen en doelen van het spel. 
Hier wordt verchillende aspecten van de infrasturctuur van het spel behandeld zoals dataopslag, technische en functionele eisen, gebruik van API, gebruiksvriendelijkheid, en beveiligingsmaatregelen van het spel.

# Context en Vereisten

Om een IT-infrastructuur te ontwerpen, moet je twee belangrijke onderdelen beschrijven: de organisatorische context en de vereisten. Volg onderstaande stappen om dit helder en bondig op te stellen:

## Organisatorische Context

**Stap 1: Beschrijf de organisatorische context**

1.  Opdracht en opdrachtgever

    -   De game wordt ontwikkeld als Proof of Concept voor Game Studio Luca Stars.

    -   CEO (Lennard Fontijn) heeft van tevoren minimale opdrachtseisen meegegeven met TheGame. Lennard Fontijn is de maker van de LucaStars game engine. 

2.  Gebruikers en hun rollen

    -   Spelers: Spelen het spel. Spelers lossen puzzels en raadsels op om verder te komen in TheGame.  

    -   Ontwikkelteam: Developer van TheGame. Schrijven code en ontwikkelen het spel.

    -   Docenten & begeleiders: Begeleiden het ontwikkelproces en beoordelen het eindproduct. Docenten geven belangrijke en cruciale feedback voor het ontwikkelen van het spel.
    -   Testers: Door de developer gekozen testers van het spel. Schrijven code en ontwikkelen het spel.

## Technische Context

**Stap 2: Beschrijf de belangrijkste infrastructuur-concepten**

-   Centrale data-opslag: Alle data wordt lokaal opgeslagen. Er is geen motief voor het gebruiken van een database. De player session wordt opgelagen in local storage.

-   API's voor communicatie: Back-end endpoints gebouwd met Express om de frontend met de backend te verbinden. Informatie wordt doorgegeven van frontend naar backend en wederom.

-   Authenticatie en beveiliging: Onze game is heel simpel omdat alles lokaal opgeslagen wordt en omdat er niet wordt gevraagd naar sensitieve data is er geen risico op verlies van gevoelige data.

-   Frontend-componenten: Herbruikbare en modulaire elementen met Web Components om de gebruikersinterface te ondersteunen. Er zijn meerdere verschillende webcomponenten om gebruikersinteracties te verbeteren zoals map- en inventory componenten om TheGame te vereenvoudigen.

-   Data-uitwisseling: Gebruik van de POST en GET API voor real-time communicatie tussen de frontend en backend.

## Vereisten, standaarden, en richtlijnen

**Stap 3: Beschrijf vereisten, standaarden, en richtlijnen**

Bij het ontwerpen van de infrastructuur moet je de vereisten, standaarden, en richtlijnen van de opdrachtgever helder beschrijven. Je moet ze niet alleen noemen, maar ook uitleggen wat hier voor nodig is. Overleg met de product owner over wat hij hier van jullie verwacht. Hier zijn enkele voorbeelden:

### Functionele vereisten

-   Spelers moeten items oppakken en gebruiken.

-   Game moet naadloos spelen zonder gestotter of vast te lopen.

-   Game is toegankelijk via een webbrowser.

### Technische vereisten

-   De API ondersteunt veilige communicatie via HTTPS.

-   Data wordt lokaal opgeslagen in local storage.

-   Foto's van maximaal 200x100 pixels om de optimalisatie van de game te verbeteren.

-   De game moet API-endpoints gebruiken om acties te verwerken.

### Standaarden en richtlijnen

-   Volg industriepraktijken zoals OWASP-beveiligingsrichtlijnen voor veilige API's.

-   Gebruik coding standards voor TypeScript en Node.js, zoals de ESLint-configuratie in de HBO-ICT Knowledgebase.

### Wetten en regelgeving

-   Voldoe aan privacywetten zoals de AVG (GDPR) bij het opslaan van gebruikersdata.

# Infrastructuur

## Inrichting van de infrastructuur

**Stap 4: Beschrijf de inrichting van de infrastructuur**

De infrastructuur voor dit project wordt volledig gehost op de HBO-ICT.Cloud, bestaande uit:

1.  Frontend: Een statisch gehoste webapplicatie.

2.  Backend: Een API-server, draaiend op Express.js.

3.  Database: Een MySQL-server, die door het team wordt ingericht.

Teamgegevens

Vul hieronder de specifieke gegevens in die voor jouw team van toepassing zijn:

-   Frontend URL: https://deesuufooguu39-pb3sed2425.hbo-ict.cloud/

-   Backend URL: https://api.hbo-ict.cloud/

-   Type docs URL: https://deesuufooguu39-b1e31b.dev.hihva.nl/

-   Poorten:
-   PORT=3001
-   DB_PORT=3366

## Communicatie en sequence diagram

**Stap 5: Beschrijf de communicatie tussen de systemen**

![Sequence diagram](/docs/infrastructure-design-document/assets/sequence-diagram.png)

## Beveiliging van de infrastructuur

**Stap 6: Omschrijf hoe de systemen veilig ingericht kunnen worden**

-   HTTPS: website is met HTTPS beveiligd.

-   Lokale opslag: Alle player data wordt lokaal opgeslagen.

-   Environment variables: Er word gebruik gemaakt .env-bestanden om gevoelige gegevens zoals wachtwoorden en API-keys veilig te beheren.

----------------------------------------

# Realiseren

In dit hoofdstuk beschrijf je hoe het project live wordt gezet op de HBO-ICT.Cloud, welke beveiligingsmaatregelen je implementeert, en hoe je omgaat met de inrichting van de database.

## Deployen op de HBO-ICT.Cloud

Ons project wordt automatisch uitgerold naar de HBO-ICT.Cloud omgeving na elke nieuwe commit op de main branch m.b.v een CI/CD-pipeline.
Zo is onze deployment altijd up-to-date, correct, en scheelt het veel tijd omdat wij het niet handmatig hoeven te doen.

Onze pipeline gebruikt `.gitlab-ci.yml` bestanden en heeft het volgende structuur:
```mermaid
graph TD;
    A[Build] --> B[Deploy HIC];
    A --> C[Deploy Pages];
```

Onze pipeline heeft 3 stappen:

**build**:
De api en web applicaties worden gebouwd en ge-checked op stijl/compilatie fouten. Als er een fout is, worden wij op de hoogte gesteld zodat wij het kunnen oplossen.
Ook wordt de documentatie site opgebouwd met onze type definities.

**deploy-hic**:
De dist/web en dist/api folders die zojuist gebouwd zijn worden geüpload naar HBO-ICT.Cloud en de API wordt herstart.

**deploy-pages**:
De dist/docs met onze type docs wordt geüpload naar onze GitLab pages en automatisch gedeployed.

## Beveiligingsmaatregelen

**Stap 8: Omschrijf welke maatregelen je implementeert**

Hoewel HTTPS standaard is geactiveerd op de HBO-ICT.Cloud, zijn aanvullende beveiligingen nodig voor de backend en database, zoals:

-   CORS: Beperk toegang tot de API vanuit specifieke domeinen om ongeautoriseerde toegang te voorkomen.

-   Rate limiting: Voeg beperkingen toe aan het aantal verzoeken per tijdseenheid om misbruik te voorkomen.

-   Environment variables: Gebruik een .env-bestand om gevoelige gegevens zoals databasewachtwoorden en API-sleutels te beheren.

## Database-inrichting

De api slaat speler data op als simpele json bestanden op, met als naam van het bestand de sessie UUID. Hierin wordt alle voortgang
van de speler opgeslagen, zodat ze het spel af kunnen sluiten en later terug kunnen komen.

Er wordt geen andere informatie opgeslagen die persoonlijk identificeerbaar of anders gevoelig is.

## Implementatieplan

**Stap 10: Stel een implementatieplan op met duidelijke stappen**

1.  Backend configureren

2.  Frontend uploaden

3.  Database-inrichting

4.  Beveiliging implementeren

5.  Controle en afronding

Dit hoofdstuk richt zich op een efficiënte en veilige uitrol van de applicatie. Door de stappen systematisch te volgen, zorg je voor een goed functionerende infrastructuur. **Tip:** Raadpleeg de HBO-ICT Knowledgebase voor voorbeelden van configuratie en deployment-methoden.
