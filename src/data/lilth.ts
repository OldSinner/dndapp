type LilthEntry = {
  name: string;
  description: string;
  quote?: string;
  usage?: string;
  availability?: string;
};

export const lilth = {
  name: "Lilth Frigidus Aameah",
  title: "Ta, Która Nie Umiera (Jeszcze)",
  race: "Nocny Elf",
  characterClass: "Łotrzyk",
  description: [
    "Nocna elfka szlacheckiego pochodzenia, łotrzyca i samozwańcza mistrzyni skrytobójstwa.",
    "W rzucaniu sztyletami jest niemal niepokonana - niestety, podobnie jak w przekonaniu o własnej wielkości. Marzy o nieśmiertelności, władzy i tym, by wszyscy w promieniu stu metrów wiedzieli, z kim mają do czynienia.",
    "Codziennie przyjmuje niewielką dawkę trucizny, wierząc, że w ten sposób nabędzie odporności. Jak dotąd jedynym regularnym efektem jest potężny kac, ale Lilth uparcie twierdzi, że to oznaka postępów.",
    "Szanuje wyłącznie tych, których uzna za godnych przeciwników. Pozostałych traktuje jak irytujące przeszkody, a poświęcenie dla innych uważa za wyjątkowo głupi sposób na zmarnowanie własnego życia.",
    "Wyruszyła na wyprawę, by zdobyć nieśmiertelność, choć na razie największym wyzwaniem okazuje się przetrwanie poranka po własnych eksperymentach alchemicznych.",
  ],
  attacks: [
    {
      name: "Nieomylny Sztylet",
      description: "Lilth rzuca sztyletem z chirurgiczną precyzją. Celuje w odsłonięte miejsca, stawy lub inne wyjątkowo bolesne punkty.",
      quote: "Nie muszę celować. Ja jedynie wskazuję, gdzie zaraz będzie rana.",
    },
    {
      name: "Arystokratyczne Cięcie",
      description: "Szybki, elegancki cios sztyletem, wykonany z taką gracją, jakby Lilth kroiła pieczeń na królewskim bankiecie.",
    },
  ] as LilthEntry[],
  spellsAndAbilities: [
    {
      name: "Pajęcze Ostrze",
      description: "Lilth wykonuje błyskawiczny atak zatrutym sztyletem. Jeśli przeciwnik nie oprze się truciźnie, zostaje osłabiony i trudniej mu skutecznie walczyć przez krótką chwilę.",
      usage: "Trzy razy dziennie",
      availability: "W walce",
    },
    {
      name: "Deszcz Sztyletów",
      description: "Lilth rzuca serią sztyletów w jednego przeciwnika lub kilku wrogów znajdujących się blisko siebie. Efektowny atak obszarowy, choć wymaga posiadania odpowiedniej liczby ostrzy.",
      quote: "Jeden za obrazę, drugi za ton głosu, a reszta jest już osobista.",
      availability: "W walce",
    },
    {
      name: "Rzut na Oślep",
      description: "Lilth rzuca sztyletem bez patrzenia na cel. Mniejsza szansa na trafienie. Jeśli trafi, zadaje podwójne obrażenia; jeśli chybi, przez chwilę przekonuje wszystkich, że dokładnie to planowała.",
      usage: "Dwa razy dziennie",
      availability: "W walce",
    },
    {
      name: "Zniknięcie w Cieniu",
      description: "Lilth błyskawicznie chowa się w cieniu, za osłoną lub w innym miejscu, w którym trudno ją dostrzec. Wrogowie tracą ją z oczu, o ile ma gdzie się ukryć.",
      usage: "Dwa razy dziennie",
      availability: "Zawsze",
    },
    {
      name: "Pajęczy Krok",
      description: "Lilth porusza się niemal bezszelestnie, omijając strażników i unikając zwrócenia na siebie uwagi.",
      quote: "Cisza jest sztuką. Wy najwyraźniej jesteście jej analfabetami.",
      usage: "3 razy dziennie",
      availability: "Zawsze",
    },
  ] as LilthEntry[],
  traits: [
    {
      name: "Oko Zabójcy",
      description: "Lilth błyskawicznie dostrzega słabe punkty przeciwników i potrafi wykorzystać ich najmniejszy błąd. Niestety, nie obejmuje to jej własnych błędów",
    },
    {
      name: "Urodzona Arystokratka",
      description: "Nawet w najgorszych warunkach zachowuje dumę, elegancję i nienaganne maniery. Przynajmniej do momentu, gdy ktoś poda jej niewłaściwy rocznik wina.",
    },
    {
      name: "Czujność Łowcy",
      description: "Zawsze obserwuje otoczenie, szuka pułapek, ukrytych przejść i potencjalnych zagrożeń. Nawet w karczmie woli usiąść tyłem do ściany i widzieć wszystkie wyjścia.",
    },
    {
      name: "Domowa Alchemiczka",
      description: "Codziennie zażywa mikro dawkę trucizny, wierząc, że w końcu się na nią uodporni. Jak dotąd jedynym trwałym efektem jest kac.",
      quote: "To nie kac. To moja krew walczy z trucizną. I chyba właśnie przegrywa.",
    },
    {
      name: "Duma ponad Rozsądek",
      description: "Nie potrafi zignorować wyzwania, obrazy ani okazji do udowodnienia swojej wyższości. Nawet gdy rozsądniej byłoby odejść, Lilth może zostać tylko po to, by wygrać kłótnię",
    },
  ] as LilthEntry[],
  racialTraits: [
    {
      name: "Widzenie w Ciemności",
      description: "Lilth widzi w ciemności znacznie lepiej niż większość ras, dzięki czemu potrafi dostrzec przeciwników, pułapki i ukryte przejścia bez źródła światła. W końcu nie każdy potrzebuje pochodni, żeby nie wpaść do studni.",
    },
    {
      name: "Feyskie Pochodzenie",
      description: "Lilth ma przewagę w obronie przed zauroczeniem magicznym, a magia nie potrafi łatwo odebrać jej kontroli nad własnym umysłem. Trudno zmanipulować kogoś, kto i tak uważa, że wszystkie pomysły były jego.",
    },
    {
      name: "Arystokratyczna Krew",
      description: "Może uzyskać przewagę w jednej próbie perswazji wobec osoby, która szanuje drowią szlachtę lub boi się jej reputacji.",
      quote: "Nie musisz znać mojego nazwiska. Wystarczy, że zaczniesz się go bać.",
    },
  ] as LilthEntry[],
  history: [
    "Lilth Frigidus Aameah urodziła się w jednej z najznamienitszych rodzin drowiej szlachty, gdzie władza była oznaką wyższości, strach najlepszym narzędziem politycznym, a słabość grzechem, którego nie wybaczano nawet własnej rodzinie. Od najmłodszych lat uczono ją, że świat należy do tych, którzy potrafią go sobie podporządkować.",
    "Została w wieku zaledwie pięciu lat oddana do szkoły skrytobójców. Tam uczyła się zabijać, manipulować i przetrwać w świecie, w którym zaufanie było luksusem, a litość oznaką słabości. Podczas gdy inne dzieci marzyły o uznaniu rodziców, Lilth marzyła o tym, by pewnego dnia nikt nie odważył się spojrzeć na nią z góry.",
    "Jej talent szybko przerodził się w obsesję doskonałości. Sztylety stały się przedłużeniem jej dłoni, trucizny nieodłącznym elementem codzienności, a porażka pojęciem, którego nie zamierzała zaakceptować. W końcu znalazła przeciwnika, którego naprawdę potrafiła szanować - własną mentorkę.",
    "Lilth postanowiła udowodnić, że przerosła swoją mistrzynię. W pojedynku, który miał być ostatecznym sprawdzianem jej umiejętności, zabiła ją. Zwycięstwo przyniosło jej sławę, szacunek i poczucie, że osiągnęła szczyt swoich możliwości. Szybko jednak odkryła, że na szczycie jest przeraźliwie nudno, jeśli nie ma już nikogo, kto mógłby rzucić jej wyzwanie.",
    "Dlatego wyruszyła na powierzchnię w poszukiwaniu zakazanej wiedzy, starożytnych artefaktów i sekretów, które pozwoliłyby jej oszukać śmierć. Nie interesowało jej zbawienie świata ani los przypadkowych śmiertelników. Jeśli świat miał spłonąć, wolałaby przynajmniej stać wystarczająco daleko, by nie przypalić sobie włosów.",
    "Właśnie podczas tej wyprawy dotarła do świątyni, w której miało dokonać się wypełnienie pradawnej przepowiedni. Lilth usłyszała o kryształowym artefakcie, który miał rozpoznawać istoty obdarzone niezwykłą mocą. Uznała, że może on wskazać jej drogę do nieśmiertelności, a jeśli nie - z pewnością będzie wart fortunę.",
    "Nie przewidziała jednego: kryształ rozpoznał ją jako jedną z czterech osób niezbędnych do ocalenia świata. Gdy kapłani padli na kolana, a zgromadzony tłum zaczął wiwatować, Lilth przez chwilę była przekonana, że wreszcie doczekała się należnego jej uznania. Szybko jednak odkryła, że przepowiednia obejmuje również trzy inne osoby, które z niewiadomych przyczyn mają być jej towarzyszami.",
    "Co gorsza, próba opuszczenia drużyny kończy się magicznym powrotem do pozostałych wybrańców.",
    "Lilth próbowała uciec na wszelkie możliwe sposoby. Wynajęła konia, wsiadła na statek, przeprawiła się łodzią. Za każdym razem kończyło się tak samo - niezależnie od obranej drogi, po pewnym czasie znów trafiała do swoich towarzyszy.",
    "W końcu spróbowała teleportacji, która zamiast przenieść ją na drugi koniec królestwa, wyrzuciła ją prosto do beczki z kiszoną kapustą stojącej obok reszty drużyny. Lilth uznała, że przeznaczenie ma wyjątkowo podłe poczucie humoru.",
    "Wyrusza więc ratować świat - nie z dobroci serca, lecz dlatego, że podejrzewa, iż po końcu świata trudno będzie znaleźć bibliotekę z zakazaną wiedzą, porządnego alchemika albo kogoś, kto zapłaci za jej usługi.",
    "A jeśli przy okazji pozostali wybrańcy zginą w wyjątkowo niefortunnym wypadku, Lilth nie zamierza nadmiernie rozpaczać. W końcu ktoś musi zostać bohaterem tej historii. I Lilth jest absolutnie przekonana, że nie ma nikogo lepszego od niej.",
  ],
};
