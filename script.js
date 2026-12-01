
const WEATHER_LABELS = {
  sunny:  { uz: "Quyoshli va ochiq", icon: "☀", desc: "Musaffo osmon, iliq quyosh nurlari va sokin atmosfera." },
  cloudy: { uz: "Yengil bulutli", icon: "☁", desc: "Yumshoq bulutlar asta suzib yuribdi, havo mo‘tadil va yoqimli." },
  rain:   { uz: "Yomg‘irli", icon: "🌧", desc: "Mayin yomg‘ir tomchilari oynadan sekin sirg‘alib tushmoqda, havo musaffo." },
  storm:  { uz: "Momaqaldiroq va bo‘ron", icon: "⛈", desc: "Kuchli yomg‘ir, shamol va uzoqda chaqnayotgan chaqmoqlar." },
  snow:   { uz: "Qorli", icon: "❄", desc: "Yumshoq qor parchalari sokinlik bilan yerga tushmoqda." },
  fog:    { uz: "Tumanli", icon: "🌫", desc: "Shahar uzra mayin tuman pardasi asta harakatlanmoqda." }
};


const COUNTRIES = [
  {
    id: "uzbekistan",
    name: "O‘zbekiston",
    region: "Markaziy Osiyo",
    skyline: "uzbekistan",
    defaultCity: "Namangan",
    cities: [
      { name: "Namangan", temp: 14, feels: 13, min: 7, max: 16, cond: "cloudy", hum: 54, wind: 11, press: 1018, uv: "3 · Mo‘tadil", vis: "14 km", aqi: "26 · A’lo", rise: "07:12", set: "16:54", note: "Farg‘ona vodiysining gullar shahrida musaffo va sokin ob-havo." },
      { name: "Toshkent", temp: 13, feels: 12, min: 6, max: 15, cond: "rain", hum: 74, wind: 14, press: 1015, uv: "2 · Past", vis: "9.2 km", aqi: "38 · Yaxshi", rise: "07:20", set: "17:01", note: "Poytaxt ko‘chalarida mayin yomg‘ir va toza shabada." },
      { name: "Samarqand", temp: 15, feels: 14, min: 6, max: 17, cond: "sunny", hum: 46, wind: 10, press: 1020, uv: "4 · O‘rtacha", vis: "18 km", aqi: "24 · A’lo", rise: "07:26", set: "17:12", note: "Registon uzra tiniq osmon va iliq quyosh nurlari." },
      { name: "Buxoro", temp: 16, feels: 15, min: 7, max: 19, cond: "sunny", hum: 39, wind: 13, press: 1021, uv: "4 · O‘rtacha", vis: "20 km", aqi: "29 · A’lo", rise: "07:35", set: "17:21", note: "Qadimiy Buxoroda quruq va yorqin quyoshli kun." },
      { name: "Andijon", temp: 13, feels: 12, min: 6, max: 15, cond: "cloudy", hum: 58, wind: 9, press: 1017, uv: "3 · Mo‘tadil", vis: "13 km", aqi: "28 · A’lo", rise: "07:09", set: "16:51", note: "Vodiy sharqida salqin va yumshoq bulutli havo." },
      { name: "Farg‘ona", temp: 14, feels: 13, min: 6, max: 16, cond: "sunny", hum: 50, wind: 10, press: 1019, uv: "3 · Mo‘tadil", vis: "16 km", aqi: "25 · A’lo", rise: "07:11", set: "16:54", note: "Chiroyli quyoshli va mayin shabadali kun." },
      { name: "Qo‘qon", temp: 13, feels: 11, min: 5, max: 15, cond: "cloudy", hum: 53, wind: 19, press: 1016, uv: "3 · Mo‘tadil", vis: "14 km", aqi: "31 · Yaxshi", rise: "07:14", set: "16:57", note: "Qo‘qon shamoli bilan birga o‘zgaruvchan bulutli osmon." },
      { name: "Xiva", temp: 12, feels: 10, min: 3, max: 14, cond: "sunny", hum: 42, wind: 15, press: 1022, uv: "3 · Mo‘tadil", vis: "19 km", aqi: "27 · A’lo", rise: "07:49", set: "17:30", note: "Ichan Qal’a ustida tiniq moviy osmon." },
      { name: "Nukus", temp: 9, feels: 6, min: 1, max: 11, cond: "fog", hum: 79, wind: 16, press: 1023, uv: "2 · Past", vis: "4.5 km", aqi: "34 · Yaxshi", rise: "07:53", set: "17:31", note: "Qoraqalpog‘istonda ertalabki tuman va salqin shamol." },
      { name: "Qarshi", temp: 17, feels: 16, min: 8, max: 20, cond: "sunny", hum: 41, wind: 12, press: 1019, uv: "4 · O‘rtacha", vis: "18 km", aqi: "29 · A’lo", rise: "07:31", set: "17:20", note: "Qashqadaryoda iliq va serquyosh ob-havo." },
      { name: "Termiz", temp: 19, feels: 19, min: 10, max: 22, cond: "sunny", hum: 37, wind: 10, press: 1018, uv: "5 · O‘rtacha", vis: "20 km", aqi: "30 · Yaxshi", rise: "07:24", set: "17:19", note: "Janubiy hududda yozni eslatuvchi iliq quyosh." },
      { name: "Navoiy", temp: 15, feels: 14, min: 5, max: 17, cond: "cloudy", hum: 48, wind: 14, press: 1020, uv: "3 · Mo‘tadil", vis: "15 km", aqi: "33 · Yaxshi", rise: "07:32", set: "17:17", note: "Mo‘tadil salqinlik va tarqoq bulutlar." },
      { name: "Jizzax", temp: 14, feels: 13, min: 5, max: 16, cond: "rain", hum: 71, wind: 13, press: 1016, uv: "2 · Past", vis: "10 km", aqi: "25 · A’lo", rise: "07:24", set: "17:08", note: "Tog‘ etaklaridan kirib kelgan mayin yomg‘ir." },
      { name: "Guliston", temp: 13, feels: 12, min: 5, max: 15, cond: "fog", hum: 82, wind: 8, press: 1017, uv: "2 · Past", vis: "5.2 km", aqi: "30 · Yaxshi", rise: "07:21", set: "17:05", note: "Sirdaryo bo‘ylab sokin tuman qoplami." }
    ]
  },
  {
    id: "uae",
    name: "BAA (UAE)",
    region: "Yaqin Sharq",
    skyline: "uae",
    defaultCity: "Dubai",
    cities: [
      { name: "Dubai", temp: 24, feels: 25, min: 21, max: 27, cond: "rain", hum: 78, wind: 18, press: 1012, uv: "3 · O‘rtacha", vis: "8.5 km", aqi: "32 · Yaxshi", rise: "06:48", set: "17:27", note: "Burj Khalifa uzra kamyob tropik yomg‘ir — tomchilar oynadan sokin oqib tushmoqda." },
      { name: "Abu Dhabi", temp: 26, feels: 27, min: 22, max: 29, cond: "sunny", hum: 58, wind: 16, press: 1014, uv: "6 · Yuqori", vis: "16 km", aqi: "35 · Yaxshi", rise: "06:51", set: "17:32", note: "Fors ko‘rfazi bo‘yida yorqin quyosh va mayin dengiz shabadasi." },
      { name: "Sharjah", temp: 24, feels: 25, min: 20, max: 26, cond: "rain", hum: 80, wind: 19, press: 1012, uv: "3 · Mo‘tadil", vis: "7.8 km", aqi: "34 · Yaxshi", rise: "06:47", set: "17:26", note: "Qirg‘oq bo‘ylab iliq yomg‘ir va nam dengiz havosi." },
      { name: "Ajman", temp: 25, feels: 26, min: 21, max: 27, cond: "cloudy", hum: 72, wind: 15, press: 1013, uv: "4 · O‘rtacha", vis: "12 km", aqi: "33 · Yaxshi", rise: "06:47", set: "17:26", note: "Sohilda yumshoq bulutli va iliq atmosfera." },
      { name: "Fujairah", temp: 23, feels: 24, min: 20, max: 26, cond: "storm", hum: 84, wind: 26, press: 1009, uv: "2 · Past", vis: "6.4 km", aqi: "24 · A’lo", rise: "06:44", set: "17:23", note: "Hajar tog‘lari yaqinida momaqaldiroq va kuchli yomg‘ir." },
      { name: "Ras Al Khaimah", temp: 24, feels: 24, min: 19, max: 26, cond: "cloudy", hum: 66, wind: 14, press: 1013, uv: "4 · O‘rtacha", vis: "13 km", aqi: "28 · A’lo", rise: "06:45", set: "17:23", note: "Tog‘li hududda salqin shabada va siyrak bulutlar." },
      { name: "Al Ain", temp: 27, feels: 27, min: 19, max: 30, cond: "sunny", hum: 34, wind: 12, press: 1015, uv: "7 · Yuqori", vis: "20 km", aqi: "29 · A’lo", rise: "06:46", set: "17:28", note: "Voha shahrida tiniq osmon va iliq sahro quyoshi." }
    ]
  },
  {
    id: "turkey",
    name: "Turkiya",
    region: "Yevropa",
    skyline: "turkey",
    defaultCity: "Istanbul",
    cities: [
      { name: "Istanbul", temp: 12, feels: 10, min: 8, max: 14, cond: "rain", hum: 82, wind: 22, press: 1011, uv: "2 · Past", vis: "8.0 km", aqi: "31 · Yaxshi", rise: "08:06", set: "17:38", note: "Bosfor bo‘g‘ozi ustida romantik kuz-qish yomg‘iri." },
      { name: "Anqara", temp: 7, feels: 5, min: 1, max: 9, cond: "cloudy", hum: 64, wind: 14, press: 1019, uv: "2 · Past", vis: "14 km", aqi: "29 · A’lo", rise: "07:51", set: "17:28", note: "Anadolu markazida salqin va sokin bulutli kun." },
      { name: "Antaliya", temp: 19, feels: 19, min: 13, max: 21, cond: "sunny", hum: 56, wind: 11, press: 1017, uv: "4 · O‘rtacha", vis: "19 km", aqi: "22 · A’lo", rise: "07:51", set: "17:41", note: "O‘rta yer dengizi sohilida iliq va quyoshli havo." },
      { name: "Izmir", temp: 16, feels: 15, min: 11, max: 18, cond: "cloudy", hum: 68, wind: 17, press: 1015, uv: "3 · Mo‘tadil", vis: "15 km", aqi: "27 · A’lo", rise: "08:11", set: "17:51", note: "Egey dengizi shabadasi va yumshoq bulutlar." },
      { name: "Bursa", temp: 10, feels: 8, min: 4, max: 12, cond: "fog", hum: 85, wind: 9, press: 1016, uv: "2 · Past", vis: "4.8 km", aqi: "26 · A’lo", rise: "08:04", set: "17:39", note: "Uludag‘ etaklarida sirli tuman qoplami." },
      { name: "Trabzon", temp: 11, feels: 9, min: 7, max: 13, cond: "rain", hum: 88, wind: 16, press: 1013, uv: "1 · Past", vis: "7.2 km", aqi: "20 · A’lo", rise: "07:29", set: "17:01", note: "Qora dengiz sohilida yam-yashil tog‘larga yog‘ayotgan yomg‘ir." },
      { name: "Kapadokiya", temp: 6, feels: 4, min: -1, max: 8, cond: "sunny", hum: 52, wind: 12, press: 1022, uv: "3 · Mo‘tadil", vis: "20 km", aqi: "18 · A’lo", rise: "07:42", set: "17:24", note: "Havo sharlari uchun ideal tiniq va salqin tong." },
      { name: "Bodrum", temp: 18, feels: 18, min: 13, max: 20, cond: "sunny", hum: 60, wind: 15, press: 1016, uv: "4 · O‘rtacha", vis: "18 km", aqi: "21 · A’lo", rise: "08:07", set: "17:54", note: "Moviy ko‘rfaz ustida yorqin quyosh." }
    ]
  },
  {
    id: "switzerland",
    name: "Shveytsariya",
    region: "Yevropa",
    skyline: "switzerland",
    defaultCity: "Zermatt",
    cities: [
      { name: "Zermatt", temp: -4, feels: -8, min: -9, max: -1, cond: "snow", hum: 81, wind: 14, press: 1020, uv: "2 · Past", vis: "6.5 km", aqi: "12 · A’lo", rise: "07:57", set: "16:48", note: "Matterhorn cho‘qqisi etagida sokin qor yog‘moqda." },
      { name: "Syurix", temp: 3, feels: 0, min: -1, max: 5, cond: "fog", hum: 89, wind: 10, press: 1018, uv: "1 · Past", vis: "3.9 km", aqi: "19 · A’lo", rise: "07:52", set: "16:36", note: "Syurix ko‘li bo‘ylab mayin kumushrang tuman." },
      { name: "Jeneva", temp: 5, feels: 3, min: 1, max: 7, cond: "rain", hum: 84, wind: 15, press: 1015, uv: "1 · Past", vis: "8.2 km", aqi: "21 · A’lo", rise: "08:02", set: "16:50", note: "Jeneva ko‘lida salqin yomg‘ir tomchilari." },
      { name: "Bern", temp: 2, feels: -1, min: -2, max: 4, cond: "cloudy", hum: 78, wind: 11, press: 1019, uv: "1 · Past", vis: "11 km", aqi: "17 · A’lo", rise: "07:57", set: "16:43", note: "Tarixiy markazda sokin qishki bulutlar." },
      { name: "Lutsern", temp: 1, feels: -2, min: -3, max: 3, cond: "snow", hum: 85, wind: 9, press: 1019, uv: "1 · Past", vis: "7.0 km", aqi: "15 · A’lo", rise: "07:53", set: "16:39", note: "Alp tog‘lari fonida yengil qor parchalari." },
      { name: "Bazel", temp: 4, feels: 2, min: 0, max: 6, cond: "cloudy", hum: 76, wind: 13, press: 1017, uv: "1 · Past", vis: "12 km", aqi: "22 · A’lo", rise: "07:58", set: "16:40", note: "Reyn daryosi bo‘yida salqin va sokin kun." }
    ]
  },
  {
    id: "japan",
    name: "Yaponiya",
    region: "Osiyo",
    skyline: "japan",
    defaultCity: "Tokio",
    cities: [
      { name: "Tokio", temp: 13, feels: 12, min: 8, max: 16, cond: "sunny", hum: 51, wind: 13, press: 1021, uv: "3 · Mo‘tadil", vis: "18 km", aqi: "24 · A’lo", rise: "06:32", set: "16:28", note: "Tokio osmoni kristaldek tiniq, uzoqdan Fudzi ko‘rinib turibdi." },
      { name: "Kioto", temp: 11, feels: 10, min: 5, max: 14, cond: "rain", hum: 83, wind: 9, press: 1016, uv: "2 · Past", vis: "8.8 km", aqi: "20 · A’lo", rise: "06:46", set: "16:46", note: "Qadimiy ibodatxonalar uzra sokin yomg‘ir." },
      { name: "Osaka", temp: 14, feels: 13, min: 8, max: 16, cond: "cloudy", hum: 62, wind: 14, press: 1018, uv: "3 · Mo‘tadil", vis: "15 km", aqi: "28 · A’lo", rise: "06:47", set: "16:48", note: "Kansay ko‘rfazida yumshoq bulutli ob-havo." },
      { name: "Sapporo", temp: -2, feels: -6, min: -6, max: 1, cond: "snow", hum: 86, wind: 18, press: 1014, uv: "1 · Past", vis: "5.5 km", aqi: "14 · A’lo", rise: "06:46", set: "16:01", note: "Xokkaydoda oppoq qor bo‘roni boshlanmoqda." },
      { name: "Fukuoka", temp: 15, feels: 14, min: 10, max: 17, cond: "cloudy", hum: 66, wind: 15, press: 1019, uv: "3 · Mo‘tadil", vis: "14 km", aqi: "29 · A’lo", rise: "07:03", set: "17:10", note: "Iliq dengiz shabadasi va siyrak bulutlar." },
      { name: "Yokohama", temp: 14, feels: 13, min: 9, max: 16, cond: "sunny", hum: 54, wind: 16, press: 1021, uv: "3 · Mo‘tadil", vis: "17 km", aqi: "25 · A’lo", rise: "06:32", set: "16:29", note: "Port bo‘ylab quyoshli va musaffo kun." },
      { name: "Nara", temp: 11, feels: 10, min: 4, max: 14, cond: "fog", hum: 84, wind: 7, press: 1018, uv: "2 · Past", vis: "5.0 km", aqi: "19 · A’lo", rise: "06:45", set: "16:47", note: "Bog‘lar uzra sokin tonggi tuman." }
    ]
  },
  {
    id: "france",
    name: "Fransiya",
    region: "Yevropa",
    skyline: "france",
    defaultCity: "Parij",
    cities: [
      { name: "Parij", temp: 9, feels: 7, min: 5, max: 11, cond: "rain", hum: 85, wind: 17, press: 1010, uv: "1 · Past", vis: "8.4 km", aqi: "27 · A’lo", rise: "08:23", set: "16:55", note: "Sena bo‘ylab mayin Parij yomg‘iri va chiroqlar aksi." },
      { name: "Nitsa", temp: 15, feels: 15, min: 10, max: 17, cond: "sunny", hum: 58, wind: 11, press: 1018, uv: "3 · Mo‘tadil", vis: "19 km", aqi: "23 · A’lo", rise: "07:49", set: "16:52", note: "Kot-d’Azur sohilida oltin quyosh nurlari." },
      { name: "Lion", temp: 8, feels: 6, min: 3, max: 10, cond: "fog", hum: 87, wind: 9, press: 1016, uv: "1 · Past", vis: "4.2 km", aqi: "29 · A’lo", rise: "08:03", set: "16:54", note: "Rona va Sona daryolari ustida quyuq tuman." },
      { name: "Marsel", temp: 14, feels: 13, min: 9, max: 16, cond: "cloudy", hum: 62, wind: 24, press: 1015, uv: "3 · Mo‘tadil", vis: "16 km", aqi: "26 · A’lo", rise: "07:55", set: "17:01", note: "Mistral shamoli va ochiq bulutlar." },
      { name: "Bordo", temp: 11, feels: 9, min: 7, max: 13, cond: "rain", hum: 86, wind: 19, press: 1009, uv: "2 · Past", vis: "7.9 km", aqi: "22 · A’lo", rise: "08:23", set: "17:19", note: "Atlantikadan kirib kelgan yumshoq yomg‘ir." },
      { name: "Strasburg", temp: 5, feels: 2, min: 1, max: 7, cond: "cloudy", hum: 81, wind: 12, press: 1016, uv: "1 · Past", vis: "10 km", aqi: "24 · A’lo", rise: "07:57", set: "16:36", note: "Elzas ko‘chalarida salqin va sokin qish nafasi." }
    ]
  },
  {
    id: "uk",
    name: "Buyuk Britaniya",
    region: "Yevropa",
    skyline: "uk",
    defaultCity: "London",
    cities: [
      { name: "London", temp: 8, feels: 6, min: 5, max: 10, cond: "rain", hum: 88, wind: 21, press: 1006, uv: "1 · Past", vis: "7.5 km", aqi: "25 · A’lo", rise: "07:45", set: "15:54", note: "Temza ustida klassik London yomg‘iri va bulutli osmon." },
      { name: "Edinburg", temp: 5, feels: 1, min: 2, max: 7, cond: "storm", hum: 89, wind: 32, press: 999, uv: "1 · Past", vis: "6.0 km", aqi: "16 · A’lo", rise: "08:19", set: "15:44", note: "Shimoliy dengizdan kuchli shamol va bo‘ronli yomg‘ir." },
      { name: "Manchester", temp: 7, feels: 4, min: 4, max: 9, cond: "rain", hum: 87, wind: 20, press: 1004, uv: "1 · Past", vis: "7.8 km", aqi: "23 · A’lo", rise: "08:03", set: "15:54", note: "Doimiy mayin yomg‘ir va salqin havo." },
      { name: "Liverpul", temp: 8, feels: 5, min: 5, max: 10, cond: "cloudy", hum: 82, wind: 24, press: 1005, uv: "1 · Past", vis: "11 km", aqi: "21 · A’lo", rise: "08:06", set: "15:57", note: "Irlandiya dengizi shabadasi va kulrang bulutlar." },
      { name: "Birmingem", temp: 7, feels: 5, min: 3, max: 9, cond: "fog", hum: 90, wind: 12, press: 1008, uv: "1 · Past", vis: "3.8 km", aqi: "24 · A’lo", rise: "07:57", set: "15:57", note: "Shahar uzra yumshoq qishki tuman." },
      { name: "Oksford", temp: 8, feels: 6, min: 4, max: 10, cond: "cloudy", hum: 84, wind: 15, press: 1007, uv: "1 · Past", vis: "10 km", aqi: "20 · A’lo", rise: "07:51", set: "15:58", note: "Universitet minoralari ustida sokin bulutli kun." }
    ]
  },
  {
    id: "malaysia",
    name: "Malayziya",
    region: "Osiyo",
    skyline: "malaysia",
    defaultCity: "Kuala Lumpur",
    cities: [
      { name: "Kuala Lumpur", temp: 29, feels: 34, min: 24, max: 32, cond: "storm", hum: 84, wind: 14, press: 1009, uv: "6 · Yuqori", vis: "7.4 km", aqi: "36 · Yaxshi", rise: "07:03", set: "19:02", note: "Petronas minoralari uzra kuchli tropik jala va chaqmoqlar." },
      { name: "Penang", temp: 30, feels: 35, min: 25, max: 32, cond: "rain", hum: 81, wind: 12, press: 1010, uv: "6 · Yuqori", vis: "9.0 km", aqi: "30 · Yaxshi", rise: "07:10", set: "19:03", note: "Orol uzra iliq tropik yomg‘ir." },
      { name: "Langkawi", temp: 31, feels: 35, min: 26, max: 33, cond: "sunny", hum: 74, wind: 13, press: 1011, uv: "8 · Juda yuqori", vis: "18 km", aqi: "22 · A’lo", rise: "07:14", set: "19:04", note: "Andaman dengizida tropik quyosh va musaffo plyaj havosi." },
      { name: "Johor Bahru", temp: 28, feels: 33, min: 24, max: 31, cond: "rain", hum: 86, wind: 11, press: 1009, uv: "5 · O‘rtacha", vis: "8.5 km", aqi: "34 · Yaxshi", rise: "06:54", set: "18:57", note: "Janubiy sohilda issiq ekvatorial yomg‘ir." },
      { name: "Malakka", temp: 30, feels: 34, min: 25, max: 32, cond: "cloudy", hum: 79, wind: 10, press: 1010, uv: "7 · Yuqori", vis: "13 km", aqi: "31 · Yaxshi", rise: "07:00", set: "19:01", note: "Tarixiy port shahrida issiq va nam bulutli havo." },
      { name: "Kota Kinabalu", temp: 29, feels: 33, min: 24, max: 31, cond: "storm", hum: 85, wind: 16, press: 1008, uv: "6 · Yuqori", vis: "7.0 km", aqi: "21 · A’lo", rise: "06:12", set: "18:01", note: "Borneo sohilida kechki tropik momaqaldiroq." }
    ]
  },
  {
    id: "kazakhstan",
    name: "Qozog‘iston",
    region: "Markaziy Osiyo",
    skyline: "switzerland",
    defaultCity: "Olmaota",
    cities: [
      { name: "Olmaota", temp: 1, feels: -3, min: -4, max: 4, cond: "snow", hum: 76, wind: 9, press: 1022, uv: "2 · Past", vis: "8.0 km", aqi: "35 · Yaxshi", rise: "07:07", set: "16:22", note: "Ilioy-Olatov tog‘lari fonida yengil qor yog‘moqda." },
      { name: "Ostona", temp: -11, feels: -18, min: -16, max: -8, cond: "snow", hum: 78, wind: 24, press: 1028, uv: "1 · Past", vis: "5.2 km", aqi: "24 · A’lo", rise: "08:03", set: "16:17", note: "Poytaxtda chinakam qishki sovuq va qorli shamol." },
      { name: "Chimkent", temp: 12, feels: 11, min: 4, max: 14, cond: "cloudy", hum: 60, wind: 12, press: 1018, uv: "3 · Mo‘tadil", vis: "15 km", aqi: "31 · Yaxshi", rise: "07:22", set: "16:59", note: "Janubiy shaharda iliq va sokin bulutli kun." },
      { name: "Aqtau", temp: 7, feels: 4, min: 3, max: 9, cond: "cloudy", hum: 74, wind: 21, press: 1020, uv: "2 · Past", vis: "13 km", aqi: "26 · A’lo", rise: "08:30", set: "17:44", note: "Kaspiy dengizi bo‘yida salqin shamol." },
      { name: "Qarag‘anda", temp: -9, feels: -15, min: -14, max: -6, cond: "snow", hum: 79, wind: 19, press: 1027, uv: "1 · Past", vis: "6.0 km", aqi: "33 · Yaxshi", rise: "07:49", set: "16:15", note: "Sovuq qish kuni va mayda qor zarralari." },
      { name: "Aqtöbe", temp: -6, feels: -11, min: -10, max: -3, cond: "fog", hum: 84, wind: 14, press: 1025, uv: "1 · Past", vis: "4.5 km", aqi: "28 · A’lo", rise: "08:41", set: "17:10", note: "Ayozli tuman va sokin osmon." },
      { name: "Turkiston", temp: 11, feels: 10, min: 3, max: 13, cond: "sunny", hum: 52, wind: 11, press: 1020, uv: "3 · Mo‘tadil", vis: "18 km", aqi: "25 · A’lo", rise: "07:31", set: "17:01", note: "Tarixiy Turkiston uzra ochiq quyoshli kun." }
    ]
  },
  {
    id: "russia",
    name: "Rossiya",
    region: "Yevropa",
    skyline: "russia",
    defaultCity: "Moskva",
    cities: [
      { name: "Moskva", temp: -5, feels: -10, min: -8, max: -2, cond: "snow", hum: 84, wind: 16, press: 1014, uv: "1 · Past", vis: "6.4 km", aqi: "27 · A’lo", rise: "08:35", set: "15:59", note: "Qizil maydon uzra sokin qishki qor yog‘moqda." },
      { name: "Sankt-Peterburg", temp: -3, feels: -8, min: -6, max: -1, cond: "fog", hum: 91, wind: 18, press: 1009, uv: "1 · Past", vis: "3.6 km", aqi: "22 · A’lo", rise: "09:24", set: "15:58", note: "Neva daryosi bo‘ylab qishki tuman va nam salqinlik." },
      { name: "Qozon", temp: -7, feels: -12, min: -11, max: -4, cond: "snow", hum: 82, wind: 15, press: 1018, uv: "1 · Past", vis: "6.8 km", aqi: "25 · A’lo", rise: "07:51", set: "15:13", note: "Volga sohilida oppoq qor qoplami." },
      { name: "Sochi", temp: 13, feels: 12, min: 9, max: 15, cond: "rain", hum: 81, wind: 14, press: 1014, uv: "2 · Past", vis: "9.5 km", aqi: "18 · A’lo", rise: "07:45", set: "16:57", note: "Subtropik sohilda iliq yomg‘ir." },
      { name: "Novosibirsk", temp: -14, feels: -21, min: -19, max: -11, cond: "snow", hum: 79, wind: 17, press: 1029, uv: "1 · Past", vis: "5.8 km", aqi: "30 · Yaxshi", rise: "09:22", set: "16:54", note: "Sibir qishining sof sovug‘i va mayin qor." },
      { name: "Yekaterinburg", temp: -10, feels: -16, min: -14, max: -7, cond: "cloudy", hum: 80, wind: 14, press: 1024, uv: "1 · Past", vis: "10 km", aqi: "29 · A’lo", rise: "09:05", set: "16:17", note: "Ural tog‘larida sovuq va bulutli kun." },
      { name: "Vladivostok", temp: -4, feels: -10, min: -8, max: -1, cond: "sunny", hum: 55, wind: 22, press: 1022, uv: "2 · Past", vis: "18 km", aqi: "21 · A’lo", rise: "08:30", set: "17:42", note: "Tinch okeani shamoli va yorqin qish quyoshi." }
    ]
  },
  {
    id: "usa",
    name: "AQSh",
    region: "Amerika",
    skyline: "usa",
    defaultCity: "Nyu-York",
    cities: [
      { name: "Nyu-York", temp: 7, feels: 4, min: 3, max: 9, cond: "cloudy", hum: 64, wind: 19, press: 1016, uv: "2 · Past", vis: "15 km", aqi: "28 · A’lo", rise: "07:01", set: "16:29", note: "Manxetten osmono‘parlari ustida sokin kuz-qish bulutlari." },
      { name: "Los-Anjeles", temp: 22, feels: 22, min: 14, max: 24, cond: "sunny", hum: 44, wind: 10, press: 1018, uv: "5 · O‘rtacha", vis: "19 km", aqi: "39 · Yaxshi", rise: "06:41", set: "16:44", note: "Kaliforniyaning doimiy oltin quyoshi." },
      { name: "Sietl", temp: 8, feels: 6, min: 5, max: 10, cond: "rain", hum: 89, wind: 16, press: 1009, uv: "1 · Past", vis: "7.2 km", aqi: "17 · A’lo", rise: "07:36", set: "16:19", note: "Tinch okeani shimoli-g‘arbida klassik yomg‘ir." },
      { name: "Mayami", temp: 26, feels: 28, min: 22, max: 28, cond: "storm", hum: 82, wind: 22, press: 1011, uv: "6 · Yuqori", vis: "8.0 km", aqi: "26 · A’lo", rise: "06:51", set: "17:30", note: "Florida sohilida iliq tropik momaqaldiroq." },
      { name: "Chikago", temp: 0, feels: -5, min: -4, max: 2, cond: "snow", hum: 78, wind: 25, press: 1015, uv: "1 · Past", vis: "6.5 km", aqi: "24 · A’lo", rise: "07:00", set: "16:20", note: "Michigan ko‘li tomondan shamol va qor parchalari." },
      { name: "San-Fransisko", temp: 14, feels: 13, min: 10, max: 16, cond: "fog", hum: 84, wind: 18, press: 1017, uv: "3 · Mo‘tadil", vis: "4.6 km", aqi: "20 · A’lo", rise: "07:07", set: "16:51", note: "Golden Gate ko‘prigini o‘rab turgan mashhur tuman." },
      { name: "Las-Vegas", temp: 18, feels: 17, min: 9, max: 20, cond: "sunny", hum: 24, wind: 11, press: 1020, uv: "4 · O‘rtacha", vis: "22 km", aqi: "31 · Yaxshi", rise: "06:34", set: "16:26", note: "Nevada sahrosida quruq va tiniq quyoshli kun." }
    ]
  },
  {
    id: "southkorea",
    name: "Janubiy Koreya",
    region: "Osiyo",
    skyline: "japan",
    defaultCity: "Seul",
    cities: [
      { name: "Seul", temp: 5, feels: 2, min: -1, max: 8, cond: "sunny", hum: 48, wind: 12, press: 1023, uv: "2 · Past", vis: "16 km", aqi: "34 · Yaxshi", rise: "07:28", set: "17:14", note: "Xangan daryosi bo‘yida musaffo va salqin quyoshli kun." },
      { name: "Pusan", temp: 11, feels: 10, min: 6, max: 13, cond: "cloudy", hum: 58, wind: 16, press: 1020, uv: "3 · Mo‘tadil", vis: "15 km", aqi: "28 · A’lo", rise: "07:13", set: "17:13", note: "Dengiz bo‘yida iliq shabada va yumshoq bulutlar." },
      { name: "Jeju", temp: 13, feels: 12, min: 9, max: 15, cond: "rain", hum: 82, wind: 21, press: 1016, uv: "2 · Past", vis: "8.5 km", aqi: "19 · A’lo", rise: "07:19", set: "17:27", note: "Vulqon orolida dengiz shamoli va mayin yomg‘ir." },
      { name: "Incheon", temp: 5, feels: 2, min: 0, max: 7, cond: "fog", hum: 76, wind: 14, press: 1022, uv: "2 · Past", vis: "5.4 km", aqi: "35 · Yaxshi", rise: "07:30", set: "17:15", note: "Sariq dengiz bo‘ylab yengil qirg‘oq tumani." },
      { name: "Daegu", temp: 8, feels: 7, min: 2, max: 11, cond: "sunny", hum: 46, wind: 10, press: 1022, uv: "3 · Mo‘tadil", vis: "17 km", aqi: "30 · Yaxshi", rise: "07:17", set: "17:13", note: "Ochiq osmon va iliq tushki quyosh." },
      { name: "Daejeon", temp: 6, feels: 4, min: 0, max: 9, cond: "cloudy", hum: 57, wind: 11, press: 1022, uv: "2 · Past", vis: "14 km", aqi: "31 · Yaxshi", rise: "07:24", set: "17:16", note: "Sokin va salqin markaziy hudud havosi." }
    ]
  },
  {
    id: "italy",
    name: "Italiya",
    region: "Yevropa",
    skyline: "italy",
    defaultCity: "Rim",
    cities: [
      { name: "Rim", temp: 15, feels: 15, min: 9, max: 17, cond: "sunny", hum: 61, wind: 10, press: 1018, uv: "3 · Mo‘tadil", vis: "18 km", aqi: "28 · A’lo", rise: "07:19", set: "16:39", note: "Kolizey uzra iliq italyan quyoshi." },
      { name: "Milan", temp: 7, feels: 5, min: 3, max: 9, cond: "fog", hum: 88, wind: 8, press: 1017, uv: "1 · Past", vis: "3.7 km", aqi: "37 · Yaxshi", rise: "07:45", set: "16:40", note: "Lombardiyaning mashhur sokin tumani." },
      { name: "Venetsiya", temp: 9, feels: 7, min: 5, max: 11, cond: "rain", hum: 86, wind: 14, press: 1014, uv: "1 · Past", vis: "7.8 km", aqi: "25 · A’lo", rise: "07:32", set: "16:28", note: "Kanallar ustida mayin yomg‘ir halqalari." },
      { name: "Florensiya", temp: 12, feels: 11, min: 6, max: 14, cond: "cloudy", hum: 70, wind: 9, press: 1017, uv: "2 · Past", vis: "14 km", aqi: "24 · A’lo", rise: "07:31", set: "16:38", note: "Toskana tepaliklari ustida yumshoq bulutlar." },
      { name: "Neapol", temp: 16, feels: 16, min: 11, max: 18, cond: "sunny", hum: 63, wind: 12, press: 1018, uv: "3 · Mo‘tadil", vis: "18 km", aqi: "29 · A’lo", rise: "07:09", set: "16:34", note: "Vezuviy ko‘rfazida yorqin va iliq kun." },
      { name: "Turin", temp: 6, feels: 4, min: 1, max: 8, cond: "cloudy", hum: 79, wind: 7, press: 1018, uv: "1 · Past", vis: "11 km", aqi: "32 · Yaxshi", rise: "07:51", set: "16:48", note: "Alp tog‘lari etagida salqin qish nafasi." }
    ]
  },
  {
    id: "germany",
    name: "Germaniya",
    region: "Yevropa",
    skyline: "uk",
    defaultCity: "Berlin",
    cities: [
      { name: "Berlin", temp: 4, feels: 1, min: 1, max: 6, cond: "cloudy", hum: 82, wind: 16, press: 1012, uv: "1 · Past", vis: "11 km", aqi: "23 · A’lo", rise: "07:54", set: "15:54", note: "Shpree bo‘yida salqin va sokin Yevropa havosi." },
      { name: "Myunxen", temp: 2, feels: -1, min: -2, max: 4, cond: "snow", hum: 86, wind: 13, press: 1016, uv: "1 · Past", vis: "6.8 km", aqi: "18 · A’lo", rise: "07:44", set: "16:20", note: "Bavariyada yumshoq qor parchalari yog‘moqda." },
      { name: "Gamburg", temp: 5, feels: 2, min: 2, max: 7, cond: "rain", hum: 89, wind: 22, press: 1007, uv: "1 · Past", vis: "7.2 km", aqi: "20 · A’lo", rise: "08:13", set: "16:03", note: "Shimoliy port shahrida shamolli yomg‘ir." },
      { name: "Frankfurt", temp: 6, feels: 3, min: 2, max: 8, cond: "rain", hum: 84, wind: 15, press: 1012, uv: "1 · Past", vis: "8.5 km", aqi: "24 · A’lo", rise: "08:03", set: "16:25", note: "Osmono‘parlar uzra mayin yomg‘ir tomchilari." },
      { name: "Kyoln", temp: 7, feels: 4, min: 3, max: 9, cond: "cloudy", hum: 83, wind: 17, press: 1011, uv: "1 · Past", vis: "10 km", aqi: "25 · A’lo", rise: "08:12", set: "16:27", note: "Reyn bo‘ylab bulutli va nam kun." },
      { name: "Shtutgart", temp: 4, feels: 2, min: 0, max: 6, cond: "fog", hum: 87, wind: 9, press: 1015, uv: "1 · Past", vis: "4.4 km", aqi: "22 · A’lo", rise: "07:55", set: "16:28", note: "Vodiy ichida sokin tonggi tuman." }
    ]
  },
  {
    id: "spain",
    name: "Ispaniya",
    region: "Yevropa",
    skyline: "italy",
    defaultCity: "Barselona",
    cities: [
      { name: "Barselona", temp: 16, feels: 16, min: 11, max: 18, cond: "sunny", hum: 62, wind: 12, press: 1018, uv: "3 · Mo‘tadil", vis: "19 km", aqi: "26 · A’lo", rise: "08:01", set: "17:23", note: "Kataloniya sohilida yorqin va iliq quyosh." },
      { name: "Madrid", temp: 12, feels: 11, min: 5, max: 14, cond: "sunny", hum: 54, wind: 10, press: 1020, uv: "3 · Mo‘tadil", vis: "20 km", aqi: "27 · A’lo", rise: "08:21", set: "17:49", note: "Poytaxtda musaffo ko‘k osmon va yumshoq quyosh." },
      { name: "Valensiya", temp: 18, feels: 18, min: 12, max: 20, cond: "sunny", hum: 59, wind: 11, press: 1019, uv: "4 · O‘rtacha", vis: "19 km", aqi: "24 · A’lo", rise: "08:05", set: "17:39", note: "Apelsin bog‘lari ustida iliq bahoriy havo." },
      { name: "Sevilya", temp: 19, feels: 19, min: 11, max: 22, cond: "sunny", hum: 55, wind: 9, press: 1019, uv: "4 · O‘rtacha", vis: "20 km", aqi: "25 · A’lo", rise: "08:22", set: "18:06", note: "Andalusiyada issiq va serquyosh kun." },
      { name: "Malaga", temp: 20, feels: 20, min: 14, max: 22, cond: "cloudy", hum: 64, wind: 13, press: 1018, uv: "4 · O‘rtacha", vis: "17 km", aqi: "23 · A’lo", rise: "08:14", set: "18:02", note: "Kosta-del-Solda iliq dengiz shabadasi." },
      { name: "Bilbao", temp: 13, feels: 12, min: 9, max: 15, cond: "rain", hum: 85, wind: 18, press: 1012, uv: "2 · Past", vis: "8.2 km", aqi: "19 · A’lo", rise: "08:23", set: "17:37", note: "Biskay ko‘rfazidan mayin yomg‘ir." }
    ]
  },
  {
    id: "china",
    name: "Xitoy",
    region: "Osiyo",
    skyline: "malaysia",
    defaultCity: "Shanxay",
    cities: [
      { name: "Shanxay", temp: 14, feels: 13, min: 9, max: 16, cond: "rain", hum: 80, wind: 15, press: 1017, uv: "2 · Past", vis: "8.6 km", aqi: "42 · Yaxshi", rise: "06:34", set: "16:52", note: "Pudong chiroqlari yomg‘ir tomchilarida jilolanmoqda." },
      { name: "Pekin", temp: 3, feels: -1, min: -4, max: 6, cond: "sunny", hum: 34, wind: 16, press: 1026, uv: "2 · Past", vis: "18 km", aqi: "38 · Yaxshi", rise: "07:17", set: "16:50", note: "Shimol shamoli osmonni butunlay tozalagan." },
      { name: "Guanchjou", temp: 23, feels: 24, min: 18, max: 26, cond: "cloudy", hum: 73, wind: 11, press: 1015, uv: "5 · O‘rtacha", vis: "13 km", aqi: "40 · Yaxshi", rise: "06:51", set: "17:40", note: "Janubiy Xitoyda iliq va nam ob-havo." },
      { name: "Shenchjen", temp: 24, feels: 25, min: 19, max: 26, cond: "sunny", hum: 68, wind: 12, press: 1015, uv: "5 · O‘rtacha", vis: "16 km", aqi: "34 · Yaxshi", rise: "06:47", set: "17:39", note: "Texnologiya markazida yorqin quyoshli kun." },
      { name: "Chendu", temp: 12, feels: 11, min: 8, max: 14, cond: "fog", hum: 87, wind: 7, press: 1019, uv: "2 · Past", vis: "4.3 km", aqi: "44 · Yaxshi", rise: "07:42", set: "18:04", note: "Sichuan vodiysida mayin tuman." },
      { name: "Gonkong", temp: 23, feels: 24, min: 19, max: 25, cond: "storm", hum: 83, wind: 21, press: 1012, uv: "4 · O‘rtacha", vis: "7.5 km", aqi: "33 · Yaxshi", rise: "06:46", set: "17:39", note: "Viktoriya ko‘rfazi uzra chaqmoqli dengiz yomg‘iri." }
    ]
  },
  {
    id: "canada",
    name: "Kanada",
    region: "Amerika",
    skyline: "usa",
    defaultCity: "Vankuver",
    cities: [
      { name: "Vankuver", temp: 7, feels: 5, min: 4, max: 9, cond: "rain", hum: 90, wind: 15, press: 1009, uv: "1 · Past", vis: "7.0 km", aqi: "15 · A’lo", rise: "07:47", set: "16:17", note: "Okean va tog‘lar orasida sokin yomg‘ir." },
      { name: "Toronto", temp: 1, feels: -3, min: -3, max: 3, cond: "snow", hum: 80, wind: 19, press: 1016, uv: "1 · Past", vis: "6.4 km", aqi: "20 · A’lo", rise: "07:32", set: "16:42", note: "CN minorasi atrofida yengil qor parchalari." },
      { name: "Monreal", temp: -4, feels: -9, min: -8, max: -1, cond: "snow", hum: 83, wind: 17, press: 1018, uv: "1 · Past", vis: "5.8 km", aqi: "18 · A’lo", rise: "07:13", set: "16:13", note: "Qishki Monrealda oppoq qor yog‘moqda." },
      { name: "Ottava", temp: -5, feels: -10, min: -9, max: -2, cond: "cloudy", hum: 79, wind: 15, press: 1019, uv: "1 · Past", vis: "11 km", aqi: "16 · A’lo", rise: "07:22", set: "16:22", note: "Sovuq va sokin poytaxt havosi." },
      { name: "Kalgari", temp: -7, feels: -13, min: -12, max: -3, cond: "sunny", hum: 58, wind: 18, press: 1022, uv: "2 · Past", vis: "19 km", aqi: "17 · A’lo", rise: "08:23", set: "16:33", note: "Qoyali tog‘lar uzra sovuq ammo yorqin quyosh." },
      { name: "Kvebek", temp: -6, feels: -12, min: -10, max: -3, cond: "snow", hum: 85, wind: 16, press: 1018, uv: "1 · Past", vis: "5.2 km", aqi: "14 · A’lo", rise: "07:09", set: "16:00", note: "Ertaknamo eski shaharda qor yog‘moqda." }
    ]
  },
  {
    id: "egypt",
    name: "Misr",
    region: "Afrika",
    skyline: "egypt",
    defaultCity: "Qohira",
    cities: [
      { name: "Qohira", temp: 22, feels: 22, min: 14, max: 24, cond: "sunny", hum: 43, wind: 13, press: 1017, uv: "5 · O‘rtacha", vis: "17 km", aqi: "44 · Yaxshi", rise: "06:34", set: "16:55", note: "Piramidalar uzra oltin quyosh va iliq Nil shabadasi." },
      { name: "Iskandariya", temp: 20, feels: 20, min: 15, max: 22, cond: "cloudy", hum: 64, wind: 17, press: 1016, uv: "4 · O‘rtacha", vis: "15 km", aqi: "32 · Yaxshi", rise: "06:42", set: "16:58", note: "O‘rta yer dengizi bo‘yida yoqimli salqinlik." },
      { name: "Sharm el-Sheikh", temp: 26, feels: 26, min: 19, max: 28, cond: "sunny", hum: 38, wind: 14, press: 1015, uv: "6 · Yuqori", vis: "22 km", aqi: "23 · A’lo", rise: "06:16", set: "16:48", note: "Qizil dengizda tiniq suv va issiq quyosh." },
      { name: "Xurgada", temp: 25, feels: 25, min: 18, max: 27, cond: "sunny", hum: 40, wind: 16, press: 1016, uv: "6 · Yuqori", vis: "21 km", aqi: "25 · A’lo", rise: "06:19", set: "16:53", note: "Sohil bo‘ylab musaffo va yorqin ob-havo." },
      { name: "Luksor", temp: 26, feels: 25, min: 13, max: 28, cond: "sunny", hum: 30, wind: 10, press: 1017, uv: "6 · Yuqori", vis: "22 km", aqi: "28 · A’lo", rise: "06:22", set: "17:01", note: "Qadimiy ibodatxonalar ustida quruq iliq osmon." }
    ]
  }
];


