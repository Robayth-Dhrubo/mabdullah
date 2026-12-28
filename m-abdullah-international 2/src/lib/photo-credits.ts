import { countries } from "./countries";

/**
 * Who took each destination photograph, its licence and its file name on
 * Wikimedia Commons. All of them may be used and cropped freely as long as the
 * photographer and the licence are named, so a picture and its line here are
 * always changed together.
 */
const credits: Record<string, [by: string, licence: string, file: string]> = {
  Italy: [
    "Diliff",
    "CC BY-SA 2.5",
    "Colosseum in Rome, Italy - April 2007.jpg",
  ],
  Portugal: ["Krzysztof Golik", "CC BY-SA 4.0", "View of Ribeira (12).jpg"],
  Spain: [
    "Benjamin Smith",
    "CC BY-SA 4.0",
    "Sevilla - Plaza de España - 3.jpg",
  ],
  Germany: [
    "Thomas Wolf, www.foto-tw.de",
    "CC BY-SA 3.0 DE",
    "Schloss Neuschwanstein 2013.jpg",
  ],
  Finland: ["Alvesgaspar", "CC BY-SA 3.0", "Helsinki July 2013-27a.jpg"],
  Slovenia: [
    "Jakub Hałun",
    "CC BY 4.0",
    "Bled Island and Bled Castle, Slovenia, 20240504 0908 8342.jpg",
  ],
  Slovakia: [
    "Jakub Hałun",
    "CC BY-SA 4.0",
    "Bratislava Castle, 20210727 1006 0260.jpg",
  ],
  Lithuania: ["Scotch Mist", "CC BY-SA 4.0", "Trakai Island 11.jpg"],
  Ireland: [
    "DXR",
    "CC BY-SA 4.0",
    "Samuel Beckett Bridge, Dublin 20150807 1.jpg",
  ],
  Moldova: [
    "Diego Delso",
    "CC BY-SA 4.0",
    "Fuerte de Soroca, Soroca, Moldavia, 2023-11-01, DD 01.jpg",
  ],
  Serbia: [
    "Petar Milošević",
    "CC BY-SA 4.0",
    "Црква светог Саве, Београд (Church of Saint Sava, 2023).jpg",
  ],
  Belarus: [
    "Mike1979 Russia",
    "CC BY-SA 3.0",
    "Mir Castle 2023-07-02 6022.jpg",
  ],
  "North Macedonia": [
    "kallerna",
    "CC BY-SA 4.0",
    "Church of St. John at Kaneo 6.jpg",
  ],
  Armenia: [
    "Diego Delso",
    "CC BY-SA 4.0",
    "Monasterio Khor Virap, Armenia, 2016-10-01, DD 25.jpg",
  ],
  Georgia: [
    "Moahim",
    "CC BY-SA 4.0",
    "2013 - Georgia - The Evening Tbilisi.jpg",
  ],
  Japan: ["Midori", "CC BY 3.0", "Lake Kawaguchiko Sakura Mount Fuji 4.JPG"],
  "South Korea": [
    "Frank Schulenburg",
    "CC BY-SA 4.0",
    "Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Palace, Seoul.jpg",
  ],
  Vietnam: [
    "Steffen Schmitz",
    "CC BY-SA 4.0",
    "Hạ Long Bay, Ti Tốp Island, 2020-01 CN-01.jpg",
  ],
  Laos: [
    "Jakub Hałun",
    "CC BY-SA 4.0",
    "20171118 Pha That Luang in Vientiane 3176 DxO.jpg",
  ],
  Malaysia: [
    "CEphoto, Uwe Aranas",
    "CC BY-SA 3.0",
    "Kuala Lumpur Malaysia Petronas-Twin-Towers-01.jpg",
  ],
  Indonesia: [
    "CEphoto, Uwe Aranas",
    "CC BY-SA 3.0",
    "Brantan Bali Pura-Ulun-Danu-Bratan-01.jpg",
  ],
  Maldives: [
    "Ibrahim Asad",
    "CC BY 3.0",
    "Male City Aerial, The Capital city of Maldives - panoramio.jpg",
  ],
  "Saudi Arabia": [
    "B.alotaby",
    "CC BY-SA 4.0",
    "Riyadh Skyline showing the King Abdullah Financial District (KAFD) and the famous Kingdom Tower .jpg",
  ],
  "United Arab Emirates": [
    "Norlando Pobre",
    "CC BY 2.0",
    "Dubai Marina Skyline.jpg",
  ],
  Qatar: [
    "Gregory Hawken Kramer",
    "CC BY-SA 4.0",
    "West Bay Skyline, Doha, State of Qatar.jpg",
  ],
  Kuwait: ["Zairon", "CC BY 4.0", "Kuwait City Skyline 1.jpg"],
  Bahrain: ["Zairon", "CC BY-SA 4.0", "Manama Manama Skyline 13.jpg"],
  Oman: ["Mostafameraji", "CC BY-SA 4.0", "Muttrah-Muscat مطرح، مسقط 15.jpg"],
  Algeria: ["Bernard Gagnon", "CC BY 4.0", "Pont de Sidi M'Cid 06.jpg"],
  Morocco: [
    "Petar Milošević",
    "CC BY-SA 4.0",
    "Ksar Aït Benhaddou, Marocco (أيت بن حدو، المغرب, ⴰⵢⵜ ⵃⴰⴷⴷⵓ).jpg",
  ],
  Seychelles: [
    "Tobias Alt",
    "CC BY-SA 4.0",
    "Anse Source d'Argent 2-La Digue.jpg",
  ],
  Mauritius: [
    "dronepicr",
    "CC BY 2.0",
    "Le Morne Peninsula in Mauritius (53697779236).jpg",
  ],
  Canada: [
    "Maksim Sokolov",
    "CC BY-SA 4.0",
    "Toronto skyline viewed from Trillium Park.jpg",
  ],
  "United States of America": [
    "Jakub Hałun",
    "CC BY 4.0",
    "Statue of Liberty, New York City, 20231003 1512 1976.jpg",
  ],
  Brazil: [
    "Matthias Bethke",
    "CC BY-SA 4.0",
    "20170825 Blick auf den Corcovado und den Pão de Açúcar.jpg",
  ],
  Guyana: ["Amanda", "CC BY 2.0", "Kaieteur Falls Aerial 01.jpg"],
};

export type PhotoCredit = {
  country: string;
  by: string;
  licence: string;
  licenceUrl: string;
  source: string;
};

const byPicture = new Map<string, PhotoCredit>();
for (const { name, img } of countries) {
  const credit = credits[name];
  if (!credit) continue;
  const [by, licence, file] = credit;
  byPicture.set(img, {
    country: name,
    by,
    licence,
    licenceUrl:
      "https://creativecommons.org/licenses/" +
      licence.toLowerCase().split(" ").slice(1).join("/") +
      "/",
    source:
      "https://commons.wikimedia.org/wiki/File:" +
      encodeURIComponent(file.replace(/ /g, "_")),
  });
}

/** The credit for a picture, if it is one of the destination photographs. */
export const photoCredit = (img: string | undefined) =>
  img ? byPicture.get(img) : undefined;

export const photoCredits = [...byPicture.values()];
