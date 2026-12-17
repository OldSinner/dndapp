import type { CharacterEntry } from "./vanneaher";

export const elytria = {
  name: "Elytria",
  title: "Ta, Która Rozmawia z Ciemnością",
  race: "Nocny elf",
  characterClass: "Czarodziejka",
  description: [
    "Elytria jest czarodziejką, której łagodny uśmiech oraz spokojne usposobienie zupełnie nie pasują do sił, jakimi włada. Jest uprzejma, cierpliwa i raczej unika konfliktów. Zazwyczaj można ją spotkać, gdy spokojnie czyta książkę, zbiera zioła albo prowadzi cichą rozmowę z kimś, kogo nikt poza nią nie widzi. Większość ludzi uważa, że ma zwyczaj mówienia do siebie. W rzeczywistości rozmawia z istotami zamieszkującymi mrok, a niektóre z nich pamiętają czasy, kiedy bogowie byli jeszcze młodzi.",
    "Za jej pogodnym usposobieniem kryje się niebezpieczna obsesja. Elytria od lat poszukuje istoty odpowiedzialnej za śmierć swojej najlepszej przyjaciółki, Sizi, i nie zamierza spocząć, dopóki nie wymierzy sprawiedliwości oraz nie znajdzie sposobu na przywrócenie jej do życia. W tym celu zgłębia zakazaną nekromancję i zawiera coraz bardziej ryzykowne układy z mrocznymi bytami. Czarna magia powoli wyniszcza jej ciało i umysł, lecz Elytria traktuje to jak drobną niedogodność. Problem pojawia się dopiero wtedy, gdy korzysta ze zbyt potężnych zaklęć. Jej spokojna natura ustępuje wtedy miejsca agresji, impulsywności i niepokojącej satysfakcji z zadawania cierpienia.",
  ] as string[],
  attacks: [
    {
      name: "Dotyk Rozkładu",
      description:
        "Elytria skupia mroczną energię w dłoni i dotyka przeciwnika, powodując gwałtowne obumieranie tkanek w miejscu kontaktu. Nieskutecze przeciw martwym.",
    },
    {
      name: "Szept zza Grobu",
      description:
        "Elytria wypowiada krótkie zaklęcie w języku umarłych, posyłając w stronę przeciwnika smugę czarnej energii. Uderzenie rani ciało i wywołuje chwilowe uczucie przejmującego chłodu. Czasami wraz z pociskiem słychać obcy szept, którego treści nawet Elytria nie potrafi wyjaśnić.",
    },
  ],
  spellsAndAbilities: [
    {
      name: "Wołanie do Ciemności",
      description:
        "Elytria prosi mroczne siły o pomoc. Jeśli odpowiedzą przychylnie, ciemność atakuje przeciwnika lub osłania sojusznika. Jeśli jednak uznają, że przeszkadza im w czymś ważnym, kierują swoją energię przeciwko samej Elytrii. Czasami po prostu nikt nie odbiera.",
      usage: "Dwa razy dziennie",
      availability: "W walce",
      quote:
        "Ciemność wzywa... ale rozmawiałam przez telefon, więc nie odebrałam. Próbowałam oddzwonić, ale włączyła się automatyczna sekretarka. Krzyczałam: „Odbierz, Ciemność!”, ale mnie zignorowała. ",
    },
    {
      name: "Ręce Tych, Którzy Zostali",
      description:
        "Z ziemi wyłaniają się upiorne dłonie, które chwytają przeciwników za nogi, spowalniając ich lub chwilowo unieruchamiając. Niektóre ręce bywają wyjątkowo nachalne i niechętnie puszczają swoje ofiary.",
      usage: "Dwa razy dziennie",
      availability: "W walce",
      quote: "Tylko go przytrzymajcie. Rączki na kołdre!",
    },
    {
      name: "Maruda zza grobu",
      description:
        "Elytria przywołuje z ziemi zrzędliwego nieumarłego, który zaczyna głośno krytykować wybranego przeciwnika. Wytyka mu błędy, obraża jego umiejętności i komentuje każdy nieudany ruch. Rozproszony przeciwnik ma trudności ze skupieniem się na walce. Niestety, nieumarły czasami zaczyna krytykować również Elytrię.",
      usage: "Razy dziennie",
      availability: "W walce",
    },
    {
      name: "Konsultacja z Otchłanią",
      description:
        "Elytria kontaktuje się z mrocznymi istotami, próbując zdobyć informacje, których nie da się uzyskać zwykłymi sposobami. Niestety, jej rozmówcy nie zawsze mówią prawdę, a niektórzy zwyczajnie lubią ją wkręcać.",
      usage: "Razy dziennie",
      availability: "Poza walką",
      quote: "Chwileczkę, znam gościa, co zna gościa, który to ogarnie.",
    },
    {
      name: "Sizi, Pomóż Mi!",
      description:
        "Elytria przywołuje kościotrupa, któremu na czole przykleiła kartkę z napisem 'SIZI'. Szkielet potrafi atakować, zasłaniać czarodziejkę i wykonywać proste polecenia, ale jest wyjątkowo niezdarny. Czasami gubi kończyny, atakuje niewłaściwy cel albo rozpada się w najmniej odpowiednim momencie. Elytria doskonale wie, że to nie jest prawdziwa Sizi, ale i tak traktuje szkieleta z niepokojącą czułością.",
      usage: "Raz dziennie",
      availability: "W walce i poza walką",
      quote: "Sizi! Wróciłaś! ...Och, znowu nie ta.",
    },
  ],
  traits: [
    {
      name: "Niewinna Jak Baranek",
      description:
        "Elytria jest niezwykle uprzejma, cierpliwa i sprawia wrażenie osoby, która nigdy nie zrobiłaby nikomu krzywdy. Łatwiej zdobywa zaufanie nieznajomych, uspokaja zdenerwowane osoby i łagodzi konflikty.",
    },
    {
      name: "Przyjaciół ja, w zaśwaitach mam",
      description:
        "Elytria niemal nigdy nie jest sama. Towarzyszą jej głosy mrocznych istot, z którymi prowadzi zwyczajne rozmowy, czasem nawet podczas posiłków lub ważnych spotkań. Dzięki temu może zauważać subtelne ślady nadnaturalnej obecności i otrzymywać niespodziewane wskazówki.",
    },
    {
      name: "To Tylko Drobna Dolegliwość",
      description:
        "Wieloletnie korzystanie z nekromancji sprawiło, że Elytria przywykła do bólu, chłodu i stopniowego wyniszczania własnego ciała. Potrafi zachować skupienie mimo cierpienia i jest odporna na zastraszanie fizycznymi torturami.",
      quote: "Och, to? Od tygodnia tak wygląda. Chyba się goi.",
    },
    {
      name: "Pęknięcia w Masce",
      description:
        "Im częściej Elytria używa czarnej magii, tym bardziej mroczne siły wpływają na jej zachowanie. Początkowo staje się złośliwa, później agreswyna a na końcu brutalna i okrutna. Aby powstrzymać eskalację, musi rzucać.",
      quote: "Powiedziałam, że wszystko jest w porządku. PRZESTAŃ PYTAĆ.",
    },
    {
      name: "Grzeczna Dziewczynka z Zakonu",
      description:
        "Wychowanie w surowym zakonie nauczyło Elytrię dyscypliny, cierpliwości i szacunku wobec ustalonych procedur. Gdy ktoś mówi do niej tonem surowego przełożonego, potrafi odruchowo się podporządkować, zanim przypomni sobie, że nie musi.",
      quote: "Tak, oczywiście... Zaraz, właściwie dlaczego mam to zrobić?",
    },
  ],

  racialTraits: [
    {
      name: "Widzenie w Ciemności",
      description:
        "Elytria widzi w ciemności znacznie lepiej niż większość ras, dzięki czemu potrafi dostrzec przeciwników, pułapki i ukryte przejścia bez źródła światła. W końcu nie każdy potrzebuje pochodni, żeby nie wpaść do studni.",
    },
    {
      name: "Feyskie Pochodzenie",
      description:
        "Elytria ma przewagę w obronie przed zauroczeniem magicznym, a magia nie potrafi łatwo odebrać jej kontroli nad własnym umysłem. Trudno zmanipulować kogoś, kto i tak uważa, że wszystkie pomysły były jego.",
    },
    {
      name: "Dziedzictwo Zmierzchu",
      description:
        "Nocne elfy posiadają naturalną więź z magią cienia, dzięki której łatwiej ukrywają swoją obecność w półmroku i subtelnie manipulują otaczającą je ciemnością.",
    },
  ] as CharacterEntry[],
  history: [
    "Elytria przyszła na świat w Zakonie Cichego Zmierzchu, odizolowanej wspólnocie nocnych elfów, która wierzyła, że jedyną drogą do duchowej doskonałości są dyscyplina, posłuszeństwo i całkowita kontrola nad własnymi emocjami. Życie w zakonie było podporządkowane ścisłym zasadom. Każdy dzień rozpoczynał się modlitwą, po której następowały nauka, praca i kolejne modlitwy. Nawet drobne przewinienia spotykały się z karami, najczęściej dodatkowymi obowiązkami, postem lub wielogodzinnym milczeniem. Elytria od najmłodszych lat była wzorową wychowanką. Nigdy nie spóźniała się na zajęcia, nie kwestionowała poleceń i nie sprawiała problemów. Nie dlatego, że szczególnie kochała zakonny porządek. Po prostu szybko zrozumiała, że najłatwiej żyje się tym, których nikt nie zauważa.",

    "Wszystko zmieniło się, gdy Elytria miała dziesięć lat. Do zakonu trafiła dziewczynka imieniem Sizi, która pod niemal każdym względem stanowiła jej przeciwieństwo. Była głośna, ciekawska, uparta i posiadała niezwykły talent do znajdowania problemów nawet w pomieszczeniach, w których teoretycznie nie było niczego interesującego. Już pierwszego dnia otrzymała karę za zadawanie pytań podczas obowiązkowego milczenia. Drugiego dnia zapytała, dlaczego obowiązkowe milczenie jest obowiązkowe. Trzeciego dnia Elytria została wyznaczona do pilnowania jej podczas porządkowania biblioteki. Wbrew wszelkim oczekiwaniom właśnie wtedy rozpoczęła się ich przyjaźń.",

    "Gdy dziewczęta miały około szesnastu lat, Sizi oznajmiła, że zamierza opuścić zakon. Miała dość zakazów, kar i życia, w którym każdy kolejny dzień wyglądał dokładnie tak samo. Chciała zobaczyć świat, poznać ludzi i przekonać się, czy poza murami zakonu rzeczywiście istnieje tyle niebezpieczeństw, ile opisywali przełożeni. Elytria początkowo odmówiła. Ale ostatecznie, kilka dni później obie wymknęły się nocą przez boczną bramę.",

    "Pierwsze tygodnie wolności były chaotyczne, trudne i cudowne. Dziewczęta nie miały pieniędzy, doświadczenia ani szczególnie rozsądnego planu. Podejmowały dorywcze prace, spały w tanich gospodach i odkrywały rzeczy, które dla zwykłych podróżników były zupełnie oczywiste. Do tragedii doszło pewnej nocy, dziwna mroczna istota dopadła Sizi. Elytria próbowała jej pomóc, lecz była bezsilna wobec siły, której nie potrafiła nawet nazwać. Zapamiętała urywki tamtych wydarzeń: nienaturalny chłód, głos dochodzący z ciemności i Sizi, która do ostatniej chwili próbowała odciągnąć niebezpieczeństwo od przyjaciółki. Kiedy wszystko ucichło, Sizi już nie żyła. Elytria długo siedziała przy jej ciele, czekając na coś, co nie nastąpiło. Po raz pierwszy w życiu nie miała żadnej zasady, której mogłaby się trzymać, żadnego przełożonego, który powiedziałby jej, co robić, i nikogo, kto zapewniłby ją, że wszystko będzie dobrze. Wtedy podjęła decyzję: odnajdzie istotę odpowiedzialną za śmierć Sizi, a następnie znajdzie sposób, by przywrócić przyjaciółkę do życia.",

    "Z biegiem lat Elytria stała się utalentowaną nekromantką, ale jej wiedza wciąż nie wystarczała, by wskrzesić Sizi. Potrafiła przywoływać duchy, manipulować energią śmierci i podtrzymywać gasnące życie, lecz prawdziwe przywrócenie zmarłej osoby pozostawało poza jej zasięgiem. Co gorsza, każde potężniejsze zaklęcie pozostawiało ślady na jej ciele. Pod skórą pojawiały się ciemne żyły, dłonie bywały lodowate, a niektóre rany przestawały się prawidłowo goić. Elytria ignorowała te objawy, traktując je jako akceptowalną cenę postępów. Znacznie bardziej niepokojące były zmiany jej zachowania. Po użyciu szczególnie silnej magii stawała się gwałtowna, drażliwa i skłonna do okrucieństwa. Gdy energia opadała, wracała do swojego łagodnego usposobienia, często zawstydzona własnymi słowami. Głosy z ciemności zapewniały ją, że to naturalne. Elytria nie była pewna, czy powinna im wierzyć.",

    "Pewnego dnia jeden z jej mrocznych rozmówców wspomniał o wyspie, na której podczas uroczystej ceremonii miały zostać udostępnione pradawne zapiski dotyczące przepowiedni i magicznego kryształu. Elytria uznała, że warto sprawdzić te informacje. Przybyła na wyspę z niewielkim bagażem. Na ceremonię udała się przede wszystkim dlatego, że liczyła na spotkanie uczonych znających dawne rytuały. Stała spokojnie wśród zgromadzonych, gdy magiczny kryształ rozbłysnął i wskazał ją jako jedną z czterech osób przeznaczonych do ocalenia świata przed przebudzeniem starożytnego zła. Elytria przez chwilę milczała, po czym grzecznie zapytała, czy zaszła jakaś pomyłka. Odpowiedzi nie otrzymała. Za to wszystkie głosy w jej głowie nagle zaczęły mówić jednocześnie.",

    "Początkowo Elytria próbowała wyjaśnić organizatorom, że nie nadaje się na bohaterkę przepowiedni. Ma własne obowiązki, pilne poszukiwania i naprawdę nie chciałaby nikomu sprawiać kłopotu. Kiedy rozmowy nie przyniosły rezultatu, postanowiła po prostu opuścić wyspę i kontynuować swoją podróż. Następnego ranka obudziła się jednak niedaleko pozostałych wybrańców, choć poprzedniego wieczoru znajdowała się już na statku. Druga próba zakończyła się podobnie. Po trzeciej Elytria przestała eksperymentować, uznając, że magiczna więź łącząca drużynę wymaga dokładniejszego zbadania. Jej niewidzialni rozmówcy byli wyjątkowo podzieleni: jedni radzili uciekać, inni zachęcali do współpracy, a pewien szczególnie irytujący byt utrzymywał, że cała sytuacja jest niezwykle zabawna.",
  ],
};