let useFahrenheit = false;
let currentModalCountry = null;
let currentModalCity = null;
let activeFxOverride = null;
let weatherCanvasRAF = null;
let weatherResizeHandler = null;

function formatTemp(c) {
  if (useFahrenheit) return `${Math.round((c * 9) / 5 + 32)}°`;
  return `${Math.round(c)}°`;
}

function getCityByName(country, cityName) {
  return country.cities.find(c => c.name === cityName) || country.cities[0];
}


function getAtmospherePalette(cond) {
  const palettes = {
    sunny:  { top: "#C99A6B", mid: "#E5C69E", bot: "#6E4F3A", orb: "#FFF3D6", sil1: "#5B4334", sil2: "#3B2B22" },
    cloudy: { top: "#7E7873", mid: "#BFB4A8", bot: "#594A41", orb: "#F3EAE0", sil1: "#4E4139", sil2: "#332924" },
    rain:   { top: "#37424A", mid: "#5D6970", bot: "#2A2B2E", orb: "#C7D3DA", sil1: "#272D32", sil2: "#181C20" },
    storm:  { top: "#22262E", mid: "#3D424F", bot: "#17181E", orb: "#A6B5C9", sil1: "#1D2028", sil2: "#111318" },
    snow:   { top: "#6A7C8C", mid: "#C6D3DC", bot: "#48545E", orb: "#FFFFFF", sil1: "#424F5A", sil2: "#28323B" },
    fog:    { top: "#8D847B", mid: "#D6CEC5", bot: "#5E534B", orb: "#FAF5EE", sil1: "#554B43", sil2: "#362E29" }
  };
  return palettes[cond] || palettes.cloudy;
}

