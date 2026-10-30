import dzonyPortrait from "../../dzthumb.png";
import kamilaPortrait from "../../wthumb.png";
import sebaPortrait from "../../sthubm.png";
import ludwiczekPortrait from "../../lthumb.png";
import fransuaPortrait from "../../fthumb.png";
import bogdanPortrait from "../../bthumb.png";
export type AvailableCharacterEntry = {
  name: string;
  description: string;
  quote?: string;
  usage?: string;
  availability?: string;
};

export type AvailableCharacter = {
  id: string;
  name: string;
  title?: string;
  color: string;
  description: string | string[];
  portrait?: string;
  race: string;
  characterClass: string;
  attacks: AvailableCharacterEntry[];
  spellsAndAbilities: AvailableCharacterEntry[];
  traits: AvailableCharacterEntry[];
  racialTraits: AvailableCharacterEntry[];
  history: string[];
};

// Każdy wpis ma własną kartę pod /postacie-do-wyboru/<id>.
// Uzupełniaj dane, zachowując id. Portret możesz zaimportować z pliku.
// color ustala motyw karty, np. 'rgb(85, 150, 105)'.
export const availableCharacters: AvailableCharacter[] = [
  {
    id: "jonny",
    color: "rgb(96, 111, 247)",
    name: "Dżony",
    title: "Rybiarz z powołania, poszukiwacz przygód z przypadku",
    description: [
      "Dżony to najzwyklejszy człowiek na świecie. Pochodzi z Town Cape, gdzie od pokoleń jego rodzina zajmowała się rybołówstwem. ",
      "Sam również poświęcił temu całe życie. Pewnego dnia, w wieku 30 lat, postanowił zerwać z monotonią i rozpocząć zupełnie nowy rozdział. Wyruszył więc na odległą wyspę, aby… dalej łowić ryby.",
      "Nie posiada wielkich ambicji, nie marzy o sławie ani bogactwie. Chce po prostu spokojnie wędkować. Problem w tym, że z jakiegoś niewytłumaczalnego powodu potrafi pokonywać potwory, z którymi nie radzą sobie doświadczeni wojownicy.",
    ],
    race: "Człowiek",
    portrait: dzonyPortrait,
    characterClass: "Rybiarz",
    attacks: [
      {
        name: "Zamach Wędką",
        description:
          "Dżony uderza przeciwnika swoją wierną wędką. Technika wypracowana przez lata walki z wyjątkowo upartymi karpiami.",
        quote: "A masz, ty sumie jeden!",
      },
      {
        name: "Z Haka!",
        description:
          "Dżony zarzuca haczyk w stronę przeciwnika, próbując go zranić lub przyciągnąć bliżej siebie. Zazwyczaj działa. Czasem łapie coś innego.",
        quote: "Bierze! BIERZE!",
      },
    ],

    spellsAndAbilities: [
      {
        name: "Cierpliwość Wędkarza",
        description:
          "Dżony przez lata nauczył się czekać na idealny moment. Może powtórzyć swój rzut kością. W końcu skoro potrafił czekać 8 godzin aż zaczną brać, może poczekać jeszcze chwilę.",
        quote: "Spokojnie, zaraz weźmie.",
        usage: "Trzy razy na sesje",
        availability: "Zawsze",
      },
      {
        name: "Rybka na Zdrowie",
        description:
          "Dżony wyciąga ze swojej torby podejrzanie świeżą rybę i wręcza ją rannemu sojusznikowi. W niewytłumaczalny sposób przywraca mu 1 HP. Nikt nie wie dlaczego. Ryba też nie.",
        usage: "Raz dziennie",
        availability: "Poza walką",
      },
      {
        name: "Na Żywca",
        description:
          "Dżony rzuca pod nogi przeciwnika żywą, wyjątkowo śliską rybę. Cel musi wykonać rzut obronny, aby nie przewrócić się i nie stracić równowagi. Ryba po wszystkim próbuje uciec.",
        quote: "O kurde, uciekła mi!",
        usage: "Dwa razy dziennie",
        availability: "W walce",
      },
      {
        name: "Coś Się Złapało",
        description:
          "Dżony zarzuca wędkę w dowolne miejsce, nawet jeśli nie ma tam wody. Rzut kością decyduje, co wyciągnie: przydatny przedmiot, śmieć, coś żywego albo coś, czego zdecydowanie nie powinno tam być.",
        quote: "Dziwne. Zwykle biorą karasie.",
        usage: "Raz dziennie",
        availability: "Zawsze",
      },
      {
        name: "Legenda z Town Cape",
        description:
          "W obliczu prawdawnego zagrożenia Dżony przypomina sobie nauki swojego dziadka dotyczące łowienia ryb. Następny rzut powyżej 15, traktowany jest jako krytyczny sukces. Nikt, łącznie z Dżonym, nie rozumie związku między tymi rzeczami.",
        quote:
          "Dziadek zawsze mówił: jak nie bierze, to zmień robaka. Dlatego właśnie nie noszę skarpetek.",
        usage: "Raz dziennie",
        availability: "Zawsze",
      },
    ],

    traits: [
      {
        name: "Ręce Rybaka",
        description:
          "Lata wyciągania sieci, patroszenia ryb i walki z wyjątkowo upartymi karpiami zahartowały dłonie Dżonego. Otrzymuje niewielką premię do rzutów związanych z siłą fizyczną",
      },
      {
        name: "Chłopski Rozum",
        description:
          "Dżony nie zna się na magii, polityce ani starożytnych przepowiedniach. Potrafi jednak rozwiązywać problemy w najprostszy możliwy sposób. Może otrzymać premię to chłopskiego sposobu rozwiązania problemu.",
        quote: "A próbowaliście to po prostu kopnąć?",
      },
      {
        name: "Rybacka Intuicja",
        description:
          "Dżony potrafi bezbłędnie rozpoznać gatunek większości ryb, ocenić stan wody i przewidzieć dobre warunki do połowu. ",
      },
      {
        name: "Mózguś boli",
        description:
          "Dżony niechętnie angażuje się w sprawy niezwiązane z rybołówstwem. Gdy drużyna dyskutuje o ratowaniu świata, on najczęściej zastanawia się, gdzie można kupić robaki. ",
        quote:
          "Demokracja? U nas we wsi też taka była. Każdy gadał, a i tak dziadek decydował!",
      },
      {
        name: "Podejrzanie Zwyczajny",
        description:
          "Dżony wygląda i zachowuje się jak przeciętny rybak. Wrogowie często lekceważą go podczas pierwszego spotkania. Raz na walkę może otrzymać premię do obrony podczas pierwszej próby zaatkaowania, który nie traktuje go jako zagrożenia.",
        quote: "Ja? Panie, ja tu tylko ryby łowię.",
      },
      {
        name: "Rodzinna Tradycja",
        description:
          "Dżony wychował się w rodzinie rybaków i uważa wędkarstwo za najważniejsze zajęcie na świecie. Kiedy ktoś obraża jego fach, potrafi potraktować to bardziej osobiście niż groźbę śmierci.",
        quote: "Możesz obrażać mnie, ale od wędki to się odczep.",
      },
    ],

    racialTraits: [
      {
        name: "Człowiek",
        description:
          "Dżony jest człowiekiem. Zwykłym, najzwyklejszym człowiekiem. Ma dwie ręce, dwie nogi i nie posiada żadnych magicznych właściwości. Przynajmniej według niego.",
        quote: "A kim miałbym być? Sandaczem?",
      },
      {
        name: "Ludzka Zaradność",
        description:
          "Jako człowiek Dżony potrafi przystosować się do różnych warunków. ",
        quote: "Nie znam się, ale mogę spróbować.",
      },
      {
        name: "Śmiertelność",
        description:
          "Dżony musi jeść, spać, oddychać i odpoczywać. Nie jest odporny na choroby, trucizny ani obrażenia. Mimo to z jakiegoś powodu wciąż wychodzi cało z sytuacji, które powinny go zabić.",
        quote:
          "Dziadek mówił, że od czegoś trzeba umrzeć. Ale najlepiej ze starości.",
      },
    ],

    history: [
      "Dżony przyszedł na świat w niewielkim nadmorskim Town Cape, gdzie od pokoleń jego rodzina zajmowała się rybołówstwem. Jego ojciec był rybakiem, dziadek był rybakiem, pradziadek również. Nawet siostra poszła w ich ślady. Jedynie matka wyłamała się z rodzinnej tradycji, poświęcając życie sprzedaży rzepy. Do dziś Dżony nie do końca rozumie jej decyzję, choć szanuje ją jako kobietę odważną i nieco ekscentryczną.",

      "Dzieciństwo Dżonego upłynęło na łowieniu ryb, młodość na łowieniu większych ryb, a dorosłość na opowiadaniu o rybach, które niemal udało mu się złowić. Nigdy nie marzył o bogactwie, sławie ani wielkich przygodach. Wystarczały mu spokojne poranki nad wodą, porządna wędka i okazjonalny sandacz.",

      "Wszystko zmieniło się w dniu jego trzydziestych urodzin. Dżony doznał wówczas niezwykłego olśnienia. Zrozumiał, że nie może spędzić całego życia w jednym miejscu, wykonując codziennie te same czynności. Potrzebował odmiany, nowych doświadczeń i świeżego spojrzenia na świat.",

      "Spakował więc swój dobytek, pożegnał rodzinę i wyruszył na odległą wyspę, gdzie zamierzał rozpocząć zupełnie nowe życie. Jako rybak.",

      "Na wyspę dotarł akurat w czasie, gdy mieszkańcy przygotowywali się do ceremonii związanej z pradawną przepowiednią. Dżony nie był szczególnie zainteresowany. Usłyszał jednak, że w pobliżu świątyni znajduje się całkiem przyzwoity staw, więc postanowił przy okazji sprawdzić, czy coś bierze.",

      "Nieszczęśliwym zbiegiem okoliczności znalazł się w pobliżu magicznego kryształu, który rozpoznał w nim jednego z czterech wybrańców mających ocalić świat przed starożytnym złem.",

      "Dżony przyjął tę wiadomość ze spokojem. Zapytał jedynie, czy ratowanie świata potrwa długo, ponieważ zostawił zanętę nad wodą.",

      "Od tamtej pory podróżuje z pozostałymi wybrańcami, choć nadal nie rozumie, dlaczego powierzono mu tak ważne zadanie. Nie posiada magicznego wykształcenia, wojskowego doświadczenia ani szczególnych ambicji. Z jakiegoś powodu potrafi jednak pokonywać potwory, które stanowią zagrożenie nawet dla doświadczonych wojowników.",

      "Dżony nie uważa się za bohatera. Nie interesuje go przeznaczenie, pradawne zło ani losy królestw. Chciałby po prostu znaleźć spokojne miejsce, zarzucić wędkę i złowić coś porządnego.",

      "Pozostaje tylko jeden problem: magiczny kryształ najwyraźniej uznał, że właśnie ten człowiek jest niezbędny do ocalenia świata. A Dżony wciąż zastanawia się, czy na wyspie biorą szczupaki.",
    ],
  },
  {
    id: "postac-2",
    color: "rgb(189, 3, 3)",
    name: "Kamila",
    title: "Wampirza kura domowa",
    description: [
      "Kamila to tysiącletnia wampirzyca, która zamiast siać postrach i mordować niewinnych, marzy jedynie o spokojnym życiu u boku kochającego męża, gromadki dzieci i porządnie wysprzątanym domu.",
      "Przez ostatnie tysiąc lat Kamila zdążyła wyjść za mąż niezliczoną ilość razy, wychować całe pokolenia dzieci i doprowadziła prowadzenie gospodarstwa domowego do perfekcji. Gdy mąż się starzeje, a dzieci dorastają, Kamila z entuzjazmem rozpoczyna kolejny rozdział życia. Nowy mąż, nowe dzieci, nowy dom do urządzenia! Dla niej nieśmiertelność to nie przekleństwo, lecz nieograniczona liczba okazji do założenia szczęśliwej rodziny.",
    ],
    portrait: kamilaPortrait,
    race: "Wampirzyca",
    characterClass: "Mag",
    attacks: [
      {
        name: "Kapciem w Łeb",
        description:
          "Kamila zdejmuje kapeć i z zadziwiającą precyzją rzuca nim w przeciwnika. Tysiąc lat wychowywania dzieci nauczyło ją trafiać nawet w uciekające cele.",
        quote: "Bo jak ja do ciebie podejdę!",
      },
      {
        name: "Wrzątek",
        description:
          "Kamila wystrzeliwuje z dłoni strumień wrzącej wody, który parzy przeciwnika. Zaklęcie opracowała głównie po to, żeby nie czekać, aż zagotuje się czajnik.",
      },
    ],
    spellsAndAbilities: [
      {
        name: "Magiczna Słomka",
        description:
          "Kamila wyciąga swoją magiczną słomkę i wysysa niewielką ilość krwi z pobliskiego przeciwnika, sojusznika, odzyskując część utraconych sił życiowych. Ofiara odczuwa jedynie chwilowe osłabienie. Kamila uważa tę metodę za znacznie bardziej cywilizowaną od gryzienia ludzi po szyjach.",
        usage: "Kamila musi robić to reguralnie, aby nie zwariować",
        availability: "Zawsze",
      },
      {
        name: "Bo zaraz do was tam przyjdę!",
        description:
          "Kamila podnosi głos tonem, który przez stulecia skutecznie uciszał całe gromadki dzieci. Wzmocniony magią okrzyk wywołuje u pobliskich przeciwników instynktowny strach. Słabsi wrogowie mogą zastygnąć w miejscu, a pozostali tracą na chwilę pewność siebie.",
        availability: "W walce",
        usage: "Raz na walkę",
        quote: "JA SIĘ PYTAM, CO TU SIĘ WYPRAWIA?!",
      },
      {
        name: "Szlaban!",
        description:
          "Kamila wskazuje przeciwnika palcem i nakłada na niego magiczny zakaz poruszania się. Wokół jego nóg pojawiają się świetliste więzy, które na krótko przytrzymują go w miejscu. Silniejsi przeciwnicy mogą próbować przełamać zaklęcie.",
        availability: "W walce",
        usage: "Raz na walkę",
        quote: "Nigdzie nie idziesz, młody człowieku!",
      },
      {
        name: "Generalne Porządki",
        description:
          "Kamila wykonuje energiczny gest, wywołując magiczny podmuch, który odrzuca pobliskich przeciwników i przewraca lżejsze przedmioty. Zaklęcie może również oczyścić otoczenie z kurzu, błota i drobnych zabrudzeń. Kamila szczególnie lubi używać go po wyjątkowo brudnych walkach.",
        availability: "W walce",
        usage: "Raz na walkę",
      },
      {
        name: "SKOŃCZYŁ SIĘ DZIEŃ DZIECKA",
        description:
          "Kamila na chwilę porzuca swój łagodny, matczyny uśmiech. Jej oczy rozbłyskują czerwienią, kły się wydłużają, a wokół niej gęstnieje mroczna energia. Uwalnia falę wampirzej magii, która rani pobliskich wrogów i może wprawić ich w przerażenie. Po wszystkim poprawia fartuch i wraca do normalnego zachowania.",
        usage: "Raz na walkę",

        availability: "Po wypiciu odpowiedniej ilości krwi",
      },
    ],
    traits: [
      {
        name: "Matczyny Instynkt",
        description:
          "Kamila wychowała przez tysiąc lat niezliczoną liczbę dzieci. Doskonale rozpoznaje, kiedy ktoś kłamie, coś ukrywa albo zaraz zrobi coś wyjątkowo głupiego. Może otrzymać premię do wykrywania kłamstw i odczytywania emocji.",
      },
      {
        name: "Perfekcyjna Pani Domu",
        description:
          "Kamila potrafi ugotować posiłek niemal ze wszystkiego, naprawić ubranie, usunąć uporczywe plamy i zaprowadzić porządek nawet w najgorszej gospodzie. Otrzymuje premię do czynności związanych z prowadzeniem gospodarstwa domowego.",
      },
      {
        name: "Tysiąc Lat Praktyki",
        description:
          "Przez swoje długie życie Kamila poznała niezliczone zwyczaje, tradycje i sposoby radzenia sobie z codziennymi problemami. Może otrzymać premię do testów wiedzy dotyczących dawnych obyczajów, historii życia codziennego i ludzkich zachowań.",
      },
      {
        name: "Nowy Mąż, Nowe Możliwości",
        description:
          "Kamila uwielbia poznawać potencjalnych kandydatów na męża. Łatwo nawiązuje rozmowy, szczególnie z samotnymi mężczyznami, i potrafi szybko zdobyć ich sympatię. Może otrzymać premię do testów charyzmy podczas takich spotkań.",
        quote: "A ty, przystojniaku, żonaty jesteś?",
      },
      {
        name: "Jeszcze Tylko Posprzątam",
        description:
          "Kamila nie znosi pozostawiania niedokończonych obowiązków domowych. Nawet podczas pilnej wyprawy potrafi zatrzymać się, żeby poprawić krzywo wiszący obraz, pozamiatać podłogę albo pozbierać porozrzucane rzeczy. Czasami trudno przekonać ją, że ratowanie świata jest ważniejsze od umycia naczyń.",
        quote: "No przecież nie zostawimy tego tak, co ludzie powiedzą!?",
      },
    ],
    racialTraits: [
      {
        name: "Wampirzyca",
        description:
          "Kamila jest tysiącletnią wampirzycą, choć na pierwszy rzut oka przypomina zwyczajną kobietę. Posiada charakterystyczne kły, nadnaturalne zdolności i potrzebę spożywania krwi. W przeciwieństwie do większości swojego rodzeństwa nie uważa jednak ludzi za chodzące posiłki.",
        quote: "Wampirzyca, wampirzyca... A obiadu to już nikt nie pochwali.",
      },
      {
        name: "Wieczna Młodość",
        description:
          "Kamila nie starzeje się i nie może umrzeć z przyczyn naturalnych. Przez tysiąc lat zachowała młody wygląd i doskonałą kondycję. Nadal jednak może zostać zraniona lub pokonana, a jej nieśmiertelność nie chroni jej przed wszystkimi zagrożeniami.",
      },
      {
        name: "Wampirze Zmysły",
        description:
          "Kamila doskonale widzi w ciemności, ma wyostrzony słuch i potrafi wyczuwać zapach świeżej krwi. ",
      },
      {
        name: "Wampirze Słabości",
        description:
          "Kamila źle znosi bezpośrednie światło słoneczne, a poświęcone przedmioty i święta magia mogą stanowić dla niej zagrożenie. Musi również regularnie spożywać krew, aby zachować pełnię sił. Na szczęście magiczna słomka pozwala jej robić to bez brutalnego atakowania ludzi.",
        quote: "Zasłoń te okna, bo mnie tu rezi",
      },
    ],

    history: [
      "Kamila urodziła się ponad tysiąc lat temu, w czasach, gdy królestwa nosiły inne nazwy, a większość dzisiejszych miast była zaledwie niewielkimi osadami. Należała do rodziny wampirów, której członkowie przez stulecia budzili strach wśród ludzi. Jej rodzeństwo znajdowało przyjemność w polowaniach, gromadzeniu bogactw i terroryzowaniu okolicznych mieszkańców. Kamila natomiast od zawsze miała nieco inne zainteresowania. Lubiła gotować, urządzać dom i marzyła o założeniu własnej rodziny.",

      "Największym problemem pozostawała oczywiście krew. Kamila nie chciała krzywdzić ludzi, ale wampirza natura nie pozwalała jej całkowicie zrezygnować z tego szczególnego napoju. Rozwiązaniem okazała się magiczna słomka, dzięki której mogła pobierać niewielkie ilości krwi bez brutalnego gryzienia kogokolwiek. Od tamtej pory uważała się za wampirzycę wyjątkowo dobrze wychowaną.",

      "Z czasem Kamila wyszła za mąż i założyła swoją pierwszą rodzinę. Szybko odkryła, że życie gospodyni domowej sprawia jej znacznie więcej radości niż wszystkie wampirze przywileje razem wzięte. Uwielbiała wychowywać dzieci, przygotowywać rodzinne obiady i troszczyć się o męża. Niestety, ludzie mieli pewną niewygodną właściwość: starzeli się.",

      "Kamila nie zamierzała jednak pozwolić, żeby tak drobna niedogodność zepsuła jej plany. Kiedy dzieci dorastały, a kolejny mąż dożywał swoich ostatnich lat, z wdzięcznością wspominała wspólnie spędzony czas, po czym rozpoczynała nowy rozdział życia. Nowe miasto, nowy dom, nowy mąż i kolejne dzieci! Przez tysiąc lat zdążyła założyć tyle rodzin, że prawdopodobnie jest spokrewniona z połową kontynentu. Sama dawno przestała prowadzić dokładne rachunki.",

      "W końcu Kamila trafiła na wyspę, gdzie mieszkańcy przygotowywali się do wielkiej ceremonii związanej z pradawną przepowiednią. Nie interesowały jej szczególnie legendy o starożytnym złu ani opowieści o bohaterach. Znacznie bardziej ciekawiło ją, czy na wyspie mieszkają jacyś porządni kawalerowie i jakie są ceny nieruchomości.",

      "Podczas ceremonii znalazła się w pobliżu magicznego kryształu, który niespodziewanie wskazał ją jako jedną z czterech osób przeznaczonych do ocalenia świata. Zgromadzeni kapłani byli oszołomieni. Kamila również, choć głównie dlatego, że nikt wcześniej nie uprzedził jej o tak nagłej zmianie planów.",

      "Początkowo próbowała grzecznie odmówić. Wyjaśniła, że ma swoje obowiązki, nie przygotowała odpowiednich ubrań na podróż i nie zamierza włóczyć się po świecie z obcymi ludźmi. Szybko okazało się jednak, że magiczna więź łącząca wybrańców nie pozwala jej opuścić drużyny. Każda próba oddalenia się kończyła powrotem do pozostałych towarzyszy.",

      "Kamila ostatecznie pogodziła się z sytuacją. Skoro nie mogła wrócić do spokojnego życia, postanowiła przynajmniej zadbać o swoich nowych towarzyszy. W końcu wyglądali na grupę ludzi, którym zdecydowanie przydałaby się odpowiedzialna osoba dorosła. A najlepiej matka.",
    ],
  },
  {
    id: "postac-3",
    color: "rgb(214, 247, 71)",
    name: "Mimka",
    title: "Bardka jednej nuty",
    portrait: sebaPortrait,
    description: [
      "Mimka to 23-letnia elfka z dalekiego południa, obdarzona niezwykłym talentem muzycznym i równie niezwykłym temperamentem. Jej śpiew potrafi oczarować nawet najbardziej wymagającą publiczność. Problem pojawia się wtedy, gdy coś nie idzie po jej myśli. Wówczas czarująca artystka zamienia się w chodzącą katastrofę akustyczną.",
      "Mimka szczerze wierzy, że świat zasługuje na jej muzykę, a każdy występ powinien kończyć się owacją na stojąco. Niestety, nawet najmniejsza pomyłka potrafi doprowadzić ją do furii. W takich chwilach jej instrument wydaje dźwięki tak potworne, że w połączeniu z magią stają się prawdziwą bronią.",
      "Na wyspę przybyła, by zdobyć nową publiczność. Przynajmniej tak przedstawia swoją podróż. W rzeczywistości opuściła Kalfeon w wielkim pośpiechu po występie, który zakończył się trwałą utratą słuchu przez dwie kobiety i jednego psa. Lokalne media zdecydowały się nie ujawniać rasy poszkodowanych kobiet, aby uniknąć profilowania rasowego ofiar i niepotrzebnych napięć społecznych. Rasy psa również nie podano. ",
    ],
    race: "Leśna elfka",
    characterClass: "Bardka",
    attacks: [
      {
        name: "Fałszywa Nuta",
        description:
          "Mimka wydobywa z instrumentu pojedynczy, magicznie wzmocniony fałszywy dźwięk, który uderza w przeciwnika i zadaje obrażenia dźwiękowe.",
        quote: "To nie był fałsz. To jazz, ignorancie!",
      },
      {
        name: "Lutnią w ten głupi dziób",
        description:
          "Mimka zamachuje się swoim instrumentem i uderza przeciwnika z bliska. Technika mało elegancka, ale skuteczna, szczególnie gdy kończą jej się argumenty.",
      },
    ],
    spellsAndAbilities: [
      {
        name: "Koncert Życzeń",
        description:
          "Mimka wykonuje krótką, magiczną melodię, która dodaje otuchy jej towarzyszom. Wybrany sojusznik ma premie do rzutu. ",
        availability: "Zawsze",
        usage: "Raz dziennie",
        quote: "Tę piosenkę dedykuję sobie. Ale wy też możecie posłuchać.",
      },
      {
        name: "Pokaż dupę! Pokaż dupę!",
        description:
          "Mimka zaczyna grać wyjątkowo chwytliwą melodię, nasycając ją magią zauroczenia. Wybrany przeciwnik na chwilę zapomina o walce i skupia całą uwagę na występie. Słabsi wrogowie mogą nawet zacząć klaskać lub tańczyć. Otrzymanie obrażeń lub koniec grania przerywa zauroczenie.",
        usage: "Raz dziennie",
        availability: "Zawsze",
      },
      {
        name: "Artystka trzeciej kategorii",
        description:
          "Mimka zauważa, że publiczność nie okazuje jej wystarczającego entuzjazmu. Oburzona uderza w struny, uwalniając potężną falę dźwiękową, która odpycha pobliskich przeciwników. Niestety, nieprzymocowane przedmioty również mogą ucierpieć.",
        usage: "Raz na walkę",
        availability: "W walce",
      },
      {
        name: "Autograf?",
        description:
          "Mimka wykorzystuje swój urok osobisty i subtelną magię głosu, aby przekonać rozmówcę, że ma do czynienia z kimś niezwykle ważnym. Cel staje się bardziej przychylny, chętniej udziela informacji lub przymyka oko na drobne przewinienia. Zaklęcie nie zmusza jednak nikogo do działań sprzecznych z jej najważniejszymi przekonaniami.",
        usage: "Ułatwia perswazję i zdobywanie przychylności podczas rozmów.",
        availability: "Raz dziennie",
        quote: "Spokojnie, dla wszystkich wystarczy.",
      },
      {
        name: "Do kotleta",
        description:
          "Mimka całkowicie traci panowanie nad sobą. Jej twarz czerwienieje, oczy błyszczą od magii, a instrument zaczyna wydawać przeraźliwy, niemożliwy do zniesienia jazgot. Potężna fala magicznych dźwięków rani wszystkich pobliskich przeciwników, ogłusza słabszych wrogów i może rozbijać kruche przedmioty. Mimka nie kontroluje jednak w pełni tej mocy, przez co sojusznicy znajdujący się zbyt blisko również mogą odczuć jej skutki.",
        usage: "Zawsze",
        availability:
          "Raz dziennie, wyłącznie po poważnym niepowodzeniu lub sprowokowaniu Mimki.",
      },
    ],

    traits: [
      {
        name: "Urodzona Artystka",
        description:
          "Mimka posiada niezwykły talent muzyczny. Potrafi grać na wielu instrumentach, śpiewać i improwizować nawet w trudnych warunkach. Otrzymuje premię do testów związanych z muzyką, występami i rozpoznawaniem melodii.",
        quote: "Talent? Kochanie, to dar dla świata.",
      },
      {
        name: "Ulubienica Publiczności",
        description:
          "Mimka doskonale wie, jak zdobywać sympatię tłumu. Jej urok osobisty, pewność siebie i sceniczne obycie ułatwiają jej nawiązywanie znajomości, przekonywanie innych i zdobywanie przychylności. ",
      },
      {
        name: "Krytyka Nie Jest Mile Widziana",
        description:
          "Mimka nie toleruje krytyki swojej twórczości. Nawet niewinna uwaga dotycząca jej występu może wyprowadzić ją z równowagi. W takich sytuacjach trudniej jej zachować spokój, a obrażona potrafi podejmować wyjątkowo nierozsądne decyzje. Szczególnie źle reaguje na sugestie, że fałszuje.",
        quote: "Ciekawe. A ty ile masz platynowych płyt?",
      },
      {
        name: "To Ja Jestem Gwiazdą",
        description:
          "Mimka uwielbia znajdować się w centrum uwagi i bardzo źle znosi, gdy ktoś inny zbiera większe brawa. Potrafi przerwać poważną rozmowę, wkroczyć na cudzy występ albo niepotrzebnie zwrócić na siebie uwagę przeciwników. Szczególnie trudno jej pozostać niezauważoną, gdy w pobliżu znajduje się publiczność.",
        quote: "Przepraszam, czy możemy wrócić do mnie?",
      },
      {
        name: "Artystka Nie Pracuje Za Darmo",
        description:
          "Mimka doskonale potrafi negocjować wynagrodzenie za swoje występy i rozpoznaje okazje do zarobku. Może otrzymać premię podczas targowania się.",
        quote:
          "Za darmo? A może jeszcze mam dopłacić za przyjemność słuchania mnie?",
      },
    ],

    racialTraits: [
      {
        name: "Elfka z Dalekiego Południa",
        description:
          "Mimka należy do elfów pochodzących z dalekiego południa. Wyróżnia się delikatnie zielonkawą skórą, spiczastymi uszami i naturalną gracją. Dzięki swojemu pochodzeniu dobrze znosi gorący klimat, ale wyjątkowo źle radzi sobie z przenikliwym zimnem. W chłodnych warunkach może otrzymywać utrudnienia.",
        quote:
          "Jak wy tu żyjecie? Przecież tu jest zimniej niż w sercu krytyka muzycznego!",
      },
      {
        name: "Elfia Długowieczność",
        description:
          "Elfy żyją znacznie dłużej od większości innych ras i starzeją się bardzo powoli. Mimka ma zaledwie 23 lata, co według elfich standardów czyni ją wyjątkowo młodą. Choć fizycznie jest już dorosła, starsze elfy mogą traktować ją jak niedojrzałą dziewczynę, co wyjątkowo ją irytuje.",
      },
    ],

    history: [
      "Mimka urodziła się 23 lata temu na dalekim południu, wśród elfów słynących z długowieczności, zamiłowania do sztuki i niezwykle wyrafinowanego słuchu. Już od najmłodszych lat wykazywała wyjątkowy talent muzyczny. Melodie przychodziły jej z zadziwiającą łatwością, a opanowanie kolejnych instrumentów nie sprawiało większych trudności. Szybko odkryła, że muzyka potrafi przyciągać uwagę innych, a uwaga innych była czymś, co Mimka ceniła niemal tak bardzo jak samą muzykę.",

      "Z biegiem lat jej talent rozwijał się, podobnie jak przekonanie o własnej wyjątkowości. Mimka nie chciała być po prostu dobrą muzyczką. Pragnęła zostać artystką, której imię będzie znane w każdym zakątku świata. Uwielbiała występować przed publicznością, słuchać komplementów i przyjmować zasłużone, jej zdaniem, owacje. Niestety, miała jedną poważną wadę. Nie znosiła krytyki. Nawet najmniejsza uwaga dotycząca jej występu potrafiła zepsuć jej humor na cały dzień.",

      "Jej muzyczny talent miał również magiczną naturę. Mimka potrafiła nasycać melodie energią, która wpływała na emocje słuchaczy, dodawała im odwagi lub wprawiała w zachwyt. Problem polegał na tym, że magia reagowała nie tylko na jej talent, ale również na emocje. Kiedy Mimka wpadała w gniew, piękne melodie zamieniały się w przeraźliwy jazgot, a dźwięki jej instrumentu stawały się niebezpieczne dla otoczenia. Sama bardka uważała to za naturalną konsekwencję niezrozumienia prawdziwej sztuki.",

      "Przełomowym momentem jej kariery okazał się występ w jednej z karczm miasta Kalfeon. Początkowo wszystko przebiegało znakomicie. Mimka grała, śpiewała i oczarowywała zgromadzonych gości. Niestety, w pewnym momencie coś poszło nie po jej myśli. Czy była to fałszywa nuta, nieprzychylny komentarz, czy może zbyt słabe oklaski, pozostaje kwestią sporną. Pewne jest jedynie to, że Mimka straciła panowanie nad sobą.",

      "To, co wydarzyło się później, lokalna prasa określiła mianem incydentu akustyczno-magicznego. Rozwścieczona bardka rozpoczęła tak przeraźliwy występ, że magicznie wzmocnione dźwięki doprowadziły do trwałej utraty słuchu u dwóch kobiet i jednego psa. W trosce o uniknięcie profilowania rasowego ofiar media nie ujawniły rasy poszkodowanych kobiet. Rasy psa również nie podano. Sama Mimka utrzymywała później, że publiczność po prostu nie była przygotowana na tak ambitny repertuar.",

      "Sprawą szybko zainteresowała się straż miejska Kalfeon. Mimka, dowiedziawszy się o planowanym zatrzymaniu, uznała, że nadszedł idealny moment na rozpoczęcie międzynarodowej kariery. Spakowała instrument, zabrała najpotrzebniejsze rzeczy i wsiadła na pierwszy statek odpływający z portu. ",

      "W ten sposób dotarła na wyspę, gdzie akurat przygotowywano wielką ceremonię związaną z pradawną przepowiednią. Mimka szybko zainteresowała się wydarzeniem. Wielki tłum, uroczysta atmosfera i zgromadzeni dostojnicy stanowili przecież doskonałą okazję do zaprezentowania swojego talentu. Nie interesowały ją szczególnie legendy o starożytnym złu ani przepowiednie dotyczące końca świata. Znacznie bardziej ciekawiło ją, czy podczas uroczystości przewidziano występy artystyczne.",

      "Podczas ceremonii magiczny kryształ niespodziewanie wskazał Mimkę jako jedną z czworga wybrańców przeznaczonych do ocalenia świata. Zgromadzeni kapłani przyjęli ten wybór z wielką powagą. Mimka natomiast uznała, że wreszcie ktoś należycie docenił jej wyjątkowość. Była przekonana, że przepowiednia musi dotyczyć jej wielkiego talentu, a pozostali wybrańcy zostali zapewne przydzieleni jako wsparcie podczas nadchodzącej trasy koncertowej.",

      "Entuzjazm nieco osłabł, gdy okazało się, że bycie wybranką wiąże się z niebezpiecznymi podróżami, walką z potworami i obowiązkami, które nie mają nic wspólnego z muzyką. Mimka rozważała nawet opuszczenie drużyny i rozpoczęcie solowej kariery. Szybko odkryła jednak, że magiczna więź łącząca wybrańców nie pozwala jej oddalić się od pozostałych towarzyszy. Każda próba odejścia kończyła się tajemniczym powrotem do grupy, co uważała za wyjątkowo nieprofesjonalne traktowanie artystki.",

      "Ostatecznie Mimka postanowiła zaakceptować swoją nową rolę. Skoro los wybrał ją do uratowania świata, zamierzała zrobić to w możliwie najbardziej widowiskowy sposób. W końcu pokonanie pradawnego zła mogło przynieść jej sławę, o jakiej dotąd nawet nie marzyła. A jeśli przy okazji uda jej się uniknąć odpowiedzialności za wydarzenia w Kalfeon, tym lepiej. Pozostawał tylko jeden problem: jej nowi towarzysze nie zawsze mieli ochotę słuchać jej muzyki.",
    ],
  },
  {
    id: "postac-4",
    color: "rgb(241, 132, 29)",
    name: "Ludwiczek",
    title: "Barbarzyńca, Który Nie Chce Zostać Sam",
    portrait: ludwiczekPortrait,
    description: [
      "Ludwiczek to potężny krasnoludzki barbarzyńca pochodzący z najstarszego klanu krasnoludów na wyspie. Jest chodzącą górą mięśni, zarośniętą, nieustępliwą i gotową rozłupać czaszkę każdemu, kto stanie mu na drodze. Nie boi się śmierci, potworów ani nawet smoków. Istnieje jednak coś, co potrafi przerazić go bardziej niż armia nieumarłych: perspektywa spędzenia choćby jednej nocy w samotności.",
      "Pod groźną powierzchownością Ludwiczka kryje się niezwykle towarzyski, choć emocjonalnie nieco skomplikowany krasnolud. W walce jest bezlitosnym berserkerem, ale poza nią zachowuje się jak ogromny, brodaty pies, który musi wiedzieć, gdzie znajdują się jego przyjaciele. Uwielbia wspólne posiłki, rozmowy i spanie w zatłoczonych pomieszczeniach. Jego największym koszmarem nie jest przegrana bitwa, lecz usłyszenie słów: „Ludwiczek, poczekaj tutaj, zaraz wrócimy”.",
    ],
    race: "Krasnolud",
    characterClass: "Barbarzyńca",
    attacks: [
      {
        name: "Krasnoludzkie Przywitanie",
        description:
          "Ludwiczek wykonuje potężny zamach swoim toporem. Uderzenie potrafi rozbić tarczę, zachwiać przeciwnikiem lub skutecznie zakończyć nieprzyjemną rozmowę.",
        quote: "Hejka naklejka!",
      },
      {
        name: "Nie Odchodź!",
        description:
          "Ludwiczek rzuca się na przeciwnika. Może powalić wroga, odepchnąć go albo przytrzymać w miejscu. Szczególnie chętnie stosuje tę technikę wobec przeciwników próbujących uciec.",
      },
    ],

    spellsAndAbilities: [
      {
        name: "Kryj się!",
        description:
          "Ludwiczek instynktownie zasłania pobliskiego towarzysza własnym ciałem. Może przejąć wymierzony w niego cios lub odepchnąć go poza zasięg niebezpieczeństwa. ",
        usage: "Walka",
        availability: "Raz na walkę",
        quote: "JEGO NIE BIJ! ON JEST ZE MNĄ!",
      },
      {
        name: "Uścisk",
        description:
          "Ludwiczek chwyta pobliskich przeciwników w potężny, niedźwiedzi uścisk. Może unieruchomić ich na krótką chwilę, utrudniając im atakowanie i poruszanie się. Przytrzymywani wrogowie mogą próbować się wyrwać, a sam Ludwiczek nie może w tym czasie swobodnie używać topora.",
        usage: "Zawsze",
        availability: "Raz dziennie",
        quote: "A TERAZ IDZIEMY NA JEDNEGO!",
      },
      {
        name: "Szał Porzucenia",
        description:
          "Gdy Ludwiczek zobaczy, że ktoś z jego drużyny zostaje zabrany, porwany lub brutalnie odciągnięty, wpada w przerażający barbarzyński szał. Jego ataki stają się gwałtowniejsze, potrafi przedzierać się przez przeszkody i ignorować drobne obrażenia. W tym stanie koncentruje się jednak przede wszystkim na dotarciu do oddzielonego towarzysza, nawet jeśli wymaga to porzucenia rozsądnej taktyki.",
        usage: "Zawsze",
        availability: "Zawsze",
        quote: "NIE ZABIERZESZ MI KOLEGI!!!",
      },
      {
        name: "Zaraz Się Zaprzyjaźnimy",
        description:
          "Ludwiczek z zaskakującą łatwością nawiązuje znajomości z nieznajomymi. Jego szczera potrzeba towarzystwa pomaga przełamywać pierwsze lody, zwłaszcza w karczmach, obozowiskach i podczas podróży. Może zdobyć informacje, nocleg lub zaproszenie do wspólnego ogniska. Niestety czasami uznaje zwykłą uprzejmość za początek wielkiej przyjaźni.",
        usage: "Zawsze",
        availability: "Zawsze",
        quote: "A TY JAK MASZ NA IMIĘ? A GDZIE MIESZKASZ? A MOŻEMY IŚĆ RAZEM?",
      },
      {
        name: "Nikt Nie Zostaje Sam",
        description:
          "Ludwiczek korzystając z mocy berserkera, może dowolnie oddawać swoje zdrowie członkom drużyny. Nawet tym martwym. Nie, nie wiem jak to działa.",
        usage: "Zawsze",
        availability: "Zawsze",
        quote: "NIKOGO NIE ZOSTAWIAMY! NIKOGO!",
      },
    ],

    traits: [
      {
        name: "Strach Przed Samotnością",
        description:
          "Ludwiczek panicznie boi się zostać sam. Gdy traci kontakt z towarzyszami i nie wie, gdzie się znajdują, staje się nerwowy, rozkojarzony i ma trudności z koncentracją. W każdej turze musi rzucić na atak paniki (5-15+, zależnie jak długo jest sam)",
        quote: "HALO?! CHŁOPAKI?! TO JUŻ NIE JEST ŚMIESZNE!",
      },
      {
        name: "Serce Większe Niż Topór",
        description:
          "Ludwiczek jest niezwykle lojalny. Nigdy świadomie nie porzuca swoich towarzyszy i potrafi wykazać się ogromną odwagą, gdy trzeba kogoś uratować. Łatwiej mu oprzeć się strachowi, bólowi i zastraszaniu, kiedy działa w obronie przyjaciela.",
      },
      {
        name: "Czy Mogę Iść Z Wami?",
        description:
          "Ludwiczek ma zwyczaj dołączania do grup ludzi, którzy wyglądają, jakby dokądś zmierzali. Potrafi dzięki temu znaleźć przewodników, podróżników i nowych znajomych nawet w obcym mieście. Niestety zdarza mu się ruszyć za przypadkowymi osobami, nie sprawdzając, dokąd właściwie idą. W szczególnie niefortunnych okolicznościach może nieświadomie dołączyć do bandytów, strażników lub procesji pogrzebowej.",
        quote: "Nie wiem, gdzie idziemy, ale bardzo się cieszę, że razem.",
      },
      {
        name: "Stary Krasnoludzki Upór",
        description:
          "Ludwiczek jest wytrzymały, konsekwentny i niemal niemożliwy do zniechęcenia. Gdy postanowi wykonać zadanie wymagające siły lub wytrwałości, trudno go powstrzymać. Otrzymuje premię do rzutów wtej kategorii, tym większą i bardziej ktoś nie chce by to zrobił.",
      },
      {
        name: "Weteran Wspólnych Bójek",
        description:
          "Ludwiczek kocha bójki w tawernach. A jeszcze bardziej bójki gdy sojusznik mu pomaga. Gdy atakuje cel wspólnie z sojusznikiem, otrzymuje premie do rzutu.",
        quote: "TY BIJ Z LEWEJ, JA Z PRAWEJ! TYLKO NIE ODCHODŹ ZA DALEKO!",
      },
    ],

    racialTraits: [
      {
        name: "Krew Najstarszego Klanu",
        description:
          "Ludwiczek pochodzi z najstarszego klanu krasnoludów na wyspie. Od dzieciństwa zna tradycje górnicze, krasnoludzkie obyczaje i historię rodzinnych tuneli. Potrafi rozpoznawać dawne oznaczenia, konstrukcje i ślady pracy krasnoludzkich rzemieślników. Jego pochodzenie może otwierać drzwi w krasnoludzkich społecznościach, ale wiąże się też z oczekiwaniami dotyczącymi honoru, zachowania i szacunku dla starszyzny.",
      },
      {
        name: "Kości Twarde Jak Granit",
        description:
          "Krasnoludy są krępe, mocno zbudowane i wyjątkowo odporne na fizyczne trudy. Ludwiczek dobrze znosi uderzenia, chłód, ciężkie wyposażenie i wielogodzinny marsz. Jego niski wzrost i masywna sylwetka utrudniają mu jednak pokonywanie wysokich przeszkód, dosięganie odległych przedmiotów i wykonywanie akrobatycznych manewrów wymagających lekkości.",
        quote: "NIE JESTEM NISKI. JESTEM SOLIDNIE ZBUDOWANY!",
      },
      {
        name: "Oczy Spod Góry",
        description:
          "Wzrok Ludwiczka jest przystosowany do życia w podziemnych korytarzach. Potrafi poruszać się w słabym świetle i dostrzegać kształty w ciemności znacznie lepiej niż większość ludzi. W całkowitym mroku nie rozpoznaje jednak barw ani drobnych szczegółów, a nagłe, bardzo jasne światło może go chwilowo oślepić. Dzięki wychowaniu w kopalni dobrze orientuje się też w skalnych przejściach.",
      },
    ],

    history: [
      "Ludwiczek urodził się w najstarszym klanie krasnoludów zamieszkującym wyspę. Jego rodzina należała do społeczności, która od pokoleń wydobywała rudę, budowała podziemne korytarze i uważała, że wszystko, czego nie da się naprawić młotem, prawdopodobnie nie jest warte naprawiania. Od najmłodszych lat Ludwiczek wyróżniał się niezwykłą siłą. Już jako mały krasnolud potrafił podnosić przedmioty, z którymi starsi górnicy mieli problemy, chociaż zwykle kończyło się to uszkodzeniem czegoś, czego absolutnie nie należało podnosić.",

      "Wszystko zmieniło się podczas pewnych wakacji. Rodzice Ludwiczka postanowili wybrać się do luksusowego elfiego kurortu, słynącego z leczniczych źródeł, aromatycznych kąpieli i obsługi, która potrafiła obrazić człowieka samym sposobem podania ręcznika. Uznali, że zabieranie dziecka na taki wyjazd będzie niepraktyczne, dlatego zostawili Ludwiczka w rodzinnej kopalni. Zapewnili go, że niedługo wrócą, po czym wyjechali. Dla rodziców były to zwyczajne wakacje. Dla Ludwiczka było to najstraszniejsze wydarzenie w jego dotychczasowym życiu.",

      "Z biegiem lat Ludwiczek wyrósł na potężnego barbarzyńcę. W walce okazał się niezwykle utalentowany, a jego siła i odporność budziły szacunek nawet wśród najbardziej doświadczonych krasnoludzkich wojowników. Nie bał się bólu, śmierci ani przeciwników większych od siebie. W bitewnym szale potrafił rzucić się na potwora bez chwili wahania. Jednocześnie ten sam wojownik nie potrafił spokojnie zostać sam w karczemnym pokoju, jeśli pozostali poszli na kolację bez niego. Zdarzało mu się nawet spać na podłodze wspólnej izby, ponieważ było tam więcej ludzi.",

      "Najbardziej osobliwa przygoda Ludwiczka rozpoczęła się pewnego dnia, gdy przebywał z kolegami w mieście. Towarzysze opuścili je bez niego, pozostawiając krasnoluda samego pośród obcych ulic. Ludwiczek natychmiast rozpoczął poszukiwania jakiejkolwiek grupy podróżników. Gdy zobaczył karawanę przygotowującą się do wyjazdu, bez większego zastanowienia zapytał, czy może dołączyć. Kupcy zgodzili się, widząc w nim doskonałego ochroniarza. Dopiero po pewnym czasie okazało się, że karawana podróżuje w zupełnie przeciwnym kierunku niż jego koledzy. Ludwiczek uznał jednak, że zawracanie byłoby niegrzeczne wobec nowych znajomych.",

      "Kiedy nadszedł czas wielkiej ceremonii związanej z pradawną przepowiednią, Ludwiczek przebywał na rodzinnej wyspie. Uroczystość przyciągnęła mieszkańców różnych społeczności, w tym przedstawicieli jego starego krasnoludzkiego klanu. Ludwiczek nie był szczególnie zainteresowany przepowiednią ani ratowaniem świata. Dowiedział się jednak, że na ceremonii zgromadzą się tłumy ludzi, odbędzie się wspólne świętowanie i prawdopodobnie będzie można coś zjeść. Uznał więc, że zdecydowanie warto się pojawić. Zwłaszcza że nikt nie będzie oczekiwał od niego samotnego siedzenia w domu.",

      "Podczas ceremonii magiczny kryształ rozbłysnął i wskazał cztery osoby przeznaczone do powstrzymania przebudzenia pradawnego zła. Jedną z nich okazał się Ludwiczek. Krasnolud przez chwilę wpatrywał się w kryształ, próbując zrozumieć, dlaczego wszyscy nagle patrzą właśnie na niego. Gdy wyjaśniono mu, że został wybrany do niezwykle niebezpiecznej misji, wzruszył ramionami. Niebezpieczeństwo nigdy go nie przerażało. Dopiero gdy usłyszał, że będzie musiał wyruszyć w daleką podróż, zadał najważniejsze pytanie: 'Ale nie sam, prawda?'.",

      "Kiedy dowiedział się, że ma podróżować z pozostałymi trzema wybrańcami, natychmiast się rozpromienił. Zaczął wypytywać nowych towarzyszy o imiona, ulubione potrawy i to, czy lubią spać przy wspólnym ognisku. Jego entuzjazm niekoniecznie został odwzajemniony. Wkrótce jeden z wybrańców spróbował oddalić się od grupy, lecz tajemnicza magia kryształu sprowadziła go z powrotem. Kolejna próba zakończyła się podobnie. Ludwiczek obserwował to z rosnącym zachwytem. Kiedy zrozumiał, że magiczna więź uniemożliwia członkom drużyny trwałe rozstanie, po raz pierwszy w życiu poczuł, że los naprawdę się do niego uśmiechnął.",
    ],
  },
  {
    id: "postac-5",
    color: "rgb(105, 253, 253)",
    name: "Fransua",
    title: "Mściciel od Siedmiu Boleści",
    description: [
      "Fransua to wojownik, który nie ma ciała, twarzy ani pojęcia, dlaczego wciąż istnieje. Jest żywym, lekkim skórzanym pancerzem, zamieszkanym przez wyjątkowo rozgniewaną duszę. Dawniej był kołem od wozu, później płotem, a na końcu kubkiem. Obecnie włada włócznią, potrafi walczyć z zaskakującą skutecznością i uważa się za mściciela. Problem polega na tym, że nie pamięta, komu właściwie poprzysiągł zemstę.",
      "Fransua jest wybuchowy, uparty i niezwykle drażliwy na punkcie niszczenia przedmiotów. Choć jego pancerz nie skrywa żadnego ciała, każde rozcięcie skóry sprawia mu prawdziwy ból. Nie może korzystać ze zwykłego leczenia, a ognia boi się bardziej niż śmierci, którą technicznie ma już za sobą. Z drugiej strony jest odporny na wiele problemów żywych istot, nie potrzebuje jedzenia i ma niezwykły talent do przetrwania sytuacji, w których rozsądny człowiek dawno przestałby istnieć.",
    ],
    race: "Tekstylia",
    portrait: fransuaPortrait,
    characterClass: "Wojownik",
    attacks: [
      {
        name: "Pchnięcie Włócznią",
        description: "Fransua wykonuje szybkie, precyzyjne pchnięcie włócznią.",
        quote: "Nie wiem, kim jesteś, ale na pewno masz coś na sumieniu!",
      },
      {
        name: "Skórzana Szarża",
        description:
          "Fransua rzuca się całym pancerzem na przeciwnika, uderzając go naramiennikiem lub piersią. Może odepchnąć lżejszego wroga albo wytrącić go z równowagi. ",
      },
    ],
    spellsAndAbilities: [
      {
        name: "Łatanie Krzywd",
        description:
          "Fransua skupia energię swojej duszy, by powoli zasklepić rozdarcia i uszkodzenia skórzanego pancerza. Proces przypomina zszywanie niewidzialną nicią.",
        usage: "Poza walką",
        availability: "Raz dziennie",
      },
      {
        name: "Włócznia Nieprzejednanej Zemsty",
        description:
          "Fransua wykonuje serię agresywnych pchnięć włócznią, zmuszając przeciwnika do cofania się i utrudniając mu swobodne poruszanie. Szczególnie skuteczna przeciwko wrogom próbującym uciec lub ominąć wojownika.",
        usage: "W walce",
        availability: "Dwa razy na walkę",
        quote: "NIE UCIEKAJ! JESZCZE NIE USTALIŁEM, CZY JESTEŚ WINNY!",
      },
      {
        name: "Martwy Jak Przedmiot",
        description:
          "Fransua całkowicie wycisza swoją duszę, sprawiając, że pancerz opada bezwładnie na ziemię. Wygląda wtedy jak zwyczajny, porzucony element wyposażenia. Nie oddycha, nie porusza się i nie wydaje żadnych odgłosów. Zdolność może zmylić przeciwników, strażników i nieostrożnych złodziei.",
        availability:
          "Zawsze, poza sytuacjami, gdy jego dusza jest silnie wzburzona.",
        quote:
          "Jestem tylko pancerzem. Zwyczajnym pancerzem. Tiruriru, tatata...",
      },
      {
        name: "Odruch Rozbitego Kubka",
        description:
          "Na widok niszczenia przedmiotów Fransua może wyzwolić gwałtowny impuls duchowej energii, który uderza w pobliskiego przeciwnika. Fala może przerwać jego działanie, zachwiać nim lub odrzucić go na niewielką odległość.",
        usage: "W walce",
        availability: "Raz na walkę, po zobaczeniu zniszczenia przedmiotu.",
        quote: "TO BYŁO JESZCZE DO UŻYTKU!",
      },
      {
        name: "GNIEW WSZYSTKICH POPRZEDNICH WCIELEŃ",
        description:
          "Fransua przypomina sobie wszystkie upokorzenia swojego istnienia: roztrzaskany wóz, połamaną deskę płotu i kubek rozbity przez pijanego trolla. Jego dusza wpada w szał, a pancerz zaczyna poruszać się z przerażającą szybkością. Dostaje bonusy do rzutów",
        usage: "W walce",
        availability: "Trzy razy na kampanie",
        quote: "BYŁEM KOŁEM! BYŁEM PŁOTEM! BYŁEM KUBKIEM! I MAM TEGO DOSYĆ!",
      },
    ],
    traits: [
      {
        name: "Szacunek do Rzeczy",
        description:
          "Fransua traktuje przedmioty z niezwykłą troską. Potrafi dostrzec uszkodzenia wyposażenia, zauważyć ślady niewłaściwego użytkowania i ocenić, czy przedmiot nadaje się jeszcze do naprawy. Często sprzeciwia się wyrzucaniu nawet kompletnie bezużytecznych rzeczy.",
        quote: "Ten stołek ma jeszcze przed sobą całe życie!",
      },
      {
        name: "Zemsta Bez Adresata",
        description:
          "Fransua jest przekonany, że ktoś musi odpowiedzieć za jego cierpienia, lecz nie potrafi wskazać konkretnego winowajcy. Łatwo daje się sprowokować wzmiankami o bandytach, trollach i krowach. Może błędnie podejrzewać przypadkowe osoby, ale jego obsesja pomaga mu również wytrwale tropić rzeczywistych sprawców.",
        quote:
          "Wiem, że to ktoś zrobił. Muszę tylko ustalić kto. I co dokładnie.",
      },
      {
        name: "Praktyka Czyni Przedmiot",
        description:
          "Dzięki doświadczeniu jako koło, płot i kubek Fransua ma zaskakująco praktyczną wiedzę o konstrukcji prostych przedmiotów. Potrafi zauważać słabe punkty drewnianych przeszkód, oceniać stabilność wozów oraz rozpoznawać źle wykonane naczynia. Nie oznacza to jednak, że umie je naprawiać.",
      },
      {
        name: "Nadwrażliwość na Trzaski",
        description:
          "Dźwięk łamanego drewna, tłuczonego szkła lub rozdzieranej skóry potrafi wywołać u Fransua gwałtowną reakcję. W takich chwilach trudniej mu zachować spokój, działać dyskretnie i prowadzić rozsądne negocjacje. Szczególnie irytuje go niszczenie rzeczy bez wyraźnego powodu.",
      },
      {
        name: "Nie Ma Twarzy, Nie Ma Wstydu",
        description:
          "Fransua nie posiada mimiki ani normalnych ludzkich odruchów, dzięki czemu trudno odczytać jego emocje i zamiary. Może skutecznie blefować lub zachować pozorny spokój w niebezpiecznej sytuacji. Z drugiej strony jest kurwa żywą zbroją, trudno jest mu zaufać.",
        quote: "Patrz mi w oczy, kiedy do ciebie mówię! ...A, nieważne.",
      },
    ],
    racialTraits: [
      {
        name: "Dusza Związana ze Skórą",
        description:
          "Fransua jest duszą zamieszkującą lekki skórzany pancerz. Nie ma ciała ani organów, a jego świadomość jest związana bezpośrednio z materiałem. Posiada mniejszą wytrzymałość niż zwykli wojownicy, ponieważ każde uszkodzenie pancerza bezpośrednio rani jego duszę. Nie krwawi i nie odczuwa bólu narządów, których nie posiada. Jeśli pancerz zostanie całkowicie zniszczony, jego istnienie jest zagrożone.",
      },
      {
        name: "Nieżywy, Ale Nie Niezniszczalny",
        description:
          "Fransua nie musi oddychać, jeść, pić ani spać w biologicznym znaczeniu. Jest odporny na zwykłe choroby, trucizny pokarmowe i inne dolegliwości wymagające żywego organizmu. Nie może jednak odzyskiwać zdrowia za pomocą zwykłych mikstur, zaklęć leczniczych ani bandaży. Regeneruje się naturalnie tylko raz dziennie podczas odpoczynku.",
        quote:
          "Nie, nie napiję się. Ostatnim razem, kiedy byłem naczyniem, źle się to skończyło.",
      },
      {
        name: "Łatwopalna Egzystencja",
        description:
          "Skórzany pancerz jest szczególnie podatny na działanie ognia. Płomienie powodują u Fransua wyjątkowo dotkliwe uszkodzenia, a intensywne ciepło może osłabiać jego koncentrację. Fransua panicznie boi się ognia, przez co trudniej mu zbliżać się do pożarów, płonących przeciwników i niebezpiecznych źródeł ciepła. Zwykłe pochodnie również budzą jego nieufność.",
        quote: "ODSUŃ TO! JA JESTEM ZE SKÓRY, IDIOTO!",
      },
      {
        name: "Pusty w Środku",
        description:
          "Fransua porusza się dzięki duchowej energii, która utrzymuje elementy pancerza w kształcie przypominającym ludzką sylwetkę. Może władać włócznią, poruszać się i wykonywać czynności niewymagające biologicznego ciała. Jego wnętrze jest jednak całkowicie puste, dzięki czemu niektóre ataki wymierzone w organy są nieskuteczne. Nie posiada naturalnego dotyku, smaku ani węchu, a precyzyjne manipulowanie drobnymi przedmiotami sprawia mu trudność. Nie starzeje się biologicznie, lecz jego pancerz nadal ulega zużyciu.",
      },
    ],
    history: [
      "Fransua nie urodził się w zwyczajny sposób. Nie miał rodziców, dzieciństwa ani pierwszych wspomnień z rodzinnego domu. Jego historia zaczęła się w warsztacie kołodzieja, gdzie z kawałka porządnego drewna wykonano koło do wozu. Było to solidne koło, dobrze wyważone i przeznaczone do wieloletniej służby. Fransua, choć jeszcze wtedy nieświadomy swojego istnienia, miał przed sobą obiecującą karierę w transporcie.",

      "Kariera ta zakończyła się wyjątkowo szybko. Wóz, do którego przymocowano koło, został napadnięty przez bandytów. Podczas napaści pojazd roztrzaskano, a jego części rozrzucono po drodze. Koło, które miało przemierzyć setki traktów, zakończyło podróż w przydrożnym rowie. Nikt szczególnie się tym nie przejął, ponieważ wszyscy byli bardziej zainteresowani losem kupców i przewożonego towaru.",

      "Jakiś czas później ocalałe fragmenty drewna znalazł gospodarz, który uznał, że szkoda marnować dobry materiał. Z dawnego koła wykonano kawałek płotu otaczającego pastwisko. Fransua otrzymał więc drugą szansę na spokojną, pożyteczną egzystencję. Niestety pewna krowa postanowiła oprzeć się o ogrodzenie z siłą zdecydowanie przekraczającą jego możliwości konstrukcyjne. Płot pękł, krowa przeszła dalej, a gospodarz stwierdził jedynie, że drewno musiało być kiepskie.",

      "Z połamanych fragmentów płotu udało się odzyskać wystarczająco dużo drewna, by wykonać niewielki kubek. Było to już trzecie zastosowanie tego samego materiału i, jak się później okazało, najbardziej upokarzające. Kubek trafił do karczmy, gdzie służył do podawania napojów klientom o bardzo różnym poziomie kultury osobistej. Pewnego wieczoru pijany troll, niezadowolony z zawartości naczynia, roztrzaskał je o podłogę. Dla pozostałych gości był to zwyczajny karczemny incydent. Dla Fransua była to ostatnia kropla.",

      "Nikt nie potrafi wyjaśnić, dlaczego akurat wtedy wydarzyło się coś nadprzyrodzonego. Być może drewno przez lata nasiąkało resztkami magii, być może świat ma ograniczoną cierpliwość do niszczenia tych samych przedmiotów, a być może po prostu trafił się wyjątkowo zły dzień. Wśród szczątków kubka narodziła się świadoma, wściekła dusza. Fransua nagle pamiętał wszystkie swoje poprzednie wcielenia i każde kolejne zniszczenie. Nie wiedział, kim jest, ale doskonale wiedział, że ma dość.",

      "Dusza potrzebowała czegoś, czym mogłaby się poruszać. Obok leżał lekki skórzany pancerz należący do jednego z wojowników przebywających w karczmie. Fransua bez zastanowienia wniknął w jego skórzane elementy i po raz pierwszy stanął na nogach, których właściwie nie posiadał. Chwycił porzuconą włócznię i rozpoczął zemstę. Nie była to zemsta przemyślana ani szczególnie sprawiedliwa. W napadzie furii wymordował wszystkich obecnych w karczmie, nie rozróżniając winnych od przypadkowych świadków. Gdy gniew wreszcie opadł, pozostał pośród zniszczonych mebli, rozbitych naczyń i ciał, nie mając pojęcia, co właściwie powinien zrobić dalej.",

      "Fransua opuścił karczmę i postanowił kontynuować swoją zemstę. Problem pojawił się niemal natychmiast: nie potrafił ustalić, na kim dokładnie powinien się mścić. Bandyci zniszczyli wóz, krowa połamała płot, a troll rozbił kubek. Każde z tych wydarzeń miało innego sprawcę, a większości z nich Fransua nigdy świadomie nie widział. Zaczął więc podróżować od miejscowości do miejscowości, wypytując o bandytów, trolle i wyjątkowo agresywne bydło. Jego śledztwo nie przynosiło większych rezultatów, za to regularnie prowadziło do nieporozumień.",

      "W końcu Fransua usłyszał o wielkiej uroczystości odbywającej się na odległej wyspie. Podobno mieli zebrać się tam przedstawiciele różnych krain, podróżnicy, wojownicy i ludzie posiadający wiedzę o dawnych wydarzeniach. Fransua uznał, że wśród tak licznego zgromadzenia z pewnością znajdzie kogoś, kto wie coś o napadzie na wóz, zniszczonym płocie albo pijanym trollu. Dostał się na wyspę statkiem, udając przez część podróży zwyczajny pancerz przewożony wśród bagaży. Kiedy marynarz próbował przenieść go bliżej kuchennego pieca, Fransua gwałtownie zaprotestował, kończąc tym samym swoją karierę przedmiotu nieożywionego.",

      "Na wyspie trafił na uroczystą ceremonię poświęconą pradawnej przepowiedni. Początkowo nie interesowało go ratowanie świata ani starożytne zło. Zajmował się obserwowaniem zgromadzonych i zastanawianiem się, czy któryś z nich nie wygląda przypadkiem na właściciela podejrzanej krowy. Wszystko zmieniło się, gdy magiczny kryształ rozbłysnął i wskazał cztery osoby przeznaczone do ocalenia świata. Jedną z nich był pusty skórzany pancerz trzymający włócznię. Fransua uznał to za prowokację i zażądał wyjaśnień, dlaczego kolejny przedmiot próbuje ingerować w jego życie.",

      "Początkowo Fransua odmówił udziału w wyprawie. Stwierdził, że ma własną zemstę do wykonania, i ruszył w przeciwnym kierunku. Po pewnym czasie w niewytłumaczalny sposób znalazł się z powrotem przy pozostałych wybrańcach. Powtórzył próbę, tym razem wybierając inną drogę, lecz rezultat był identyczny. Odkrycie magicznej więzi wywołało w nim kolejny wybuch gniewu, tym razem skierowany przeciwko kryształowi. Ostatecznie pogodził się z koniecznością podróżowania z drużyną, choć wciąż uważa całą sytuację za osobistą zniewagę. Nie ufa pozostałym wybrańcom, ale szybko zauważa, że mogą pomóc mu znaleźć sprawców dawnych krzywd. Poza tym, jeśli naprawdę nadciąga starożytne zło, istnieje spora szansa, że po drodze ktoś zniszczy coś wartościowego. A Fransua nie zamierza już nigdy pozwolić, żeby takie rzeczy uchodziły bezkarnie.",
    ],
  },
  {
    id: "Bogdan",
    color: "rgb(255, 133, 245)",
    name: "Bogdan",
    title: "Bogaty i Umyty",
    portrait: bogdanPortrait,
    description: [
      "Bogdan jest człowiekiem, szermierzem, dżentelmenem i żywym dowodem na to, że pieniądze nie kupują inteligencji. Za to kupują doskonałe mydło, eleganckie ubrania i miecz, którym można przyłożyć komuś w mordę. Bogdan jest niezwykle bogaty, nieskazitelnie czysty i absolutnie przekonany, że te dwie cechy czynią go lepszym od większości żyjących istot. Nie jest szczególnie bystry, ale nadrabia to pewnością siebie, znakomitym wyszkoleniem szermierczym i wyjątkowo prostym podejściem do rozwiązywania problemów: jeśli czegoś nie rozumie, prawdopodobnie należy to wyzwać na pojedynek..",
      "Największą dumą Bogdana jest jego ród. Potrafi godzinami opowiadać o swoich przodkach, którzy według niego byli najwspanialszymi wojownikami, najbogatszymi arystokratami i najczyściejszymi ludźmi w historii. Nie wiadomo, ile z tych opowieści jest prawdą, ponieważ Bogdan regularnie myli imiona, pokolenia i wydarzenia historyczne. Jednego dnia jego pradziad pokonał smoka, drugiego smok był tylko wyjątkowo dużym koniem. Mimo ograniczonego intelektu Bogdan jest naprawdę niebezpiecznym szermierzem. Ma doskonały refleks, nie boi się przeciwników i jest umyty",
    ],
    race: "Człowiek",
    characterClass: "Wojownik",
    attacks: [
      {
        name: "Szlacheckie Cięcie",
        description:
          "Bogdan wykonuje szybkie, precyzyjne cięcie swoim eleganckim mieczem. To autentyczna technika szermiercza, której nauczył się od najlepszych nauczycieli, jakich można kupić za pieniądze. Jest skuteczna zarówno przeciw opancerzonym przeciwnikom, jak i zwykłym chamom.",
        quote: "Mój pradziad tak kiedyś smoka przeciął. Na pół. Wzdłuż!",
      },
      {
        name: "Z Liścia po Pańsku",
        description:
          "Bogdan wymierza przeciwnikowi potężny cios otwartą dłonią lub rękawiczką. Uderzenie potrafi zachwiać przeciwnikiem i przerwać mu wykonywaną czynność. Bogdan uważa ten atak za bardziej elegancki od zwykłego bicia pięścią, choć w praktyce używa go z podobną siłą.",
      },
    ],
    spellsAndAbilities: [
      {
        name: "Pieniądze Rozwiązują Problemy",
        description:
          "Bogdan wyciąga sakiewkę i próbuje rozwiązać problem za pomocą pieniędzy. Może przekupić strażnika, wynająć pomoc, zdobyć informacje albo przekonać kogoś do współpracy. Zdolność jest wyjątkowo skuteczna wobec osób, które rzeczywiście można przekupić. Niestety Bogdan nie zawsze rozumie, że nie wszystko jest na sprzedaż.",
        usage: "Zawsze",
        availability: "Zawsze, dopóki Bogdan posiada pieniądze.",
      },
      {
        name: "Proszę Się Odsunąć, Szermierz Idzie",
        description:
          "Bogdan rozpoczyna serię błyskawicznych pchnięć i szerokich zamachów, zmuszając pobliskich przeciwników do cofnięcia się. Dzięki doskonałemu wyszkoleniu potrafi wywalczyć przestrzeń dla siebie i swoich towarzyszy, nawet gdy walczy z kilkoma napastnikami.",
        usage: "W walce",
        availability: "Raz na walkę.",
      },
      {
        name: "Rodowa Technika Numer Siedem",
        description:
          "Bogdan wykonuje niezwykle efektowną kombinację szermierczą, przekazywaną rzekomo w jego rodzinie od siedemnastu pokoleń. Seria zwodów kończy się potężnym pchnięciem, zdolnym przełamać obronę nawet doświadczonego wojownika. Bogdan nie potrafi wyjaśnić, dlaczego technika nazywa się numerem siedem, skoro nie zna pozostałych sześciu.",
        usage: "W walce",
        availability: "Dwa razy na walkę.",
        quote:
          "Tego mnie nauczył dziadek! Znaczy nauczyciel. Ale dziadek mu zapłacił!",
      },
      {
        name: "No i umyty",
        description:
          "Bogdan poświęca chwilę na poprawienie stroju, wyprostowanie pleców i doprowadzenie swojego wyglądu do perfekcji. Dostaje premię do przekonywania każdego, kto nie jest biedakiem.",
        usage: "Poza walką",
        availability: "Dwa razy dziennie, dopóki ma mydło",
      },
      {
        name: "Honor Bogatych i Umytych",
        description:
          "Kiedy ktoś publicznie obrazi rodzinę Bogdana, nazwie go biedakiem albo zakwestionuje jego higienę, szermierz wpada w szał bitewny. Niestety jego urażona duma sprawia, że skupia się niemal wyłącznie na osobie, która go obraziła.",
        usage: "W walce",
        availability:
          "Raz na walkę, wyłącznie po autentycznej obrazie jego honoru.",
        quote: "MOŻESZ MNIE NAZWAĆ GŁUPIM, ALE BRUDNYM?!",
      },
    ],

    traits: [
      {
        name: "Bogaty z Domu",
        description:
          "Bogdan wychował się w ogromnym dostatku i doskonale zna zwyczaje bogatych ludzi. Potrafi rozpoznać kosztowności, ocenić jakość luksusowych przedmiotów i zachować się na arystokratycznym przyjęciu. Jest też przekonany, że wszyscy posiadają własną służbę, a bieda jest czymś, co można rozwiązać kupnem większego domu.",
        quote: "Nie masz pieniędzy? A próbowałeś wziąć ze skarbca?",
      },
      {
        name: "Umyty z Wyboru",
        description:
          "Bogdan traktuje higienę jak święty obowiązek. Zawsze ma przy sobie mydło, pachnidła i czystą chusteczkę. Dzięki temu łatwiej zdobywa sympatię osób ceniących schludność i potrafi rozpoznać zaniedbane lub niehigieniczne otoczenie. Jednak kontakt z błotem, ściekami albo wyjątkowo brudnymi ludźmi potrafi całkowicie odwrócić jego uwagę od ważniejszych spraw.",
      },
      {
        name: "Mózg Gładki Jak Marmur",
        description:
          "Bogdan jest człowiekiem niezwykle prostym. Ma poważne problemy ze zrozumieniem skomplikowanych planów, metafor, zagadek i politycznych intryg. Łatwo go oszukać, jeśli kłamstwo brzmi wystarczająco pewnie. Z drugiej strony jego bezpośredniość sprawia, że rzadko daje się sparaliżować nadmiernym analizowaniem sytuacji.",
        quote: "Nie rozumiem. To mam go uderzyć czy nie?",
      },
      {
        name: "Mój Pradziad Był Lepszy",
        description:
          "Bogdan zna niezliczone opowieści o swoich przodkach i przy każdej okazji porównuje do nich obecne wydarzenia. Potrafi wykorzystać nazwisko rodowe do zdobycia uznania wśród arystokracji, a czasem nawet przywołać przydatną rodzinną anegdotę. Niestety bardzo często przerywa rozmowy, by opowiedzieć historię zupełnie niezwiązaną z tematem. Próby podważania wielkości jego przodków traktuje jako osobistą zniewagę.",
        quote:
          "To nic! Mój prapradziad kiedyś pokonał pięćdziesięciu takich jak ty. Jedną ręką. Drugą jadł.",
      },
      {
        name: "Honorowy Awanturnik",
        description:
          "Bogdan uwielbia bójki, pojedynki i wszelkie okazje do udowodnienia swojej wyższości. Łatwo sprowokować go do walki, szczególnie gdy ktoś zachowuje się wobec niego bezczelnie. Jednocześnie ma własny, prosty kodeks honorowy: nie lubi atakować bezbronnych i nie toleruje tchórzliwego znęcania się nad słabszymi. Potrafi stanąć w obronie towarzysza, nawet jeśli nie rozumie, o co właściwie poszło.",
      },
    ],

    racialTraits: [
      {
        name: "Człowiek",
        description:
          "Bogdan jest człowiekiem. Zwykłym, najzwyklejszym człowiekiem. Ma dwie ręce, dwie nogi i nie posiada żadnych magicznych właściwości.",
      },
      {
        name: "Ludzka Wszechstronność",
        description:
          "Ludzie potrafią przystosować się do niezwykle różnych warunków i profesji. Bogdan może stosunkowo szybko przyswajać praktyczne umiejętności, zwłaszcza te wymagające ćwiczeń i powtarzania. Nie oznacza to jednak, że równie łatwo zrozumie ich teoretyczne podstawy.",
      },
    ],

    history: [
      "Bogdan urodził się w niezwykle zamożnej ludzkiej rodzinie, której majątek był tak wielki, że nikt od pokoleń nie musiał zastanawiać się nad ceną chleba. Bogdan zresztą przez większość dzieciństwa nie wiedział, że chleb ma cenę. Wychowywał się w ogromnej rezydencji pełnej służby, kosztownych mebli i portretów przodków. Od najmłodszych lat wpajano mu dwie podstawowe prawdy: jego rodzina jest wyjątkowa, a porządny człowiek powinien być zawsze czysty. Bogdan zapamiętał obie doskonale. Pozostała część edukacji poszła nieco gorzej.",

      "Jako dziecko Bogdan wykazywał niezwykłą niechęć do nauki. Czytanie uważał za stratę czasu, matematykę za niepotrzebną komplikację, a geografię za zbiór miejsc, do których można pojechać, jeśli ma się wystarczająco dużo pieniędzy. Jego nauczyciele próbowali różnych metod, lecz większość ostatecznie dochodziła do wniosku, że niektóre umysły pozostają odporne na wiedzę. Bogdan nie był jednak leniwy. Po prostu znacznie bardziej interesowały go miecze, pojedynki i opowieści o rodzinnych bohaterach.",

      "Najważniejszym elementem wychowania Bogdana były historie jego przodków. Według rodzinnych opowieści niemal każdy z nich był wielkim wojownikiem, znakomitym arystokratą albo człowiekiem tak bogatym, że mógłby kupić niewielkie królestwo bez konieczności sprawdzania zawartości sakiewki. Bogdan słuchał tych historii z zachwytem. Z czasem zaczął je samodzielnie opowiadać, dodając coraz więcej szczegółów. Nie zawsze pamiętał, który przodek dokonał którego czynu, dlatego niektóre rodzinne legendy zaczęły się ze sobą łączyć. W jego wersji historii jeden z pradziadów był jednocześnie słynnym szermierzem, pogromcą smoka i wynalazcą wyjątkowo dobrego mydła.",

      "Dorastający Bogdan szybko odkrył trzy największe przyjemności życia: posiadanie pieniędzy, utrzymywanie nieskazitelnej czystości i bicie się z ludźmi, którzy jego zdaniem na to zasługiwali. Trzecia przyjemność obejmowała zaskakująco szeroką grupę osób. Wystarczyło nieodpowiednie spojrzenie, niegrzeczny komentarz albo sugestia, że któryś z jego przodków nie był aż tak wspaniały. Bogdan nie uważał się jednak za awanturnika. W jego przekonaniu był człowiekiem honoru, który po prostu wyjątkowo często spotykał ludzi wymagających natychmiastowego pojedynku.",

      "Pewnego dnia Bogdan usłyszał o wielkiej ceremonii organizowanej na odległej wyspie. Mówiono o pradawnej przepowiedni, potężnym magicznym krysztale i niezwykle ważnym wydarzeniu, które miało przyciągnąć gości z wielu krain. Bogdan nie zainteresował się szczególnie przepowiednią, ponieważ nie wiedział dokładnie, czym przepowiednia różni się od zwykłego ogłoszenia. Zainteresowało go natomiast słowo 'uroczystość'. Uznał, że człowiek jego pochodzenia powinien uczestniczyć we wszystkich ważnych wydarzeniach. Kazał więc przygotować podróż, spakować eleganckie stroje, wypolerować broń i zabrać odpowiednią ilość mydła. Na pytanie, ile mydła będzie odpowiednią ilością, odpowiedział: 'Więcej'.",

      "Po przybyciu na wyspę Bogdan natychmiast zaczął zachowywać się tak, jakby był jednym z najważniejszych zaproszonych gości. Przedstawiał się pełnym nazwiskiem rodowym, którego długość zmieniała się w zależności od jego nastroju, i opowiadał przypadkowym ludziom o dokonaniach przodków. Sama ceremonia zrobiła na nim spore wrażenie, choć nie do końca rozumiał jej znaczenie. Kiedy kapłani zaczęli mówić o starożytnym złu i losach świata, Bogdan uznał, że przemówienie jest stanowczo za długie. Zastanawiał się już, czy wypada wyzwać któregoś z organizatorów na pojedynek, kiedy kryształ rozbłysnął.",

      "Magiczny kryształ wskazał cztery osoby przeznaczone do ocalenia świata. Jedną z nich był Bogdan. Zgromadzeni zareagowali zdumieniem, kapłani powagą, a Bogdan zadowolonym uśmiechem. Nie był ani trochę zaskoczony. W jego przekonaniu było oczywiste, że tak ważna przepowiednia musi uwzględniać przedstawiciela jego znakomitego rodu. Zapytał jedynie, czy otrzyma z tej okazji jakiś tytuł, czy przewidziano uroczysty bankiet i kto będzie odpowiadał za czyszczenie jego ubrań podczas ratowania świata. Gdy dowiedział się, że wyprawa może być niebezpieczna, ucieszył się. Wreszcie pojawiła się okazja do porządnej bójki.",

      "Entuzjazm Bogdana nieco osłabł, kiedy poznał pozostałych wybrańców i dowiedział się, że będzie musiał z nimi podróżować. Nie miał nic przeciwko towarzystwu, ale uważał, że drużyna powinna prezentować odpowiedni poziom higieny i szacunku dla jego przodków. Początkowo uznał, że jeśli warunki wyprawy okażą się niewygodne, po prostu wróci do domu. Szybko odkrył jednak działanie magicznej więzi. Kiedy spróbował oddalić się od pozostałych, tajemnicza moc sprowadziła go z powrotem do drużyny. Bogdan powtórzył próbę, ponieważ uznał, że za pierwszym razem musiał pomylić drogę. Za drugim razem podejrzewał czary. Za trzecim wyzwał kryształ na pojedynek.",

      "Ostatecznie Bogdan zaakceptował swoje nowe przeznaczenie, choć nadal nie rozumiał, dlaczego ratowanie świata wymaga tak wielu niewygód. Postanowił potraktować wyprawę jako okazję do zapisania się w historii rodu i udowodnienia, że jest równie wielkim wojownikiem jak jego przodkowie. Zamierza chronić towarzyszy, pokonywać potwory, wygrywać pojedynki i dbać o to, by cała drużyna wyglądała przyzwoicie. Nie wie jeszcze, czym dokładnie jest starożytne zło ani dlaczego chce się przebudzić. Wie natomiast, że jeśli spróbuje zniszczyć świat, będzie musiało najpierw zmierzyć się z Bogdanem. A Bogdan jest bogaty, umyty i ma bardzo ostry miecz.",
    ],
  },
];
