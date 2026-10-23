export type CharacterEntry = {
  name: string;
  description: string;
  detail?: string;
  quote?: string;
  usage?: string;
  availability?: string;
};

export const vanneaher = {
  name: "Vanneaher",
  title: "Niedoszła bogini",
  description: [
    "Człowiek, druidka i niedoszła bogini, która dała się oszukać psotnemu bóstwu. W nagrodę za lata wiernej służby otrzymała smoczą klątwę, łuski na połowie ryja i kilka magicznych zdolności.",
    "Specjalizuje się we wspieraniu sojuszników, choć jej magia potrafi przybrać nieoczekiwany obrót, zwłaszcza gdy jej boski patron postanowi się zabawić. Mimo niezwykłych zdolności Vann nie grzeszy rozsądkiem, a jej pomysły bywają równie genialne, co katastrofalne.",
    "Przewrażliwiona na punkcie wyglądu, naiwna i skłonna do hazardu. Ryzykuje własnym życiem z beztroską godną kogoś, kto uważa się za nieśmiertelnego, choć zdecydowanie nim nie jest.",
    "Wyruszyła na poszukiwanie artefaktu, który podobno pozwoli jej dostać się do krainy bogów. Zamierza dokonać zemsty na swoim patronie, odzyskać godność i wreszcie zostać boginią. Informacje o artefakcie pochodzą od karła spotkanego w karczmie, ale Vann nie widzi powodu, by podważać jego wiarygodność.",
  ],
  race: "Człowiek",
  characterClass: "Druid",
  attacks: [
    {
      name: "Szybkie cięcie",
      description: "Vann atakuje przeciwnika nożem. Nie jest mistrzynią szermierki, ale wie, za który koniec trzymać broń.",
    },
    {
      name: "Drobne Wsparcie",
      description: "Vann na krótko wzmacnia rzut sojusznika. Efekt jest niewielki, ale może przechylić szalę zwycięstwa",
      quote: "Poczuj moc! Nie wiem, jaką dokładnie, ale poczuj!",
    },
  ] as CharacterEntry[],
  spellsAndAbilities: [
    {
      name: "Los nam sprzyja",
      description: "Vann pomaga sojusznikowi, sprawiając, że jego następny rzut kością wypada korzystniej.",
      usage: "Dwa razy dziennie",
      availability: "Zawsze",
    },
    {
      name: "Plasterek w misie",
      description: "Vann leczy 1 HP wybranego sojusznika. Ale plasterek do zwrotu.",
      usage: "Dwa razy dziennie",
      availability: "Zawsze",
    },
    {
      name: "Smocza Skóra",
      description: "Vann pokrywa fragmenty ciał drużyny łuskami, zwiększając odporność na obrażenia fizyczne i magiczne. Aktywacja kosztuje ją 1 HP i powoduje ból.",
      usage: "Raz dziennie",
      availability: "W walce",
    },
    {
      name: "Boska Reklamacja",
      description: "Vann zwraca się do patrona, próbując wpłynąć na najbliższy ważny moment: wzmocnić atak sojusznika, poprawić jego następny rzut albo ochronić go przed ciosem. Bóg może pomóc, zignorować prośbę lub zrobić coś zupełnie innego.",
      usage: "Dwa razy na sesję",
      availability: "Zawsze",
    },
    {
      name: "Chowaniec z Boskiego Nadania",
      description: "Vann przywołuje magicznego chowańca do pomocy drużynie. Rzut kością decyduje o jego sile oraz nastawieniu do drużyny.",
      quote: "Poproszę coś potężnego, lojalnego i nieskłonnego do pożerania naszych kończyn.",
      usage: "Raz dziennie",
      availability: "Zawsze",
    },
  ] as CharacterEntry[],
  traits: [
    { name: "Smocze Znamię", description: "Klątwa sprawiła, że ciało Vann jest bardziej wytrzymałe niż u przeciętnego człowieka. Lepiej znosi ból, uderzenia i wyczerpanie, choć nadal może zostać poważnie zraniona." },
    { name: "Hazardzistka", description: "Vann lubi ryzyko i wierzy, że szczęście w końcu się odwróci. A przynajmniej wierzyła zanim przewaliła całe złoto w Black Jacku" },
    { name: "Język Starych Istot", description: "Vann zna język elfów i smoków. Pozwala jej to rozumieć rozmowy, inskrypcje i niektóre magiczne teksty w tych językach. Sama znajomość języka nie oznacza jednak, że rozumie kulturę, zwyczaje czy ukryte znaczenia wypowiedzi." },
    { name: "Smocza Klątwa", description: "Klątwa nieustannie ingeruje w działania Vann. Każdy jej rzut kością, którego wynik jest niższy niż 5, zostaje uznany za krytyczną porażkę.", quote: "To nie mogło się udać aż tak źle... Prawda?" },
    { name: "Kapryśny Patron", description: "W losowych momentach, podczas wykonywania różnych czynności, Vann musi wykonać rzut na przychylność swojego patrona. Wynik powyżej 10 oznacza jego przychylność i dodatkową korzyść dla akcji. Wynik równy 10 lub niższy oznacza karę lub komplikację." },
  ] as CharacterEntry[],
  racialTraits: [
    { name: "Człowiek", description: "Człowiek jaki jest, każdy widzi.", quote: "I’m only human, after all" },
    { name: "Śmiertelna Pewność Siebie", description: "Vann nie jest odporna na strach, ból ani niebezpieczeństwo. Problem w tym, że często nie zdaje sobie sprawy, jak bardzo powinna się bać." },
    { name: "Człowiek", description: "Vann starzeje się, musi jeść, spać i oddychać jak każdy człowiek. Mimo swoich boskich ambicji nie jest odporna na zwyczajne ludzkie problemy.", quote: "Nie jestem nieśmiertelna? To po co ja tyle robiłam?" },
  ] as CharacterEntry[],
  history: [
    "Vanneaher, znana jako Vann, od najmłodszych lat wierzyła, że nie została stworzona do zwyczajnego życia. Podczas gdy inne dzieci marzyły o bogactwie, przygodach czy wielkiej miłości, ona pragnęła czegoś znacznie skromniejszego - chciała zostać boginią.",
    "Pewnego dnia, przekonana, że do spełnienia marzeń wystarczy odrobina wiary i odpowiednie miejsce, udała się do magicznego źródełka, by pomodlić się o boskie zdolności. Ku jej zdumieniu ktoś odpowiedział na jej modlitwę. Było to psotne bóstwo, które szybko dostrzegło w dziewczynie idealną ofiarę. Obiecało uczynić ją boginią, jeśli przez kolejne lata będzie wykonywać jego polecenia. Vann nie zadawała zbędnych pytań. W końcu, jeśli ktoś obiecuje ci boskość, rozsądniej jest chyba nie marudzić.",
    "Przez następne lata wiernie służyła swojemu patronowi. Kradła, wykonywała niebezpieczne zadania, wplątywała się w konflikty, a nawet wywołała wojnę domową. Vann znosiła wszystko z godną podziwu determinacją. Każdą porażkę traktowała jako próbę charakteru, każde upokorzenie jako boski sprawdzian, a każde podejrzane polecenie jako kolejny krok na drodze do wielkości.",
    "Kiedy wreszcie nadszedł dzień, w którym patron miał spełnić swoją obietnicę, Vann z dumą oczekiwała przemiany. Zamiast tego otrzymała klątwę.",
    "Smocze łuski pokryły część jej ciała, w tym połowę twarzy, pozostawiając ją oszpeconą i pozbawioną wymarzonej boskości. Jej patron uznał najwyraźniej, że to wystarczająca nagroda za lata wiernej służby. Vann miała na ten temat nieco inne zdanie.",
    "Od tamtej pory ukrywa łuski pod ubraniami i maską, a wszelkie uwagi na temat swojego wyglądu traktuje jak osobistą zniewagę. Wciąż jest naiwna, impulsywna i skłonna do podejmowania decyzji, których skutki rozumie dopiero wtedy, gdy jest już za późno.",
    "Vann nie zamierza jednak pogodzić się ze swoim losem. Jej nowym celem stało się odnalezienie drogi do krainy bogów, gdzie będzie mogła osobiście skonfrontować się ze swoim patronem. Pomysł ten zawdzięcza pewnemu karłowi spotkanemu w karczmie, który przekonywał ją, że istnieje artefakt zdolny otworzyć przejście do boskiego świata.",
    "Kiedy dotarła do niej wieść o pradawnej przepowiedni i legendarnym bohaterze, który ma ocalić świat przed przebudzeniem starożytnego zła, początkowo nie była szczególnie zainteresowana. Sytuacja zmieniła się dopiero wtedy, gdy usłyszała o ceremonii w świątyni, podczas której magiczny kryształ miał rozpoznać osoby związane z przepowiednią. Jeśli istniała choćby niewielka szansa, że kryształ ma związek z boską magią, Vann nie zamierzała jej przegapić.",
    "Przybyła więc do świątyni w dniu zaćmienia. Nie spodziewała się jednak, że kryształ rzeczywiście zareaguje na jej obecność, wpisując ją do Proroctwa jako jedną z czterech osób niezbędnych do ocalenia świata.",
    "Przez krótką chwilę Vann była zachwycona. Być może przeznaczenie wreszcie dostrzegło jej wyjątkowość. Być może bogowie chcieli wynagrodzić jej dotychczasowe cierpienia. A być może - co wydawało jej się zdecydowanie mniej prawdopodobne - ktoś znowu robił sobie z niej żarty.",
    "Jej entuzjazm szybko osłabł, gdy okazało się, że nie jest jedyną wybranką. Co gorsza, pozostała trójka nie wyglądała na osoby, które Vann dobrowolnie wybrałaby sobie na towarzyszy podróży. Gdy zaś odkryła, że każda próba opuszczenia drużyny kończy się magicznym powrotem do pozostałych, uznała, że wszechświat najwyraźniej ma wobec niej osobisty uraz.",
    "Vann wyrusza więc ratować świat, choć sama nie do końca rozumie, dlaczego akurat ona została do tego wybrana.",
    "Pozostaje tylko drobny problem: jej patron wciąż ma do niej słabość, a rzeczywistość zdaje się wyjątkowo podatna na jego poczucie humoru.",
  ],
};