function getSkylinePaths(type, c1, c2) {
  switch (type) {
    case "uzbekistan":
      return `
        <path d="M0 320 L90 270 L180 295 L290 235 L410 275 L540 225 L670 280 L800 245 L800 450 L0 450 Z" fill="${c1}" opacity="0.65"/>
        <path d="M0 365 L120 365 L120 260 L132 230 L144 260 L144 365 L180 365 L180 305 Q215 245 250 305 L250 365 L270 365 L270 275 L345 275 L345 248 Q400 180 455 248 L455 275 L530 275 L530 365 L550 365 L550 305 Q585 245 620 305 L620 365 L656 365 L656 255 L668 225 L680 255 L680 365 L800 365 L800 450 L0 450 Z" fill="${c2}"/>
        <path d="M368 365 L368 308 Q400 268 432 308 L432 365 Z" fill="${c1}" opacity="0.5"/>
      `;
    case "uae":
      return `
        <path d="M0 350 L800 350 L800 450 L0 450 Z" fill="${c1}" opacity="0.35"/>
        <path d="M0 375 L70 375 L70 295 L110 295 L110 375 L140 375 L140 255 L178 240 L178 375 L220 375 L220 270 L255 270 L255 375 L335 375 L350 310 L368 310 L376 230 L386 230 L393 155 L398 92 L402 92 L407 155 L414 230 L424 230 L432 310 L450 310 L465 375 L520 375 L520 260 Q545 225 570 260 L570 375 L615 375 L615 280 L660 280 L660 375 L705 375 L705 305 L748 305 L748 375 L800 375 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "france":
      return `
        <path d="M0 355 Q200 330 400 350 T800 345 L800 450 L0 450 Z" fill="${c1}" opacity="0.45"/>
        <path d="M0 360 L120 360 L120 325 L195 325 L195 360 L290 360 L355 360 Q382 295 394 140 L400 105 L406 140 Q418 295 445 360 L510 360 L510 330 L615 330 L615 360 L670 360 L670 318 Q710 292 750 318 L750 360 L800 360 L800 450 L0 450 Z" fill="${c2}"/>
        <path d="M372 360 Q400 315 428 360 Z" fill="${c1}" opacity="0.65"/>
      `;
    case "japan":
      return `
        <path d="M120 370 L355 185 Q400 178 445 185 L680 370 Z" fill="${c1}" opacity="0.72"/>
        <path d="M355 185 Q400 178 445 185 L478 214 L445 206 L422 222 L400 205 L376 220 L352 206 L322 214 Z" fill="#FFFFFF" opacity="0.55"/>
        <path d="M0 365 L145 365 L145 315 L125 315 L150 295 L132 295 L162 272 L192 295 L174 295 L199 315 L179 315 L179 365 L560 365 L560 285 L540 278 L675 278 L655 285 L655 365 L642 365 L642 302 L573 302 L573 365 L800 365 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "turkey":
      return `
        <path d="M0 350 Q260 315 520 345 T800 330 L800 450 L0 450 Z" fill="${c1}" opacity="0.5"/>
        <path d="M0 365 L160 365 L160 220 L166 195 L172 220 L172 365 L230 365 L230 310 Q275 268 320 310 L320 285 Q400 212 480 285 L480 310 Q525 268 570 310 L570 365 L628 365 L628 220 L634 195 L640 220 L640 365 L800 365 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "switzerland":
      return `
        <path d="M0 340 L110 215 L210 295 L350 155 L465 275 L595 170 L710 285 L800 220 L800 450 L0 450 Z" fill="${c1}" opacity="0.72"/>
        <path d="M0 370 L95 285 L220 345 L390 245 L515 335 L660 250 L800 330 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "malaysia":
      return `
        <path d="M0 360 L800 360 L800 450 L0 450 Z" fill="${c1}" opacity="0.4"/>
        <path d="M0 375 L150 375 L150 305 L210 305 L210 375 L295 375 L295 190 L315 160 L323 112 L331 160 L351 190 L351 255 L449 255 L449 190 L469 160 L477 112 L485 160 L505 190 L505 375 L590 375 L590 295 L655 295 L655 375 L800 375 L800 450 L0 450 Z" fill="${c2}"/>
        <rect x="351" y="268" width="98" height="107" fill="${c1}" opacity="0.28"/>
      `;
    case "russia":
      return `
        <path d="M0 350 Q220 320 440 345 T800 335 L800 450 L0 450 Z" fill="${c1}" opacity="0.48"/>
        <path d="M0 370 L200 370 L200 305 Q225 268 250 305 L250 370 L285 370 L285 275 Q315 232 345 275 L345 370 L368 370 L368 235 L400 165 L432 235 L432 370 L455 370 L455 275 Q485 232 515 275 L515 370 L550 370 L550 305 Q575 268 600 305 L600 370 L800 370 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "usa":
      return `
        <path d="M0 355 L800 355 L800 450 L0 450 Z" fill="${c1}" opacity="0.38"/>
        <path d="M0 375 L45 375 L45 280 L95 280 L95 375 L125 375 L125 225 L170 225 L170 375 L205 375 L205 260 L265 260 L265 375 L315 375 L315 190 L345 190 L360 120 L375 190 L405 190 L405 375 L450 375 L450 240 L515 240 L515 375 L555 375 L555 180 L605 205 L605 375 L665 375 L665 275 L725 275 L725 375 L800 375 L800 450 L0 450 Z" fill="${c2}"/>
      `;
    case "uk":
      return `
        <path d="M0 350 Q240 330 480 350 T800 340 L800 450 L0 450 Z" fill="${c1}" opacity="0.45"/>
        <path d="M0 370 L185 370 L185 265 L235 265 L235 370 L325 370 L325 185 L350 130 L375 185 L375 370 L455 370 L455 295 L615 295 L615 370 L800 370 L800 450 L0 450 Z" fill="${c2}"/>
        <circle cx="350" cy="212" r="14" fill="#FAF8F5" opacity="0.72"/>
      `;
    case "italy":
      return `
        <path d="M0 345 Q210 295 420 338 T800 325 L800 450 L0 450 Z" fill="${c1}" opacity="0.5"/>
        <path d="M0 370 L175 370 L175 268 Q400 245 625 275 L625 370 L800 370 L800 450 L0 450 Z" fill="${c2}"/>
        <g fill="${c1}" opacity="0.58">
          <rect x="210" y="305" width="28" height="44" rx="14"/>
          <rect x="265" y="305" width="28" height="44" rx="14"/>
          <rect x="320" y="305" width="28" height="44" rx="14"/>
          <rect x="375" y="305" width="28" height="44" rx="14"/>
          <rect x="430" y="305" width="28" height="44" rx="14"/>
          <rect x="485" y="305" width="28" height="44" rx="14"/>
          <rect x="540" y="305" width="28" height="44" rx="14"/>
        </g>
      `;
    case "egypt":
    default:
      return `
        <path d="M0 355 Q180 320 380 352 T800 340 L800 450 L0 450 Z" fill="${c1}" opacity="0.5"/>
        <path d="M60 365 L230 220 L400 365 Z" fill="${c1}" opacity="0.82"/>
        <path d="M295 365 L495 175 L695 365 Z" fill="${c2}"/>
        <path d="M565 365 L680 265 L795 365 Z" fill="${c1}" opacity="0.72"/>
        <rect x="0" y="362" width="800" height="88" fill="${c2}"/>
      `;
  }
}

function createLandscapeSVG(skylineType, cond, uid) {
  const p = getAtmospherePalette(cond);
  const rainLines = (cond === "rain" || cond === "storm") ? `
    <g stroke="#FAF8F5" stroke-opacity="0.28" stroke-width="1.3">
      <line x1="90" y1="30" x2="72" y2="115"/>
      <line x1="210" y1="60" x2="192" y2="145"/>
      <line x1="340" y1="20" x2="322" y2="105"/>
      <line x1="480" y1="55" x2="462" y2="140"/>
      <line x1="610" y1="35" x2="592" y2="120"/>
      <line x1="720" y1="70" x2="702" y2="155"/>
    </g>
  ` : "";

  const snowDots = cond === "snow" ? `
    <g fill="#FFFFFF" opacity="0.7">
      <circle cx="120" cy="90" r="3"/><circle cx="240" cy="140" r="2.2"/>
      <circle cx="380" cy="70" r="3.4"/><circle cx="510" cy="130" r="2.5"/>
      <circle cx="660" cy="85" r="3"/><circle cx="740" cy="160" r="2.2"/>
      <circle cx="180" cy="210" r="2.6"/><circle cx="580" cy="200" r="3"/>
    </g>
  ` : "";

  return `
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${p.top}"/>
          <stop offset="56%" stop-color="${p.mid}"/>
          <stop offset="100%" stop-color="${p.bot}"/>
        </linearGradient>
        <radialGradient id="orb_${uid}" cx="72%" cy="26%" r="36%">
          <stop offset="0%" stop-color="${p.orb}" stop-opacity="0.88"/>
          <stop offset="45%" stop-color="${p.orb}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${p.orb}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#sky_${uid})"/>
      <rect width="800" height="450" fill="url(#orb_${uid})"/>
      <circle cx="576" cy="117" r="${cond === "sunny" ? 44 : 28}" fill="${p.orb}" opacity="${cond === "storm" ? 0.25 : 0.72}"/>
      <g fill="#FAF8F5" opacity="${cond === "sunny" ? 0.16 : 0.28}">
        <ellipse cx="195" cy="125" rx="135" ry="26"/>
        <ellipse cx="520" cy="165" rx="165" ry="30"/>
        <ellipse cx="670" cy="105" rx="110" ry="20"/>
      </g>
      ${rainLines}
      ${snowDots}
      ${getSkylinePaths(skylineType, p.sil1, p.sil2)}
    </svg>
  `;
}

/* --------------------------------------------------------------------------
   SAHIFA BO'LIMLARINI CHIZISH (RENDER)
   -------------------------------------------------------------------------- */
function renderHeroFeatured() {
  const uz = COUNTRIES.find(c => c.id === "uzbekistan");
  const namangan = getCityByName(uz, "Namangan");
  document.getElementById("heroFeaturedArt").innerHTML = createLandscapeSVG(uz.skyline, namangan.cond, "hero_feat");
  document.getElementById("heroFeatCity").textContent = `${namangan.name}, ${uz.name}`;
  document.getElementById("heroFeatStatus").textContent = WEATHER_LABELS[namangan.cond].uz;
  document.getElementById("heroFeatTemp").textContent = formatTemp(namangan.temp);
  document.getElementById("heroFeatHum").textContent = `${namangan.hum}%`;
  document.getElementById("heroFeatWind").textContent = `${namangan.wind} km/s`;
  document.getElementById("heroFeatPress").textContent = `${namangan.press} hPa`;

  document.getElementById("heroFeaturedCard").onclick = () => openCountryModal("uzbekistan", "Namangan");
}

function renderHorizontalTrack() {
  const track = document.getElementById("horizontalTrack");
  track.innerHTML = COUNTRIES.map((country, idx) => {
    const city = getCityByName(country, country.defaultCity);
    const w = WEATHER_LABELS[city.cond];
    const previewCities = country.cities.slice(0, 4).map(c => `<span class="city-mini-tag">${c.name}</span>`).join("");
    const extraCount = country.cities.length > 4 ? `<span class="city-mini-tag">+${country.cities.length - 4} shahar</span>` : "";

    return `
      <article class="country-rail-card" data-country="${country.id}" data-city="${city.name}">
        <div class="card-art-layer">
          ${createLandscapeSVG(country.skyline, city.cond, `rail_${idx}`)}
        </div>
        <div class="card-sheen"></div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-region-chip">${country.region}</span>
            <span class="card-weather-pill">${w.icon} ${w.uz}</span>
          </div>
          <div class="card-bottom-row">
            <div class="card-country-meta">
              <div>
                <h3 class="card-country-name">${country.name}</h3>
                <p class="card-capital-sub">${city.name} · ${country.cities.length} ta shahar</p>
              </div>
              <div class="card-temp-big">${formatTemp(city.temp)}</div>
            </div>
            <div class="card-city-tags">
              ${previewCities}${extraCount}
            </div>
            <div class="card-cta-line">
              <span>Ichki shaharlarni ko‘rish</span>
              <span>Kirish →</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  track.querySelectorAll(".country-rail-card").forEach(card => {
    card.addEventListener("click", () => {
      openCountryModal(card.dataset.country, card.dataset.city);
    });
  });
}

function renderUzbekistanSpotlight() {
  const uz = COUNTRIES.find(c => c.id === "uzbekistan");
  const grid = document.getElementById("uzbSpotlightGrid");
  grid.innerHTML = uz.cities.map(city => {
    const w = WEATHER_LABELS[city.cond];
    const isNamangan = city.name === "Namangan";
    return `
      <div class="uzb-city-card ${isNamangan ? "featured-namangan" : ""}" data-city="${city.name}">
        <div class="uzb-card-top">
          <div>
            <h3>${city.name}</h3>
            <small>${w.icon} ${w.uz}</small>
          </div>
          <div class="uzb-temp">${formatTemp(city.temp)}</div>
        </div>
        <div class="uzb-card-bottom">
          <span>Namlik ${city.hum}% · ${city.wind} km/s</span>
          <span>Ochish →</span>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".uzb-city-card").forEach(card => {
    card.addEventListener("click", () => openCountryModal("uzbekistan", card.dataset.city));
  });
}

function renderDirectory(regionFilter = "all") {
  const grid = document.getElementById("directoryGrid");
  const list = regionFilter === "all" ? COUNTRIES : COUNTRIES.filter(c => c.region === regionFilter);

  grid.innerHTML = list.map((country, idx) => {
    const mainCity = getCityByName(country, country.defaultCity);
    const w = WEATHER_LABELS[mainCity.cond];
    const cityChips = country.cities.map(c => `
      <button class="dir-city-chip" data-country="${country.id}" data-city="${c.name}">
        <span>${c.name}</span>
        <strong>${formatTemp(c.temp)}</strong>
      </button>
    `).join("");

    return `
      <div class="dir-card">
        <div class="dir-card-banner" data-country="${country.id}" data-city="${mainCity.name}">
          ${createLandscapeSVG(country.skyline, mainCity.cond, `dir_${regionFilter.replace(/\s+/g, "_")}_${idx}`)}
          <div class="dir-banner-overlay">
            <div class="dir-banner-top">
              <span>${country.region}</span>
              <span>${w.icon} ${w.uz}</span>
            </div>
            <div class="dir-banner-bottom">
              <h3>${country.name}</h3>
              <span class="dir-temp">${formatTemp(mainCity.temp)}</span>
            </div>
          </div>
        </div>
        <div class="dir-card-cities">
          ${cityChips}
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".dir-card-banner").forEach(banner => {
    banner.addEventListener("click", () => openCountryModal(banner.dataset.country, banner.dataset.city));
  });
  grid.querySelectorAll(".dir-city-chip").forEach(btn => {
    btn.addEventListener("click", () => openCountryModal(btn.dataset.country, btn.dataset.city));
  });
}

function renderInsights() {
  const allCities = COUNTRIES.flatMap(country =>
    country.cities.map(city => ({ ...city, countryId: country.id, countryName: country.name }))
  );

  const hottest = [...allCities].sort((a, b) => b.temp - a.temp)[0];
  const coldest = [...allCities].sort((a, b) => a.temp - b.temp)[0];
  const rainiest = allCities.find(c => c.name === "Dubai") || allCities.find(c => c.cond === "rain");
  const uzHighlight = allCities.find(c => c.name === "Namangan");

  const items = [
    { label: "Eng Issiq Nuqta", val: formatTemp(hottest.temp), place: `${hottest.name}, ${hottest.countryName}`, note: WEATHER_LABELS[hottest.cond].uz, cId: hottest.countryId, city: hottest.name },
    { label: "Eng Salqin Nuqta", val: formatTemp(coldest.temp), place: `${coldest.name}, ${coldest.countryName}`, note: WEATHER_LABELS[coldest.cond].uz, cId: coldest.countryId, city: coldest.name },
    { label: "Jonli Yomg‘ir Tajribasi", val: formatTemp(rainiest.temp), place: `${rainiest.name}, ${rainiest.countryName}`, note: "Oynadan oqayotgan yomg‘ir tomchilari", cId: rainiest.countryId, city: rainiest.name },
    { label: "O‘zbekiston Markazi", val: formatTemp(uzHighlight.temp), place: `${uzHighlight.name}, ${uzHighlight.countryName}`, note: "Barcha 14 viloyat bir tizimda", cId: uzHighlight.countryId, city: uzHighlight.name }
  ];

  const grid = document.getElementById("insightsGrid");
  grid.innerHTML = items.map(item => `
    <div class="insight-card" data-country="${item.cId}" data-city="${item.city}">
      <span class="insight-label">${item.label}</span>
      <div class="insight-value">${item.val}</div>
      <div>
        <div class="insight-place">${item.place}</div>
        <div class="insight-note">${item.note}</div>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".insight-card").forEach(card => {
    card.addEventListener("click", () => openCountryModal(card.dataset.country, card.dataset.city));
  });
}

function rerenderAllTemps() {
  renderHeroFeatured();
  renderHorizontalTrack();
  renderUzbekistanSpotlight();
  const activeRegion = document.querySelector(".filter-btn.active")?.dataset.region || "all";
  renderDirectory(activeRegion);
  renderInsights();
  if (currentModalCountry && currentModalCity) {
    populateModalCity(currentModalCountry, currentModalCity, false);
  }
}


function initHorizontalScrollEngine() {
  const section = document.getElementById("horizontal-showcase");
  const viewport = document.getElementById("horizontalViewport");
  const track = document.getElementById("horizontalTrack");
  const progressFill = document.getElementById("railProgressFill");
  const counterEl = document.getElementById("railCounter");

  let targetX = 0;
  let currentX = 0;

  function getMaxTranslate() {
    return Math.max(0, track.scrollWidth - viewport.clientWidth);
  }

  function updateTargetFromScroll() {
    const rect = section.getBoundingClientRect();
    const totalScrollable = section.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));
    targetX = progress * getMaxTranslate();

    progressFill.style.width = `${Math.max(6, progress * 100)}%`;
    const activeIdx = Math.min(COUNTRIES.length, Math.max(1, Math.round(progress * (COUNTRIES.length - 1)) + 1));
    counterEl.textContent = `${String(activeIdx).padStart(2, "0")} / ${COUNTRIES.length}`;
  }

  function animateRail() {
    currentX += (targetX - currentX) * 0.075;
    track.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;
    requestAnimationFrame(animateRail);
  }

  window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
  window.addEventListener("resize", updateTargetFromScroll);
  updateTargetFromScroll();
  animateRail();

  document.getElementById("railNext").addEventListener("click", () => {
    window.scrollBy({ top: window.innerHeight * 0.55, behavior: "smooth" });
  });
  document.getElementById("railPrev").addEventListener("click", () => {
    window.scrollBy({ top: -window.innerHeight * 0.55, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   DAVLAT VA ICHKI SHAHARLAR MODALI
   -------------------------------------------------------------------------- */
function openCountryModal(countryId, cityName) {
  const country = COUNTRIES.find(c => c.id === countryId) || COUNTRIES[0];
  const city = getCityByName(country, cityName || country.defaultCity);

  currentModalCountry = country;
  currentModalCity = city;
  activeFxOverride = null;

  populateModalCity(country, city, true);

  const modal = document.getElementById("weatherModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCountryModal() {
  const modal = document.getElementById("weatherModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  stopWeatherCanvas();
}

function populateModalCity(country, city, restartCanvas = true) {
  currentModalCountry = country;
  currentModalCity = city;

  const activeCond = activeFxOverride || city.cond;
  const w = WEATHER_LABELS[activeCond];

  document.getElementById("modalRegionTag").textContent = country.region;
  document.getElementById("modalCountryName").textContent = country.name;
  document.getElementById("modalCityBadge").textContent = city.name;

  document.getElementById("modalConditionPill").textContent = `${w.icon} ${w.uz}`;
  document.getElementById("modalCityTitle").textContent = city.name;
  document.getElementById("modalCityDesc").textContent = activeFxOverride ? w.desc : city.note;

  document.getElementById("modalBigTemp").textContent = formatTemp(city.temp);
  document.getElementById("modalFeelsLike").textContent = formatTemp(city.feels);
  document.getElementById("modalMinMax").textContent = `${formatTemp(city.min)} / ${formatTemp(city.max)}`;

  document.getElementById("mHumidity").textContent = `${city.hum}%`;
  document.getElementById("mWind").textContent = `${city.wind} km/s`;
  document.getElementById("mPressure").textContent = `${city.press} hPa`;
  document.getElementById("mUV").textContent = city.uv;
  document.getElementById("mVisibility").textContent = city.vis;
  document.getElementById("mAQI").textContent = city.aqi;
  document.getElementById("mSunrise").textContent = city.rise;
  document.getElementById("mSunset").textContent = city.set;

  document.getElementById("modalArtBg").innerHTML = createLandscapeSVG(country.skyline, activeCond, `modal_${country.id}_${activeCond}`);

  document.querySelectorAll(".fx-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.fx === activeCond);
  });

  document.getElementById("modalCitiesHeading").textContent = `${country.name.toUpperCase()} SHAHARLARI (${country.cities.length})`;
  const citiesStrip = document.getElementById("modalCitiesStrip");
  citiesStrip.innerHTML = country.cities.map(c => {
    const cw = WEATHER_LABELS[c.cond];
    return `
      <button class="modal-city-btn ${c.name === city.name ? "active" : ""}" data-city="${c.name}">
        <span>${cw.icon} ${c.name}</span>
        <span class="mcb-temp">${formatTemp(c.temp)}</span>
      </button>
    `;
  }).join("");

  citiesStrip.querySelectorAll(".modal-city-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFxOverride = null;
      const nextCity = getCityByName(country, btn.dataset.city);
      populateModalCity(country, nextCity, true);
    });
  });

  const hours = ["Hozir", "17:00", "20:00", "23:00", "03:00", "08:00"];
  const offsets = [0, -1, -2, -4, -5, -2];
  document.getElementById("modalHourlyStrip").innerHTML = hours.map((hr, i) => `
    <div class="hour-box">
      <span>${hr}</span>
      <div>${w.icon}</div>
      <strong>${formatTemp(city.temp + offsets[i])}</strong>
    </div>
  `).join("");

  const days = ["Bugun", "Ertaga", "Payshanba", "Juma", "Shanba", "Yakshanba", "Dushanba"];
  const condCycle = [activeCond, city.cond, "cloudy", "sunny", city.cond, "cloudy", activeCond];
  document.getElementById("modalWeeklyList").innerHTML = days.map((day, i) => {
    const dCond = WEATHER_LABELS[condCycle[i]];
    const dMin = city.min + ((i % 3) - 1);
    const dMax = city.max + (((i + 1) % 3) - 1);
    return `
      <div class="week-row">
        <span>${day}</span>
        <span>${dCond.icon} ${dCond.uz}</span>
        <span class="w-temps">${formatTemp(dMin)} / ${formatTemp(dMax)}</span>
      </div>
    `;
  }).join("");

  if (restartCanvas) {
    startWeatherCanvas(activeCond);
  }
}


function stopWeatherCanvas() {
  if (weatherCanvasRAF) {
    cancelAnimationFrame(weatherCanvasRAF);
    weatherCanvasRAF = null;
  }
  if (weatherResizeHandler) {
    window.removeEventListener("resize", weatherResizeHandler);
    weatherResizeHandler = null;
  }
}

function startWeatherCanvas(mode) {
  stopWeatherCanvas();
  const canvas = document.getElementById("weatherEffectCanvas");
  const ctx = canvas.getContext("2d");
  const shell = document.getElementById("modalShell");

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = shell.clientWidth || window.innerWidth;
    height = shell.clientHeight || window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  weatherResizeHandler = resize;
  window.addEventListener("resize", weatherResizeHandler);

  const streaks = [];
  const glassDrops = [];
  const snowFlakes = [];
  const mistClouds = [];
  const sunMotes = [];
  let lightningAlpha = 0;
  let lightningPath = [];
  let nextLightning = 110;

  if (mode === "rain" || mode === "storm") {
    const streakCount = mode === "storm" ? 190 : 120;
    for (let i = 0; i < streakCount; i++) {
      streaks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 14 + Math.random() * 24,
        speed: (mode === "storm" ? 13 : 8.5) + Math.random() * 6,
        wind: mode === "storm" ? -3.2 : -1.4,
        alpha: 0.16 + Math.random() * 0.28
      });
    }
    const dropCount = mode === "storm" ? 58 : 42;
    for (let i = 0; i < dropCount; i++) {
      glassDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2.2 + Math.random() * 4.4,
        vy: 0.35 + Math.random() * 1.15,
        wobble: Math.random() * Math.PI * 2,
        trail: []
      });
    }
  }

  if (mode === "snow") {
    for (let i = 0; i < 140; i++) {
      snowFlakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.4 + Math.random() * 4.2,
        vy: 0.55 + Math.random() * 1.4,
        vx: -0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.6
      });
    }
  }

  if (mode === "fog" || mode === "cloudy") {
    const count = mode === "fog" ? 16 : 9;
    for (let i = 0; i < count; i++) {
      mistClouds.push({
        x: Math.random() * width,
        y: Math.random() * height,
        rx: 180 + Math.random() * 280,
        ry: 60 + Math.random() * 100,
        vx: (mode === "fog" ? 0.32 : 0.22) + Math.random() * 0.25,
        alpha: mode === "fog" ? (0.08 + Math.random() * 0.08) : (0.04 + Math.random() * 0.05)
      });
    }
  }

  if (mode === "sunny") {
    for (let i = 0; i < 55; i++) {
      sunMotes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 3.2,
        vy: -0.18 - Math.random() * 0.35,
        vx: -0.15 + Math.random() * 0.3,
        alpha: 0.2 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function createLightning() {
    lightningPath = [];
    let lx = width * (0.2 + Math.random() * 0.6);
    let ly = 0;
    lightningPath.push({ x: lx, y: ly });
    while (ly < height * 0.68) {
      lx += (Math.random() - 0.5) * 65;
      ly += 24 + Math.random() * 36;
      lightningPath.push({ x: lx, y: ly });
    }
    lightningAlpha = 0.85;
  }

  let tick = 0;
  function frame() {
    tick++;
    ctx.clearRect(0, 0, width, height);

    if (mode === "rain" || mode === "storm") {
      ctx.lineCap = "round";
      for (const s of streaks) {
        ctx.strokeStyle = `rgba(235, 244, 252, ${s.alpha})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + s.wind * 2, s.y + s.len);
        ctx.stroke();

        s.x += s.wind;
        s.y += s.speed;
        if (s.y > height + 20) {
          s.y = -30;
          s.x = Math.random() * (width + 120);
        }
      }

      for (const d of glassDrops) {
        d.wobble += 0.03;
        const speedPulse = Math.sin(d.wobble) > 0.65 ? d.vy * 2.1 : d.vy * 0.55;
        d.y += speedPulse;
        d.x += Math.sin(d.wobble * 1.4) * 0.22;

        d.trail.push({ x: d.x, y: d.y });
        if (d.trail.length > 16) d.trail.shift();

        if (d.trail.length > 2) {
          ctx.beginPath();
          ctx.moveTo(d.trail[0].x, d.trail[0].y);
          for (let i = 1; i < d.trail.length; i++) {
            ctx.lineTo(d.trail[i].x, d.trail[i].y);
          }
          ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = d.r * 0.65;
          ctx.stroke();
        }

        const grad = ctx.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.3, 0.4, d.x, d.y, d.r * 1.3);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
        grad.addColorStop(0.45, "rgba(210, 228, 242, 0.36)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.05)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.r * 0.86, d.r * 1.18, 0, 0, Math.PI * 2);
        ctx.fill();

        if (d.y > height + 30) {
          d.y = -20 - Math.random() * 80;
          d.x = Math.random() * width;
          d.trail = [];
        }
      }

      if (mode === "storm") {
        nextLightning--;
        if (nextLightning <= 0) {
          createLightning();
          nextLightning = 130 + Math.floor(Math.random() * 170);
        }
        if (lightningAlpha > 0.01) {
          ctx.fillStyle = `rgba(225, 236, 255, ${lightningAlpha * 0.22})`;
          ctx.fillRect(0, 0, width, height);

          ctx.strokeStyle = `rgba(245, 250, 255, ${lightningAlpha})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          lightningPath.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();

          lightningAlpha *= 0.86;
        }
      }
    }

    if (mode === "snow") {
      for (const f of snowFlakes) {
        f.phase += 0.018;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.55;

        const g = ctx.createRadialGradient(f.x, f.y, 0.2, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
        g.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;
      }
    }

    if (mode === "fog" || mode === "cloudy") {
      for (const m of mistClouds) {
        m.x += m.vx;
        if (m.x - m.rx > width) m.x = -m.rx;

        const g = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.rx);
        g.addColorStop(0, `rgba(250, 248, 245, ${m.alpha})`);
        g.addColorStop(1, "rgba(250, 248, 245, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(m.x, m.y, m.rx, m.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (mode === "sunny") {
      const pulse = 0.09 + Math.sin(tick * 0.015) * 0.03;
      const beam = ctx.createRadialGradient(width * 0.78, height * 0.14, 10, width * 0.78, height * 0.14, width * 0.65);
      beam.addColorStop(0, `rgba(255, 243, 210, ${pulse * 2.4})`);
      beam.addColorStop(0.45, `rgba(255, 224, 170, ${pulse})`);
      beam.addColorStop(1, "rgba(255, 224, 170, 0)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, width, height);

      for (const p of sunMotes) {
        p.phase += 0.02;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.2;

        ctx.fillStyle = `rgba(255, 246, 222, ${p.alpha * (0.65 + 0.35 * Math.sin(p.phase))})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
      }
    }

    weatherCanvasRAF = requestAnimationFrame(frame);
  }

  frame();
}


