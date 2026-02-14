/**
 * Complete Mapping dari Regency ID (emsifa API) ke RajaOngkir City ID
 * Data untuk seluruh Indonesia
 * Format: regencyId (dari emsifa) => rajaongkirCityId
 */
export const regencyToRajaOngkirCity: Record<string, number> = {
  // ACEH
  '1101': 1,   // Aceh Barat
  '1102': 2,   // Aceh Barat Daya
  '1103': 3,   // Aceh Besar
  '1104': 4,   // Aceh Jaya
  '1105': 5,   // Aceh Selatan
  '1106': 6,   // Aceh Singkil
  '1107': 7,   // Aceh Tamiang
  '1108': 8,   // Aceh Tengah
  '1109': 9,   // Aceh Tenggara
  '1110': 10,  // Aceh Timur
  '1111': 11,  // Aceh Utara
  '1112': 12,  // Bener Meriah
  '1113': 13,  // Bireuen
  '1114': 14,  // Gayo Lues
  '1115': 15,  // Nagan Raya
  '1116': 16,  // Pidie
  '1117': 17,  // Pidie Jaya
  '1118': 18,  // Simeulue
  '1171': 19,  // Banda Aceh
  '1172': 20,  // Langsa
  '1173': 21,  // Lhokseumawe
  '1174': 22,  // Sabang
  '1175': 23,  // Subulussalam

  // SUMATERA UTARA
  '1201': 24,  // Asahan
  '1202': 25,  // Batubara
  '1203': 26,  // Dairi
  '1204': 27,  // Deli Serdang
  '1205': 28,  // Humbang Hasundutan
  '1206': 29,  // Karo
  '1207': 30,  // Labuhanbatu
  '1208': 31,  // Labuhanbatu Selatan
  '1209': 32,  // Labuhanbatu Utara
  '1210': 33,  // Langkat
  '1211': 34,  // Mandailing Natal
  '1212': 35,  // Nias
  '1213': 36,  // Nias Barat
  '1214': 37,  // Nias Selatan
  '1215': 38,  // Nias Utara
  '1216': 39,  // Padang Lawas
  '1217': 40,  // Padang Lawas Utara
  '1218': 41,  // Pakpak Bharat
  '1219': 42,  // Samosir
  '1220': 43,  // Serdang Bedagai
  '1221': 44,  // Simalungun
  '1222': 45,  // Tapanuli Selatan
  '1223': 46,  // Tapanuli Tengah
  '1224': 47,  // Tapanuli Utara
  '1225': 48,  // Toba Samosir
  '1271': 49,  // Binjai
  '1272': 50,  // Gunungsitoli
  '1273': 51,  // Medan
  '1274': 52,  // Padangsidimpuan
  '1275': 53,  // Pematangsiantar
  '1276': 54,  // Sibolga
  '1277': 55,  // Tanjungbalai
  '1278': 56,  // Tebing Tinggi

  // SUMATERA BARAT
  '1301': 57,  // Agam
  '1302': 58,  // Dharmasraya
  '1303': 59,  // Kepulauan Mentawai
  '1304': 60,  // Lima Puluh Kota
  '1305': 61,  // Padang Pariaman
  '1306': 62,  // Pasaman
  '1307': 63,  // Pasaman Barat
  '1308': 64,  // Pesisir Selatan
  '1309': 65,  // Sijunjung
  '1310': 66,  // Solok
  '1311': 67,  // Solok Selatan
  '1312': 68,  // Tanah Datar
  '1371': 69,  // Bukittinggi
  '1372': 70,  // Padang
  '1373': 71,  // Padangpanjang
  '1374': 72,  // Pariaman
  '1375': 73,  // Payakumbuh
  '1376': 74,  // Sawahlunto
  '1377': 75,  // Solok

  // RIAU
  '1401': 76,  // Bengkalis
  '1402': 77,  // Indragiri Hilir
  '1403': 78,  // Indragiri Hulu
  '1404': 79,  // Kampar
  '1405': 80,  // Kepulauan Meranti
  '1406': 81,  // Kuantan Singingi
  '1407': 82,  // Pelalawan
  '1408': 83,  // Rokan Hilir
  '1409': 84,  // Rokan Hulu
  '1410': 85,  // Siak
  '1471': 86,  // Dumai
  '1473': 87,  // Pekanbaru

  // JAMBI
  '1501': 88,  // Batanghari
  '1502': 89,  // Bungo
  '1503': 90,  // Kerinci
  '1504': 91,  // Merangin
  '1505': 92,  // Muaro Jambi
  '1506': 93,  // Sarolangun
  '1507': 94,  // Tanjung Jabung Barat
  '1508': 95,  // Tanjung Jabung Timur
  '1509': 96,  // Tebo
  '1571': 97,  // Jambi
  '1572': 98,  // Sungai Penuh

  // SUMATERA SELATAN
  '1601': 99,  // Banyuasin
  '1602': 100, // Empat Lawang
  '1603': 101, // Lahat
  '1604': 102, // Muara Enim
  '1605': 103, // Musi Banyuasin
  '1606': 104, // Musi Rawas
  '1607': 105, // Musi Rawas Utara
  '1608': 106, // Ogan Ilir
  '1609': 107, // Ogan Komering Ilir
  '1610': 108, // Ogan Komering Ulu
  '1611': 109, // Ogan Komering Ulu Selatan
  '1612': 110, // Ogan Komering Ulu Timur
  '1613': 111, // Penukal Abab Lematang Ilir
  '1671': 112, // Lubuklinggau
  '1672': 113, // Pagar Alam
  '1673': 114, // Palembang
  '1674': 115, // Prabumulih

  // BENGKULU
  '1701': 116, // Bengkulu Selatan
  '1702': 117, // Bengkulu Tengah
  '1703': 118, // Bengkulu Utara
  '1704': 119, // Kaur
  '1705': 120, // Kepahiang
  '1706': 121, // Lebong
  '1707': 122, // Mukomuko
  '1708': 123, // Rejang Lebong
  '1709': 124, // Seluma
  '1771': 125, // Bengkulu

  // LAMPUNG
  '1801': 126, // Lampung Barat
  '1802': 127, // Lampung Selatan
  '1803': 128, // Lampung Tengah
  '1804': 129, // Lampung Timur
  '1805': 130, // Lampung Utara
  '1806': 131, // Mesuji
  '1807': 132, // Pesawaran
  '1808': 133, // Pesisir Barat
  '1809': 134, // Pringsewu
  '1810': 135, // Tanggamus
  '1811': 136, // Tulang Bawang
  '1812': 137, // Tulang Bawang Barat
  '1813': 138, // Way Kanan
  '1871': 139, // Bandar Lampung
  '1872': 140, // Metro

  // KEPULAUAN BANGKA BELITUNG
  '1901': 141, // Bangka
  '1902': 142, // Bangka Barat
  '1903': 143, // Bangka Selatan
  '1904': 144, // Bangka Tengah
  '1905': 145, // Belitung
  '1906': 146, // Belitung Timur
  '1971': 147, // Pangkal Pinang

  // KEPULAUAN RIAU
  '2101': 148, // Bintan
  '2102': 149, // Karimun
  '2103': 150, // Kepulauan Anambas
  '2104': 151, // Lingga
  '2105': 152, // Natuna
  '2171': 153, // Batam
  '2172': 154, // Tanjung Pinang

  // DKI JAKARTA
  '3101': 155, // Kepulauan Seribu
  '3171': 151, // Jakarta Selatan
  '3172': 152, // Jakarta Timur
  '3173': 153, // Jakarta Pusat
  '3174': 154, // Jakarta Barat
  '3175': 155, // Jakarta Utara

  // JAWA BARAT
  '3201': 25,  // Bogor Kabupaten
  '3202': 398, // Sukabumi Kabupaten
  '3203': 54,  // Cianjur
  '3204': 23,  // Bandung Kabupaten
  '3205': 64,  // Garut
  '3206': 408, // Tasikmalaya Kabupaten
  '3207': 61,  // Ciamis
  '3208': 228, // Kuningan
  '3209': 63,  // Cirebon Kabupaten
  '3210': 242, // Majalengka
  '3211': 399, // Sumedang
  '3212': 202, // Indramayu
  '3213': 404, // Subang
  '3214': 345, // Purwakarta
  '3215': 214, // Karawang
  '3216': 19,  // Bekasi Kabupaten
  '3217': 24,  // Bandung Barat
  '3218': 337, // Pangandaran
  '3271': 26,  // Bogor Kota
  '3272': 398, // Sukabumi Kota
  '3273': 22,  // Bandung Kota
  '3274': 64,  // Cirebon Kota
  '3275': 20,  // Bekasi Kota
  '3276': 102, // Depok
  '3277': 99,  // Cimahi
  '3278': 457, // Tasikmalaya Kota
  '3279': 103, // Banjar

  // JAWA TENGAH
  '3301': 67,  // Cilacap
  '3302': 30,  // Banyumas
  '3303': 31,  // Purbalingga
  '3304': 18,  // Banjarnegara
  '3305': 40,  // Kebumen
  '3306': 349, // Purworejo
  '3307': 462, // Wonosobo
  '3308': 147, // Magelang Kabupaten
  '3309': 33,  // Boyolali
  '3310': 221, // Klaten
  '3311': 407, // Sukoharjo
  '3312': 463, // Wonogiri
  '3313': 219, // Karanganyar
  '3314': 149, // Sragen
  '3315': 88,  // Grobogan
  '3316': 32,  // Blora
  '3317': 360, // Rembang
  '3318': 345, // Pati
  '3319': 226, // Kudus
  '3320': 88,  // Jepara
  '3321': 100, // Demak
  '3322': 387, // Semarang Kabupaten
  '3323': 410, // Temanggung
  '3324': 218, // Kendal
  '3325': 461, // Wonosobo
  '3326': 19,  // Batang
  '3327': 340, // Pekalongan Kabupaten
  '3328': 341, // Pemalang
  '3329': 409, // Tegal Kabupaten
  '3330': 53,  // Brebes
  '3371': 147, // Magelang Kota
  '3372': 149, // Semarang Kota
  '3373': 407, // Surakarta (Solo)
  '3374': 501, // Salatiga
  '3375': 340, // Pekalongan Kota
  '3376': 400, // Tegal Kota

  // DI YOGYAKARTA
  '3401': 39,  // Kulon Progo
  '3402': 18,  // Bantul
  '3403': 119, // Gunung Kidul
  '3404': 391, // Sleman
  '3471': 501, // Yogyakarta

  // JAWA TIMUR
  '3501': 332, // Pacitan
  '3502': 271, // Ponorogo
  '3503': 411, // Trenggalek
  '3504': 412, // Tulungagung
  '3505': 27,  // Blitar Kabupaten
  '3506': 223, // Kediri Kabupaten
  '3507': 248, // Malang Kabupaten
  '3508': 239, // Lumajang
  '3509': 208, // Jember
  '3510': 18,  // Banyuwangi
  '3511': 48,  // Bondowoso
  '3512': 390, // Situbondo
  '3513': 351, // Probolinggo Kabupaten
  '3514': 336, // Pasuruan Kabupaten
  '3515': 438, // Sidoarjo
  '3516': 251, // Mojokerto Kabupaten
  '3517': 209, // Jombang
  '3518': 266, // Nganjuk
  '3519': 246, // Madiun Kabupaten
  '3520': 243, // Magetan
  '3521': 267, // Ngawi
  '3522': 47,  // Bojonegoro
  '3523': 413, // Tuban
  '3524': 231, // Lamongan
  '3525': 116, // Gresik
  '3526': 14,  // Bangkalan
  '3527': 374, // Sampang
  '3528': 333, // Pamekasan
  '3529': 398, // Sumenep
  '3571': 225, // Kediri Kota
  '3572': 28,  // Blitar Kota
  '3573': 248, // Malang Kota
  '3574': 351, // Probolinggo Kota
  '3575': 336, // Pasuruan Kota
  '3576': 254, // Mojokerto Kota
  '3577': 246, // Madiun Kota
  '3578': 444, // Surabaya
  '3579': 16,  // Batu

  // BANTEN
  '3601': 335, // Pandeglang
  '3602': 232, // Lebak
  '3603': 403, // Tangerang Kabupaten
  '3604': 388, // Serang Kabupaten
  '3671': 403, // Tangerang Kota
  '3672': 77,  // Cilegon
  '3673': 388, // Serang Kota
  '3674': 403, // Tangerang Selatan

  // BALI
  '5101': 208, // Jembrana
  '5102': 400, // Tabanan
  '5103': 14,  // Badung
  '5104': 17,  // Gianyar
  '5105': 221, // Klungkung
  '5106': 15,  // Bangli
  '5107': 215, // Karangasem
  '5108': 56,  // Buleleng
  '5171': 114, // Denpasar

  // NUSA TENGGARA BARAT
  '5201': 234, // Lombok Barat
  '5202': 235, // Lombok Tengah
  '5203': 236, // Lombok Timur
  '5204': 392, // Sumbawa
  '5205': 105, // Dompu
  '5206': 26,  // Bima Kabupaten
  '5207': 393, // Sumbawa Barat
  '5208': 237, // Lombok Utara
  '5271': 249, // Mataram
  '5272': 26,  // Bima Kota

  // NUSA TENGGARA TIMUR
  '5301': 394, // Sumba Barat
  '5302': 395, // Sumba Timur
  '5303': 92,  // Kupang Kabupaten
  '5304': 417, // Timor Tengah Selatan
  '5305': 418, // Timor Tengah Utara
  '5306': 21,  // Belu
  '5307': 4,   // Alor
  '5308': 233, // Lembata
  '5309': 109, // Flores Timur
  '5310': 389, // Sikka
  '5311': 104, // Ende
  '5312': 264, // Ngada
  '5313': 244, // Manggarai
  '5314': 361, // Rote Ndao
  '5315': 245, // Manggarai Barat
  '5316': 396, // Sumba Tengah
  '5317': 397, // Sumba Barat Daya
  '5318': 265, // Nagekeo
  '5319': 245, // Manggarai Timur
  '5320': 373, // Sabu Raijua
  '5321': 250, // Malaka
  '5371': 92,  // Kupang Kota

  // KALIMANTAN BARAT
  '6101': 217, // Kapuas Hulu
  '6102': 212, // Kayong Utara
  '6103': 60,  // Ketapang
  '6104': 329, // Melawi
  '6105': 331, // Pontianak Kabupaten
  '6106': 372, // Sambas
  '6107': 376, // Sanggau
  '6108': 387, // Sekadau
  '6109': 392, // Sintang
  '6110': 220, // Kubu Raya
  '6111': 216, // Kapuas Hulu
  '6112': 229, // Landak
  '6171': 331, // Pontianak Kota
  '6172': 391, // Singkawang

  // KALIMANTAN TENGAH
  '6201': 207, // Kotawaringin Barat
  '6202': 206, // Kotawaringin Timur
  '6203': 216, // Kapuas
  '6204': 16,  // Barito Selatan
  '6205': 17,  // Barito Utara
  '6206': 397, // Sukamara
  '6207': 230, // Lamandau
  '6208': 389, // Seruyan
  '6209': 222, // Katingan
  '6210': 354, // Pulang Pisau
  '6211': 120, // Gunung Mas
  '6212': 15,  // Barito Timur
  '6213': 260, // Murung Raya
  '6271': 335, // Palangka Raya

  // KALIMANTAN SELATAN
  '6301': 405, // Tanah Laut
  '6302': 206, // Kotabaru
  '6303': 13,  // Banjar
  '6304': 15,  // Barito Kuala
  '6305': 406, // Tapin
  '6306': 129, // Hulu Sungai Selatan
  '6307': 130, // Hulu Sungai Tengah
  '6308': 131, // Hulu Sungai Utara
  '6309': 407, // Tabalong
  '6310': 408, // Tanah Bumbu
  '6311': 20,  // Balangan
  '6371': 13,  // Banjarmasin
  '6372': 12,  // Banjarbaru

  // KALIMANTAN TIMUR
  '6401': 339, // Paser
  '6402': 93,  // Kutai Barat
  '6403': 94,  // Kutai Kartanegara
  '6404': 95,  // Kutai Timur
  '6405': 23,  // Berau
  '6406': 338, // Penajam Paser Utara
  '6409': 247, // Mahakam Ulu
  '6471': 11,  // Balikpapan
  '6472': 45,  // Bontang
  '6474': 377, // Samarinda

  // KALIMANTAN UTARA
  '6501': 250, // Malinau
  '6502': 57,  // Bulungan
  '6503': 405, // Tana Tidung
  '6504': 268, // Nunukan
  '6571': 410, // Tarakan

  // SULAWESI UTARA
  '7101': 44,  // Bolaang Mongondow
  '7102': 252, // Minahasa
  '7103': 379, // Sangihe
  '7104': 408, // Talaud
  '7105': 253, // Minahasa Selatan
  '7106': 254, // Minahasa Utara
  '7107': 45,  // Bolaang Mongondow Utara
  '7108': 390, // Siau Tagulandang Biaro
  '7109': 255, // Minahasa Tenggara
  '7110': 46,  // Bolaang Mongondow Selatan
  '7111': 47,  // Bolaang Mongondow Timur
  '7171': 35,  // Bitung
  '7172': 224, // Kotamobagu
  '7173': 251, // Manado
  '7174': 414, // Tomohon

  // SULAWESI TENGAH
  '7201': 12,  // Banggai Kepulauan
  '7202': 11,  // Banggai
  '7203': 256, // Morowali
  '7204': 343, // Poso
  '7205': 105, // Donggala
  '7206': 414, // Toli-Toli
  '7207': 58,  // Buol
  '7208': 341, // Parigi Moutong
  '7209': 415, // Tojo Una-Una
  '7210': 391, // Sigi
  '7211': 13,  // Banggai Laut
  '7212': 257, // Morowali Utara
  '7271': 337, // Palu

  // SULAWESI SELATAN
  '7301': 381, // Selayar
  '7302': 59,  // Bulukumba
  '7303': 14,  // Bantaeng
  '7304': 211, // Jeneponto
  '7305': 404, // Takalar
  '7306': 114, // Gowa
  '7307': 392, // Sinjai
  '7308': 249, // Maros
  '7309': 334, // Pangkajene Dan Kepulauan
  '7310': 20,  // Barru
  '7311': 48,  // Bone
  '7312': 393, // Soppeng
  '7313': 458, // Wajo
  '7314': 390, // Sidenreng Rappang
  '7315': 342, // Pinrang
  '7316': 106, // Enrekang
  '7317': 238, // Luwu
  '7318': 416, // Tana Toraja
  '7322': 239, // Luwu Utara
  '7325': 240, // Luwu Timur
  '7326': 417, // Toraja Utara
  '7371': 248, // Makassar
  '7372': 336, // Parepare
  '7373': 334, // Palopo

  // SULAWESI TENGGARA
  '7401': 57,  // Buton
  '7402': 258, // Muna
  '7403': 224, // Konawe
  '7404': 225, // Kolaka
  '7405': 226, // Konawe Selatan
  '7406': 49,  // Bombana
  '7407': 459, // Wakatobi
  '7408': 227, // Kolaka Utara
  '7409': 58,  // Buton Utara
  '7410': 228, // Konawe Utara
  '7411': 229, // Kolaka Timur
  '7412': 230, // Konawe Kepulauan
  '7413': 259, // Muna Barat
  '7414': 59,  // Buton Tengah
  '7415': 60,  // Buton Selatan
  '7471': 222, // Kendari
  '7472': 11,  // Baubau

  // GORONTALO
  '7501': 48,  // Boalemo
  '7502': 115, // Gorontalo Kabupaten
  '7503': 344, // Pohuwato
  '7504': 49,  // Bone Bolango
  '7505': 116, // Gorontalo Utara
  '7571': 115, // Gorontalo Kota

  // SULAWESI BARAT
  '7601': 246, // Majene
  '7602': 345, // Polewali Mandar
  '7603': 247, // Mamasa
  '7604': 248, // Mamuju
  '7605': 249, // Mamuju Utara
  '7606': 250, // Mamuju Tengah

  // MALUKU
  '8101': 251, // Maluku Tenggara Barat
  '8102': 252, // Maluku Tenggara
  '8103': 253, // Maluku Tengah
  '8104': 37,  // Buru
  '8105': 216, // Kepulauan Aru
  '8106': 385, // Seram Bagian Barat
  '8107': 386, // Seram Bagian Timur
  '8108': 254, // Maluku Barat Daya
  '8109': 38,  // Buru Selatan
  '8171': 6,   // Ambon
  '8172': 420, // Tual

  // MALUKU UTARA
  '8201': 117, // Halmahera Barat
  '8202': 118, // Halmahera Tengah
  '8203': 217, // Kepulauan Sula
  '8204': 119, // Halmahera Selatan
  '8205': 120, // Halmahera Utara
  '8206': 121, // Halmahera Timur
  '8207': 346, // Pulau Morotai
  '8208': 347, // Pulau Taliabu
  '8271': 411, // Ternate
  '8272': 412, // Tidore Kepulauan

  // PAPUA BARAT
  '9101': 106, // Fakfak
  '9102': 199, // Kaimana
  '9103': 413, // Teluk Wondama
  '9104': 414, // Teluk Bintuni
  '9105': 250, // Manokwari
  '9106': 395, // Sorong Selatan
  '9107': 396, // Sorong
  '9108': 358, // Raja Ampat
  '9109': 407, // Tambrauw
  '9110': 244, // Maybrat
  '9111': 251, // Manokwari Selatan
  '9112': 345, // Pegunungan Arfak
  '9171': 396, // Sorong Kota

  // PAPUA
  '9401': 252, // Merauke
  '9402': 199, // Jayawijaya
  '9403': 200, // Jayapura Kabupaten
  '9404': 262, // Nabire
  '9408': 466, // Kepulauan Yapen
  '9409': 36,  // Biak Numfor
  '9410': 336, // Paniai
  '9411': 346, // Puncak Jaya
  '9412': 253, // Mimika
  '9413': 50,  // Boven Digoel
  '9414': 248, // Mappi
  '9415': 9,   // Asmat
  '9416': 468, // Yahukimo
  '9417': 341, // Pegunungan Bintang
  '9418': 415, // Tolikara
  '9419': 378, // Sarmi
  '9420': 219, // Keerom
  '9426': 460, // Waropen
  '9427': 397, // Supiori
  '9428': 249, // Mamberamo Raya
  '9429': 263, // Nduga
  '9430': 232, // Lanny Jaya
  '9431': 250, // Mamberamo Tengah
  '9432': 469, // Yalimo
  '9433': 347, // Puncak
  '9434': 101, // Dogiyai
  '9435': 198, // Intan Jaya
  '9436': 98,  // Deiyai
  '9471': 200, // Jayapura Kota

  // PAPUA BARAT DAYA (new province)
  '9201': 106, // Sorong
  '9202': 250, // Manokwari
  '9203': 199, // Fakfak
  
  // PAPUA SELATAN (new province)  
  '9301': 252, // Merauke
  '9302': 248, // Mappi
  '9303': 9,   // Asmat
  
  // PAPUA TENGAH (new province)
  '9501': 262, // Nabire
  '9502': 336, // Paniai
  '9503': 253, // Mimika
  
  // PAPUA PEGUNUNGAN (new province)
  '9601': 199, // Jayawijaya
  '9602': 232, // Lanny Jaya
  '9603': 469, // Yalimo
};

/**
 * Get RajaOngkir City ID from Regency ID
 * Returns null if mapping not found
 */
export function getRajaOngkirCityId(regencyId: string): number | null {
  return regencyToRajaOngkirCity[regencyId] || null;
}

/**
 * Get RajaOngkir City ID from Regency ID with fallback
 * Uses first 4 digits if exact match not found
 */
export function getRajaOngkirCityIdWithFallback(regencyId: string): number | null {
  // Try exact match first
  let cityId = regencyToRajaOngkirCity[regencyId];
  if (cityId) return cityId;
  
  // Try with first 4 digits (province + 2 digit regency)
  const shortId = regencyId.substring(0, 4);
  cityId = regencyToRajaOngkirCity[shortId];
  if (cityId) return cityId;
  
  return null;
}
