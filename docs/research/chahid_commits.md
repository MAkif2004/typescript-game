Onderzoek commit.


Ik heb onderzoek gedaan naar hoe wij (als heel team) onze commits beter kunnen annoteren.



Xavier heeft mij verteld over conventional commits. 
Ik heb onderzoek gedaan naar wat conventional commits zijn en ik heb geleerd dat je zoals bij code ook met commit messages aan bepaalde conventies kan houden.
Wat ik hieruit heb gekregen is dat we met 3 soorten structurele elementen gaan werken. Feats, Doc en Fixes. Daaronder schrijven we een Desc (korte uitleg over feat, doc of fix).


Hieronder is een voorbeeld.

feat: Finished map-component.

desc: Added a working map component that displays the current player location.


Bron: 
https://www.conventionalcommits.org/en/v1.0.0/#summary


Wij hebben hier een week aan gehouden en ik zie positieve effects. Niet alleen is onze commit log minder rommelig, maar zijn merge requests veel makkelijker te begrijpen en zijn peer reviews makkelijker om te geven.
Mijn team wende snel aan de nieuwe conventies van commits. Dit is iets wat ik zeker mee ga nemen naar mijn volgende project.



Ik ben verder na gaan denken over hoe ik onze annonaties nog meer kan verbeteren.
Tijdens mijn stageperiode in mijn vorige opleiding hadden wij in github moeten werken en voor elke merge request hadden wij een template met een checklist. Er word pas naar je merge request gekeken als je alles in de checklist hebt afgevinkt.

Waar ik wel bang voor ben is dat dit te moeizaam gaat zijn voor mij en mijn team. Vooral omdat dit de laatste week is.

Ik heb inspiratie genomen van mijn oude stageplek en heb onze template op die van hun gebaseerd.

Ik heb ook online gezocht naar een publieke template waar ik inspiratie van kan nemen.

Bron: 
https://lomana.medium.com/gitlab-merge-request-template-3c055dc7ef9b
Stage (financieel systeem)


Title:

Description:

Related Userstory:

Change Size:

- [ ] less than 200 lines
- [ ] Above 200 lines

Change Type:
(You can choose multiple options)
- [ ] Fix
- [ ] Feat
- [ ] Documentation
- [ ] Other

Merge request checklist
- [ ] I've checked for any redundant or duplicate code.
- [ ] I've removed any debugging code (such as console.log()).
- [ ] I've pulled from the main branch before pushing to locally resolve any merge conflicts.


Ik heb de template zo kort en makkelijk te begrijpen mogelijk gemaakt. Ik geloof dat det er voor zorgt dat dit voor meer orde zorgt en dat merge request niet meer als een hele puzzel gaat voelen.

Ik ga dit bespreken en implementeren samen met mijn team om te kijken of wij hiervan proviteren.