function initHeroAmbientCanvas() {
  const canvas = document.getElementById("heroAmbientCanvas");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.parentElement.clientWidth;
    h = canvas.parentElement.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const orbs = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.5 + Math.random() * 3.5,
    vx: -0.18 + Math.random() * 0.36,
    vy: -0.22 + Math.random() * 0.14,
    alpha: 0.12 + Math.random() * 0.24
  }));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const o of orbs) {
      o.x += o.vx;
      o.y += o.vy;
      if (o.y < -10) o.y = h + 10;
      if (o.x > w + 10) o.x = -10;
      if (o.x < -10) o.x = w + 10;

      ctx.fillStyle = `rgba(169, 134, 106, ${o.alpha})`;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}


function initGlobalSearch() {
  const input = document.getElementById("globalSearch");
  const dropdown = document.getElementById("searchDropdown");

  const searchIndex = COUNTRIES.flatMap(country =>
    country.cities.map(city => ({
      countryId: country.id,
      countryName: country.name,
      region: country.region,
      cityName: city.name,
      temp: city.temp,
      cond: city.cond
    }))
  );

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove("open");
      return;
    }

    const matches = searchIndex.filter(item =>
      item.cityName.toLowerCase().includes(q) ||
      item.countryName.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q)
    ).slice(0, 10);

    if (!matches.length) {
      dropdown.innerHTML = `<div class="search-item"><div class="search-item-main"><strong>Natija topilmadi</strong><span>Boshqa shahar nomini kiriting</span></div></div>`;
    } else {
      dropdown.innerHTML = matches.map(m => `
        <button class="search-item" data-country="${m.countryId}" data-city="${m.cityName}">
          <div class="search-item-main">
            <strong>${m.cityName}</strong>
            <span>${m.countryName} · ${WEATHER_LABELS[m.cond].uz}</span>
          </div>
          <span class="search-item-temp">${formatTemp(m.temp)}</span>
        </button>
      `).join("");

      dropdown.querySelectorAll(".search-item[data-country]").forEach(btn => {
        btn.addEventListener("click", () => {
          dropdown.classList.remove("open");
          input.value = "";
          openCountryModal(btn.dataset.country, btn.dataset.city);
        });
      });
    }

    dropdown.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      dropdown.classList.remove("open");
    }
  });
}


