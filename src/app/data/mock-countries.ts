import { Country } from '../models/country.interface';

export const MOCK_COUNTRIES: Country[] = [
  {
    name: {
      common: "Brasil",
      official: "República Federativa do Brasil",
      nativeName: {
        por: {
          official: "República Federativa do Brasil",
          common: "Brasil"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/br.png",
      svg: "https://flagcdn.com/br.svg",
      alt: "A bandeira do Brasil tem um fundo verde com um losango amarelo no centro. Dentro do losango há um círculo azul com uma faixa branca curvada com a inscrição 'ORDEM E PROGRESSO' em letras verdes maiúsculas."
    },
    capital: ["Brasília"],
    region: "Americas",
    subregion: "South America",
    population: 215313498,
    area: 8515767,
    languages: {
      por: "Portuguese"
    },
    currencies: {
      BRL: {
        name: "Brazilian real",
        symbol: "R$"
      }
    },
    borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
    maps: {
      googleMaps: "https://goo.gl/maps/waCKk21HeeqFzkNC9",
      openStreetMaps: "https://www.openstreetmap.org/relation/59470"
    },
    timezones: ["UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00"],
    continents: ["South America"],
    cca2: "BR",
    cca3: "BRA"
  },
  {
    name: {
      common: "Estados Unidos",
      official: "Estados Unidos da América",
      nativeName: {
        eng: {
          official: "United States of America",
          common: "United States"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/us.png",
      svg: "https://flagcdn.com/us.svg",
      alt: "A bandeira dos Estados Unidos da América é composta por treze faixas horizontais alternadas de vermelho e branco, com um retângulo azul no canto superior esquerdo contendo cinquenta estrelas brancas de cinco pontas dispostas em nove fileiras."
    },
    capital: ["Washington, D.C."],
    region: "Americas",
    subregion: "North America",
    population: 329484123,
    area: 9372610,
    languages: {
      eng: "English"
    },
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$"
      }
    },
    borders: ["CAN", "MEX"],
    maps: {
      googleMaps: "https://goo.gl/maps/e8M246zY1BSsNdYeA",
      openStreetMaps: "https://www.openstreetmap.org/relation/148838"
    },
    timezones: ["UTC-12:00", "UTC-11:00", "UTC-10:00", "UTC-09:00", "UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00", "+10:00", "+11:00", "+12:00"],
    continents: ["North America"],
    cca2: "US",
    cca3: "USA"
  },
  {
    name: {
      common: "França",
      official: "República Francesa",
      nativeName: {
        fra: {
          official: "République française",
          common: "France"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/fr.png",
      svg: "https://flagcdn.com/fr.svg",
      alt: "A bandeira da França é composta por três faixas verticais de igual largura, coloridas em azul, branco e vermelho."
    },
    capital: ["Paris"],
    region: "Europe",
    subregion: "Western Europe",
    population: 67391582,
    area: 551695,
    languages: {
      fra: "French"
    },
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€"
      }
    },
    borders: ["AND", "BEL", "DEU", "ITA", "LUX", "MCO", "ESP", "CHE"],
    maps: {
      googleMaps: "https://goo.gl/maps/g7QxxSFsWyTPKuzd7",
      openStreetMaps: "https://www.openstreetmap.org/relation/1403916"
    },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    cca2: "FR",
    cca3: "FRA"
  },
  {
    name: {
      common: "Japão",
      official: "Japão",
      nativeName: {
        jpn: {
          official: "日本国",
          common: "日本"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/jp.png",
      svg: "https://flagcdn.com/jp.svg",
      alt: "A bandeira do Japão apresenta um círculo vermelho no centro de um campo retangular branco."
    },
    capital: ["Tóquio"],
    region: "Asia",
    subregion: "Eastern Asia",
    population: 125836021,
    area: 377930,
    languages: {
      jpn: "Japanese"
    },
    currencies: {
      JPY: {
        name: "Japanese yen",
        symbol: "¥"
      }
    },
    borders: [],
    maps: {
      googleMaps: "https://goo.gl/maps/NGTLSCSrA8bMrvnX9",
      openStreetMaps: "https://www.openstreetmap.org/relation/382313"
    },
    timezones: ["UTC+09:00"],
    continents: ["Asia"],
    cca2: "JP",
    cca3: "JPN"
  },
  {
    name: {
      common: "Alemanha",
      official: "República Federal da Alemanha",
      nativeName: {
        deu: {
          official: "Bundesrepublik Deutschland",
          common: "Deutschland"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/de.png",
      svg: "https://flagcdn.com/de.svg",
      alt: "A bandeira da Alemanha é composta por três faixas horizontais de igual largura, coloridas em preto, vermelho e dourado."
    },
    capital: ["Berlim"],
    region: "Europe",
    subregion: "Central Europe",
    population: 83240525,
    area: 357114,
    languages: {
      deu: "German"
    },
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€"
      }
    },
    borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    maps: {
      googleMaps: "https://goo.gl/maps/mD9FBMq1nvXUBrkv6",
      openStreetMaps: "https://www.openstreetmap.org/relation/51477"
    },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    cca2: "DE",
    cca3: "DEU"
  },
  {
    name: {
      common: "Reino Unido",
      official: "Reino Unido da Grã-Bretanha e Irlanda do Norte",
      nativeName: {
        eng: {
          official: "United Kingdom of Great Britain and Northern Ireland",
          common: "United Kingdom"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/gb.png",
      svg: "https://flagcdn.com/gb.svg",
      alt: "A bandeira do Reino Unido - a Union Jack - tem um fundo azul e é composta por cruzes sobrepostas de São Jorge, Santo André e São Patrício."
    },
    capital: ["Londres"],
    region: "Europe",
    subregion: "Northern Europe",
    population: 67215293,
    area: 242900,
    languages: {
      eng: "English"
    },
    currencies: {
      GBP: {
        name: "British pound",
        symbol: "£"
      }
    },
    borders: ["IRL"],
    maps: {
      googleMaps: "https://goo.gl/maps/FHYF4nY1aH9p1Zx59",
      openStreetMaps: "https://www.openstreetmap.org/relation/62149"
    },
    timezones: ["UTC-08:00", "UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00", "UTC", "UTC+01:00", "UTC+02:00", "UTC+06:00"],
    continents: ["Europe"],
    cca2: "GB",
    cca3: "GBR"
  },
  {
    name: {
      common: "Canadá",
      official: "Canadá",
      nativeName: {
        eng: {
          official: "Canada",
          common: "Canada"
        },
        fra: {
          official: "Canada",
          common: "Canada"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/ca.png",
      svg: "https://flagcdn.com/ca.svg",
      alt: "A bandeira do Canadá é composta por uma faixa vermelha vertical em cada lado e uma faixa branca no meio que é duas vezes mais larga que qualquer uma das faixas vermelhas. Uma folha de bordo vermelha estilizada de onze pontas está centrada na faixa branca."
    },
    capital: ["Ottawa"],
    region: "Americas",
    subregion: "North America",
    population: 38005238,
    area: 9984670,
    languages: {
      eng: "English",
      fra: "French"
    },
    currencies: {
      CAD: {
        name: "Canadian dollar",
        symbol: "$"
      }
    },
    borders: ["USA"],
    maps: {
      googleMaps: "https://goo.gl/maps/8kW5bNQFGFqKGhqW8",
      openStreetMaps: "https://www.openstreetmap.org/relation/1428125"
    },
    timezones: ["UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00", "UTC-03:30"],
    continents: ["North America"],
    cca2: "CA",
    cca3: "CAN"
  },
  {
    name: {
      common: "Austrália",
      official: "Comunidade da Austrália",
      nativeName: {
        eng: {
          official: "Commonwealth of Australia",
          common: "Australia"
        }
      }
    },
    flags: {
      png: "https://flagcdn.com/w320/au.png",
      svg: "https://flagcdn.com/au.svg",
      alt: "A bandeira da Austrália tem um fundo azul e apresenta a bandeira do Reino Unido - a Union Jack - no canto superior esquerdo. Uma grande estrela branca de sete pontas, conhecida como Estrela da Comunidade, está localizada abaixo da Union Jack, e uma representação da constelação do Cruzeiro do Sul, composta por uma pequena estrela branca de cinco pontas e quatro estrelas brancas de sete pontas maiores, está localizada no lado direito."
    },
    capital: ["Canberra"],
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 25687041,
    area: 7692024,
    languages: {
      eng: "English"
    },
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$"
      }
    },
    borders: [],
    maps: {
      googleMaps: "https://goo.gl/maps/DcjaDa7UbhnZTndH6",
      openStreetMaps: "https://www.openstreetmap.org/relation/80500"
    },
    timezones: ["UTC+05:00", "UTC+06:30", "UTC+07:00", "UTC+08:00", "UTC+09:30", "UTC+10:00", "UTC+10:30", "UTC+11:00"],
    continents: ["Oceania"],
    cca2: "AU",
    cca3: "AUS"
  }
];

