import type { CharacterEntry } from "./vanneaher";

export const vraska = {
  name: "Vraska",
  title: "Lekarka co łaska",
  race: "Goblin",
  characterClass: "Uzdrowicielka",
  description: [
    "Goblinka, uzdrowicielka i przedsiębiorcza cwaniara, która odkryła, że na cudzym nieszczęściu można całkiem nieźle zarobić. Specjalistka od łatania ran, sporządzania maści i znajdowania powodów do wystawienia dodatkowego rachunku.",
    "Vraska potrafi uratować życie nawet najbardziej beznadziejnemu przypadkowi, o ile wcześniej ustali, czy pacjent jest wypłacalny. Sprytna, zaradna i wyjątkowo obrotna w interesach. Nie przepuści żadnej okazji do zarobku, a jej sumienie ma zaskakująco elastyczny cennik. Jest jednak coś, co potrafi rozbroić ją skuteczniej niż najgroźniejszy przeciwnik – małe, futrzaste zwierzątka.",
    "Opuszczając rodzinną wioskę, postanowiła poszukać naiwnych klientów w bogatszych częściach świata. Przez przypadek trafiła na wyspę, gdzie odbywała się tajemnicza ceremonia. Nie planowała ratować świata, ale skoro magiczny kryształ wybrał ją na jedną z wybranek, być może da się jeszcze wynegocjować za to odpowiednią zapłatę.",
  ] as string[],
  attacks: [
    {
      name: "Zależy od Dawki",
      description:
        "Vraska aplikuje specjalną miksturę, której działanie zależy od jej zamiaru oraz rzutu kostką. Mikstura leczy, wzmacnia albo rani. Aplikacja polega na rozbiciu naczynia na głowie ofiar...pacjenta",
    },
    {
      name: "Brutalna medycyna",
      description:
        "Vraska błyskawicznie wyciąga swój medyczny sztylet (skalpel był za drogi) i wykonuje precyzyjne, krótkie cięcie. ",
      quote: "Nie krzycz, nie mogę się skupić.",
    },
  ] as CharacterEntry[],
  spellsAndAbilities: [
    {
      name: "Goblinie Znieczulenie",
      description:
        "Vraska wystrzeliwuje w przeciwnika specjalną igłą nasączoną środkiem znieczulającym. Substancja stopniowo odbiera czucie w kończynach, spowalniając ruchy przeciwnika i utrudniając mu wykonywanie ataków.",
      usage: "Raz na walkę",
      availability: "W walce",
    },
    {
      name: "Paraliżujący Koktajl",
      description:
        "Rzuca fiolką z mieszanką substancji paraliżujących, która po rozbiciu uwalnia drażniące opary. Osoby znajdujący się w zasięgu mogą zostać sparaliżowani",
      usage: "Raz na walkę",
      availability: "W walce",
    },
    {
      name: "Diagnoza",
      description:
        "Vraska przeprowadza dokładne badanie wybranego stworzenia, odkrywając jego słabości, choroby, trucizny lub nietypowe właściwości organizmu.",
      usage: "Zawsze",
      availability: "Zawsze, o ile nie jest atakowana",
      quote: "Płacisz za moją wiedzę, nie za czas w gabinecie",
    },
    {
      name: "Stabilizacja na NFZ",
      description:
        "Vraska stabilizuje sojusznika, gdy skończy mu się zdrowie. Sojusznik może dalej walczyć, ale jest obarczony wysokimi karami.",
      usage: "Dwa razy dziennie",
      availability: "Zawsze",
      quote: "Uff... Udało się! To... Paragon czy faktura?",
    },
    {
      name: "Receptura Eksperymentalna",
      description:
        "Vraska miesza kilka przypadkowych składników, tworząc potężny, ale nieprzewidywalny preparat. Może on wywołać eksplozję, toksyczną chmurę, regenerację lub inne zaskakujące efekty.",
      usage: "Raz dziennie",
      availability: "Zawsze",
      quote: "Nie wiem, co robi. Ale wiem, ile kosztuje.",
    },
  ] as CharacterEntry[],
  traits: [
    {
      name: "Elastyczne Sumienie",
      description:
        "Vraska nie kieruje się sztywnymi zasadami moralnymi. Chętnie pomoże potrzebującym, jeśli jej się to opłaca. W przeciwnym razie cudze problemy pozostają cudzymi problemami.",
      quote: "To ich pech, a nie mój grzech.",
    },
    {
      name: "Miękkie Serce do Futrzaków",
      description:
        "Małe, futrzaste zwierzęta natychmiast zdobywają sympatię Vraska. Nie ma znaczenia, czy to królik, chomik, czy wyjątkowo mały wilk. W ich przypadku potrafi zapomnieć nawet o pieniądzach.",
      quote: "Popatrz tylko na te paputy! Nie możemy go zostawić!",
    },
    {
      name: "Zawodowa Uzdrowicielka",
      description:
        "Vraska posiada praktyczną wiedzę medyczną, o wiele łatwiej rozpoznaje choroby trucizny i inne medyczne zagadki.",
      quote:
        "Proszę się nie ruszać. Każdy gwałtowny ruch zwiększa koszt leczenia.",
    },
    {
      name: "Handlarski Spryt",
      description:
        "Potrafi znaleźć lukę w umowie, wynegocjować lepszą cenę i wmówić klientowi, że właśnie zrobił interes życia.",
    },
  ] as CharacterEntry[],
  racialTraits: [
    {
      name: "Goblinia Zwinność",
      description:
        "Drobna budowa i szybkie ruchy pozwalają Vrasce sprawnie przeciskać s`ię przez ciasne przejścia, unikać przeszkód i poruszać się tam, gdzie więksi mieliby problem.",
    },
    {
      name: "Goblińska Sieć Przemytnicza",
      description:
        "Vraska zna nieformalne szlaki handlowe i ma dostęp do kontaktów w podziemiu goblińskich szmuglerów. ",
      quote:
        "Nie znam nikogo, nie wierzę w nic. Ogólnie to zarobiona jestem. BootyBay? Brzmi jak nazwa płatków.",
    },
    {
      name: "Goblińska Uczciwość",
      description:
        "Gobliny mają dość specyficzne podejście do uczciwości. Oszustwo, podstęp czy przemilczenie niewygodnego szczegółu są zwyczajnymi elementami handlu i codziennych relacji. Vraska nie uważa takich zachowań za coś złego, w końcu druga strona zawsze może spróbować oszukać ją pierwsza.",
      quote:
        "Ja oszukam ciebie, ty oszukasz mnie. Taki nasz gobliński zwyczaj.",
    },
  ] as CharacterEntry[],
  history: [
    "Vraska przyszła na świat w zupełnie przeciętnej gobliniej rodzinie, jako środkowe dziecko. Nie była ani pierwsza, ani ostatnia, ani szczególnie uzdolniona w czymkolwiek. Starsze rodzeństwo zdążyło już zagarnąć większość rodzinnej uwagi, młodsze skutecznie walczyło o pozostałą część, a Vraska nauczyła się funkcjonować w tej niewielkiej luce pomiędzy nimi. Była to całkiem wygodna sytuacja. Nikt nie kontrolował szczególnie tego, co robi, nikt nie zadawał zbędnych pytań, a kiedy znikała na kilka godzin, rodzice zakładali, że pewnie znowu gdzieś się włóczy.",
    "W typowej gobliniej społeczności, gdzie spory rozwiązywano raczej za pomocą pięści, drobne urazy stanowiły nieodłączny element codzienności a czasem ktoś postanowił sprawdzić, czy upadek z dachu rzeczywiście boli tak bardzo, jak mówią Vraska szybko zauważyła pewną prawidłowość. Prawie zawsze ktoś potrzebował pomocy medycznej. I właśnie w tym dostrzegła swoją szansę. Podczas gdy inni tracili czas na wymachiwanie bronią, ona mogła zarabiać na ich nieumiejętności unikania ciosów. Vraska uznała, że skoro na świecie nie brakuje idiotów gotowych zrobić sobie krzywdę, rozsądnie byłoby znaleźć sposób, by na tym zarobić.",
    "Kiedy w okolicy pojawiał się jakiś wędrowny medyk, uzdrowiciel lub alchemik, Vraska natychmiast próbowała dostać się pod jego skrzydła. Była zaskakująco pojętna. Szybko przyswajała wiedzę o ziołach, opatrywaniu ran, i rozpoznawaniu dolegliwości. Z czasem okazało się, że ma do tego prawdziwy talent. Potrafiła zachować zimną krew przy poważnych obrażeniach, szybko ocenić stan pacjenta i znaleźć rozwiązanie nawet wtedy, gdy inni uznawali sytuację za beznadziejną. Miała też niezwykłą zdolność zapamiętywania, ile kosztowały poszczególne składniki, jak długo zajmuje leczenie konkretnych dolegliwości i ile można zażądać od kogoś, kto właśnie desperacko próbuje nie umrzeć. W końcu ratowanie życia to odpowiedzialne zajęcie, ale odpowiedzialność powinna być odpowiednio wynagradzana. Szczególnie jeśli pacjent ma jeszcze wszystkie kończyny i może samodzielnie sięgnąć do sakiewki.",
    "Vraska nie miała nic przeciwko pomaganiu innym, pod warunkiem że rachunek się zgadzał. Potrafiła z pełnym zaangażowaniem ratować nawet największego gbura, jeżeli ten miał pieniądze, a jednocześnie bez większych wyrzutów sumienia odmówić pomocy komuś, kto nie wyglądał na wypłacalnego. Nie oznaczało to jednak, że była pozbawiona wszelkich uczuć. Miała szczególną słabość do małych, futrzastych stworzeń. Każde zwierzę odpowiednio niewielkich rozmiarów mogło liczyć na jej zainteresowanie, troskę, a czasem nawet bezinteresowną pomoc. Mały wilczek? Cud natury. Mały niedźwiadek? Kurwa topie się. Mały, wyjątkowo jadowity pająk? Cóż, wszystko zależy od tego, czy ma futerko. Jeżeli stworzenie było dostatecznie urocze, Vraska potrafiła zapomnieć o pieniądzach.",
    "Kiedy uznała, że w rodzinnej okolicy nie ma już czego szukać, bez większego żalu opuściła wioskę. Nie było pożegnań, dramatycznych przemówień ani łez. Rodzice nie próbowali jej zatrzymywać, rodzeństwo prawdopodobnie nawet nie zauważyło jej nieobecności, a Vraska nie widziała powodu, by tracić czas na sentymenty. Wyruszyła w świat z podręcznym zestawem medycznym, kilkoma podstawowymi narzędziami i przekonaniem, że gdzieś tam muszą istnieć istoty znacznie bogatsze i znacznie głupsze od goblinów z jej rodzinnej wioski. Wystarczyło je tylko znaleźć.",
    "Pewnego dnia jej zawodowa droga zaprowadziła ją do portowego miasta, w którym wyjątkowo dużo mówiło się o odległej wyspie. Miała się tam odbyć uroczysta ceremonia związana z pradawną przepowiednią. Podobno przybywali na nią możni, kapłani, magowie, przedstawiciele rozmaitych ludów i wszyscy, którzy chcieli być świadkami czegoś naprawdę niezwykłego. Tyle bogatych osobistości zgromadzonych w jednym miejscu! Tyle ludzi, którzy mogli potrzebować leczenia po podróży, mieć problemy żołądkowe po wystawnej uczcie albo zwyczajnie szukać kogoś, kto sprzeda im maść na absolutnie wszystko. Sama ceremonia interesowała ją znacznie mniej. Przepowiednie nie płacą za nocleg, a pradawne tajemnice rzadko zostawiają napiwki.",
    "Vraska dotarła na wyspę z odpowiednim wyprzedzeniem, zadbała o miejsce do spania i zaczęła rozglądać się za możliwościami zarobku. Oczywiście nie mogła przepuścić okazji uczestnictwa w samej ceremonii. Gdy na oczach zgromadzonych magiczny kryształ wskazał cztery osoby przeznaczone do ocalenia świata, Vraska nie od razu zrozumiała, co właściwie się wydarzyło. Dopiero kiedy kryształ rozbłysnął, a jego magia objęła również ją, dotarło do niej, że została jedną z wybranek. Jej pierwszą myślą nie było poczucie zaszczytu ani odpowiedzialności. Zastanawiała się, czy za takie wyróżnienie przysługuje jakaś rekompensata finansowa.",
    "Początkowo próbowała potraktować całe wydarzenie jak nieporozumienie. Być może ktoś pomylił ją z inną goblinką. Może kryształ źle odczytał jej imię. A może, co wydawało się najbardziej prawdopodobne, ktoś powinien jej zapłacić za udział w tym całym przedstawieniu. Niestety, okazało się, że magiczne wyróżnienie wiąże się z czymś znacznie bardziej kłopotliwym. Kiedy próbowała oddalić się od pozostałych wybrańców, tajemnicza więź sprowadzała ją z powrotem do drużyny. Nieważne, jak daleko odeszła ani jak bardzo starała się znaleźć rozsądne wytłumaczenie. Magia najwyraźniej uznała, że czwórka musi trzymać się razem. Vraska natomiast uznała, że jest to skandaliczne naruszenie jej osobistej wolności i prawdopodobnie podstawa do złożenia bardzo poważnej reklamacji.",
    " Skoro została wybrana do ratowania świata, wypadałoby przynajmniej ustalić, jakie przysługują jej z tego tytułu korzyści. Domaga się informacji o wynagrodzeniu, zwrocie kosztów podróży, wyżywieniu i ewentualnych dodatkach za pracę w niebezpiecznych warunkach. Nie zamierza również pozwolić, by pozostali wybrańcy traktowali ją jak darmową pomoc medyczną. Każda rana ma swoją cenę, a w przypadku członków drużyny być może uda się nawet wynegocjować abonament. Mimo wszystko Vraska nie jest całkowicie niezadowolona z nowej sytuacji. W końcu podróżowanie z grupą wybrańców oznacza mnóstwo okazji do zarobku, dostęp do nowych miejsc, potencjalnie cennych znajomości i, co najważniejsze, ludzi, którzy z dużym prawdopodobieństwem będą regularnie robić sobie krzywdę.",
  ] as string[],
};