function initUIInteractions() {
  const line = document.getElementById("preloaderLine");
  const preloader = document.getElementById("preloader");
  setTimeout(() => { line.style.width = "100%"; }, 120);
  setTimeout(() => { preloader.classList.add("hidden"); }, 1450);

  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("liveClock").textContent = `Namangan · ${hh}:${mm}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal-up").forEach(el => observer.observe(el));

  document.getElementById("openNamanganBtn").addEventListener("click", () => openCountryModal("uzbekistan", "Namangan"));
  document.getElementById("openDubaiBtn").addEventListener("click", () => openCountryModal("uae", "Dubai"));

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderDirectory(btn.dataset.region);
    });
  });

  document.querySelectorAll(".footer-jump").forEach(btn => {
    btn.addEventListener("click", () => openCountryModal(btn.dataset.country, btn.dataset.city));
  });

  const unitBtn = document.getElementById("unitToggle");
  unitBtn.addEventListener("click", () => {
    useFahrenheit = !useFahrenheit;
    const spans = unitBtn.querySelectorAll("span");
    spans[0].classList.toggle("unit-active", !useFahrenheit);
    spans[1].classList.toggle("unit-active", useFahrenheit);
    rerenderAllTemps();
  });

  document.getElementById("modalClose").addEventListener("click", closeCountryModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeCountryModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCountryModal();
  });

  document.querySelectorAll(".fx-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFxOverride = btn.dataset.fx;
      if (currentModalCountry && currentModalCity) {
        populateModalCity(currentModalCountry, currentModalCity, true);
      }
    });
  });
}


document.addEventListener("DOMContentLoaded", () => {
  renderHeroFeatured();
  renderHorizontalTrack();
  renderUzbekistanSpotlight();
  renderDirectory("all");
  renderInsights();

  initHeroAmbientCanvas();
  initHorizontalScrollEngine();
  initGlobalSearch();
  initUIInteractions();
});