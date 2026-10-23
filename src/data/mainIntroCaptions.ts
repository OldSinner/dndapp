// Robocza synchronizacja do dostrojenia: start i end są podane w sekundach nagrania.
// scene steruje oprawą wizualną; w przerwach między napisami wyświetla się pauza.
export const mainIntroCaptions = [
  {
    start: 0,
    end: 4.2,
    scene: "prophecy",
    text: "Od tysiąca lat pradawna przepowiednia zwiastowała nadejście bohatera,",
  },
  {
    start: 4.2,
    end: 8.1,
    scene: "prophecy",
    text: "który ocali świat przed przebudzeniem starożytnego zła…",
  },
  {
    start: 8.1,
    end: 11.6,
    scene: "eclipse",
    text: "Gdy słońce pogrążyło się w cieniu, a niebiosa zadrżały,",
  },
  {
    start: 11.6,
    end: 15.1,
    scene: "eclipse",
    text: "w pradawnej świątyni rozbłysło światło przeznaczenia.",
  },
  {
    start: 15.1,
    end: 18.1,
    scene: "chosen",
    text: "Nadszedł dzień, na który czekały całe pokolenia.",
  },
  {
    start: 18.1,
    end: 22.5,
    scene: "chosen",
    text: "Dzień, w którym los świata miał spocząć w rękach wybrańca.",
  },
  {
    start: 22.5,
    end: 25.5,
    scene: "twist",
    text: "Tylko że… wybrańców było czterech.",
  },
  {
    start: 25.5,
    end: 29.6,
    scene: "doubt",
    text: "I… cóż. Powiedzmy, że oczekiwania były nieco wyższe.",
  },
  {
    start: 29.6,
    end: 33.5,
    scene: "sarcasm",
    text: "Niestety, przepowiednia nie przewidywała procedury reklamacyjnej.",
  },
  {
    start: 33.5,
    end: 39.8,
    scene: "heroes",
    text: "A więc, bez zbędnego przedłużania… poznajmy czwórkę nieszczęśników, którym powierzono losy całego świata!",
  },
] as const;
