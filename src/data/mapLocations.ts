export type MapLocationDetails = {
  description: string;
};

// Klucze odpowiadają identyfikatorom znaczników w mapa.svg — nie zmieniaj ich.
// Uzupełnij description. Możesz użyć `tekstu w backtickach` dla wielu akapitów.
// Nazwy i położenie miejsc są odczytywane bezpośrednio z mapa.svg.
export const mapLocations: Record<string, MapLocationDetails> = {
  // Zamek Trzech Dziewic
  "castle-three-maidens": {
    description:
      "Potężna forteca strzegąca całego królestwa. Zgodnie z wielowiekową tradycją zamek musi być zamieszkiwany przez trzy piękne dziewice, aby zachować swoje właściwości obronne. Obecnie tą funkcję pełnią: Lord Mściwój, Hrabia Moczywór oraz miejscowa sprzątaczka, pani Janina.",
  },

  // Kostnica Mała
  "town-1": {
    description:
      "Niewielka miejscowość położona na zachodnim wybrzeżu. Życie płynie tu powoli i spokojnie, a mieszkańcy otoczeni są ciepłem, miłością i wszechobecną śmiercią. Nic w tym dziwnego, w końcu głównymi towarami eksportowymi Kostnicy Małej są wykwalifikowani kaci oraz usługi pogrzebowe.",
  },

  // Dolne Pochówki
  "town-2": {
    description:
      "Miejscowość zawdzięcza swoją nazwę straszliwej zarazie, która nawiedziła ją 20 lat temu. Pochowano wówczas ponad połowę mieszkańców wsi. Niestety, nie wszyscy byli wtedy martwi. Podobno niektórzy z nich do dziś powracają, by dręczyć miejscową ludność.",
  },

  // Cicha Przystań
  "town-3": {
    description:
      "Spokojna, malownicza miejscowość, idealna na spędzenie jesieni życia. Mieszkańcy cenią sobie ciszę, spokój i proste przyjemności. Mężczyźni są tu chętni, kobiety twarde, a dzieci… cóż, dość osobliwe.",
  },

  // Święty Spokój
  "town-4": {
    description:
      "Niewielka, malownicza osada założona przed wiekami przez zakonników pragnących ciszy, spokoju i życia z dala od grzechu. Miejscowi słyną z gościnności, pobożności i wyjątkowej niechęci do obcych. Ostatni przybysze, którzy zakłócili tutejszy spokój, do dziś spoczywają na przyklasztornym cmentarzu.",
  },

  // Ponure Łąki
  "town-5": {
    description:
      "Urokliwa osada otoczona rozległymi łąkami i kwiecistymi polami. Mieszkańcy słyną z niezwykłej pogody ducha, serdeczności i uśmiechu, który niemal nigdy nie znika z ich twarzy. Nawet podczas pogrzebów. Nikt nie wie, skąd bierze się ich radość, a ci, którzy próbowali się dowiedzieć, również zaczęli się uśmiechać.",
  },

  // Sępi Potok
  "town-6": {
    description:
      "Niewielka, ponura miejscowość, w której samym centrum stoi stare, rozłożyste drzewo obwieszone wisielcami. Nikt nie pamięta, kiedy zaczęto ich tam wieszać ani za jakie przewinienia. Mieszkańcy przywykli już do tego widoku i traktują drzewo jako lokalną atrakcję. Co jakiś czas pojawia się na nim nowy wisielec, choć od lat nikt nie widział żadnej egzekucji.",
  },

  // Komnata Starożytnego Zła — koniec przygody
  "chamber-of-ancient-evil": {
    description: "",
  },

  // Pradawana Świątynia — początek przygody
  "ancient-temple": {
    description: "",
  },

  // Wielkie Zgromadzenie
  "great-gathering": {
    description: "",
  },

  // Las Ostatnich Słów
  "poi-last-words": {
    description:
      "Ponury, gęsty las, w którym drzewa szepczą ostatnie słowa ludzi, którzy zginęli wśród ich korzeni. Wędrowcy często słyszą błagania o pomoc, przekleństwa i rozpaczliwe krzyki. Najczęściej jednak rozlega się krótkie: „Co to, kurwa, było?”. Miejscowi radzą nie odpowiadać na szepty. Podobno niektóre drzewa lubią wdawać się w dyskusje.",
  },

  // Most Strasznej Prawdy
  "poi-honest-collector": {
    description: "",
  },

  // Klasztor Wiecznego Milczenia
  "poi-silent-monastery": {
    description: "",
  },

  // Ruiny Zwycięskiej Twierdzy
  "poi-victorious-fortress": {
    description: "",
  },

  // Krypta
  "poi-crypt": {
    description: "",
  },

  // Karczma Pod Martwym Żukiem
  "poi-dead-beetle": {
    description: "",
  },

  // Karczma imienia Komisji Edukacji Narodowej
  "poi-education-inn": {
    description: "",
  },

  // Karczma, po prostu Karczma
  "poi-just-inn": {
    description: "",
  },

  // Targ Rzeczy Zepsutych
  "poi-broken-market": {
    description: "",
  },

  // Młyn Bez Rzeki
  "poi-riverless-mill": {
    description: "",
  },

  // Jezioro Bez Dna
  "poi-bottomless-lake": {
    description: "",
  },

  // Dzwonnica Umarłego Króla
  "poi-dead-king-bell": {
    description: "",
  },

  // Więzienie Dobrowolnych
  "poi-voluntary-prison": {
    description: "",
  },
};
