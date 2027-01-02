// Daftar tempat, satu baris per tempat:
// ID Google (tanpa "ChIJ") | nama | nomor kawasan | kategori | keterangan (kosong = bawaan kategori) | lokasi (kosong = kawasan) | 1 kalau ada menu babi
const KAWASAN = ["Frankfurt, Arcadia & Glaze", "Scientia", "Sektor 1 (Kelapa)", "Sorrento & Jl. Ir. Sukarno", "Maggiore", "Lainnya", "Pisa Grande", "Verona & Gatot Subroto", "Aniva", "Summarecon Mall & Sentra", "CBD & Paramount Center", "Golden 8, Beryl & Diamond", "Pasar Modern Paramount", "Springs & Goldfinch", "Hampton", "Bolsena", "Madison & Hudson", "Mendrisio & Il Lago", "The Hood & Taman Rasa"];
const KET = {"jepang": "Masakan Korea.", "es": "Minuman teh.", "chinese": "Chinese food.", "nusantara": "Masakan Nusantara.", "barat": "Burger.", "mie": "Bakmi.", "vege": "Menu vegetarian.", "pasar": "Bubur.", "kopi": "Kedai kopi.", "thai": "Masakan Thailand.", "roti": "Roti dan kue.", "seafood": "Seafood."};
const TOKO_SENDIRI = {id:"soursweetbake",n:"soursweetbake",a:"Gading Serpong, pesan online",k:"roti",d:"Roti sisir, bolu, bakpao homemade, dan dessert Taiwan Fú Bowl.",z:"Lainnya",web:"https://soursweetbake.my.id",wa:"6289616797855",milik:1,foto:"foto/ssb-kartu.jpg",logo:"foto/ssb-logo.jpg",menu:[{f:"foto/ssb-bakpao.jpg",j:"Bakpao homemade",h:["Ayam: Rp13.000","Tausa: Rp12.000","Coklat: Rp11.000"],t:"Pesan H-1, minimal 3 pc. Paket isi 5 (boleh campur rasa) gratis box dan diskon Rp5.000."},{f:"foto/ssb-fu-bowl.jpg",j:"Fú Bowl, QQ Royal Jasmine",h:["Single 360 ml: Rp25.000","Reguler 500 ml: Rp35.000","Promo 2 reguler: Rp60.000"],t:"Siap jam 14.00 dan 17.00. Pesan paling lambat 2 jam sebelumnya, pesanan banyak H-1."},{f:"foto/ssb-lapis-mocca.jpg",j:"Bolu lapis mocca meses",t:"Tersedia dalam kemasan Natal. Tanya harga lewat WhatsApp."},{f:"foto/ssb-lapis-keju.jpg",j:"Bolu lapis buttercream vanilla keju",t:"Tersedia dalam kemasan Natal. Tanya harga lewat WhatsApp."},{f:"foto/ssb-roti-sisir.jpg",j:"Roti isi 4 dalam box Natal",t:"Topping keju dan meses. Tanya harga lewat WhatsApp."},{f:"foto/ssb-hampers.jpg",j:"Hampers Natal",t:"Box dengan pita dan kartu ucapan. Tanya harga lewat WhatsApp."}]};
const TEMPAT = `
kT1tPl79aS4RBQp0j5CMzm8|Bakmi Wie Sin|0|mie|Bakmi halus dengan bakso goreng dan siomay.|Vienna Grande|1
IdJMLvr9aS4RX0yj9bDqJ6o|Mak Gobang|1|nusantara|Masakan rumahan: iga bakar dan gurame kipas.|Ruko Faraday, Blok A 20-21
f12I0Kf9aS4R6mNzP6esZko|Monkey Head Coffee Roasters|2|kopi|Sangrai sendiri, dari americano sampai seduh manual.|Jl. Kelapa Gading Barat
C0k3hOf7aS4RcAiDbGJiFYw|Obihiro Nikudon|3|jepang|Semangkuk nasi dengan daging sapi panggang, juga unagi.|Jl. Ir. Sukarno
Q6SeVQD7aS4R4b8ZMyL9CU0|Nilay Makassar Seafood|4|seafood|Seafood Makassar: ikan parape, kepiting, es pisang ijo.|Maggiore Square
dfIlCqH7aS4R6vEv3YOA4Qk|Tadaima Bakehouse|3|roti|Roti ala Jepang dengan isian mochi.|North Sorrento
@
_1j48XP8aS4RkrKrpkHBg5Q|Pasar Modern Paramount|2|pasar|Pasar segar di pagi hari dengan banyak jajanan.|Jl. Kelapa Lilin Raya
B8km91f9aS4RtTftknSJFjY|Jjukumi Joa|6|jepang|Gurita kecil pedas ala Korea, bisa pilih level pedas.
sVgtR7b7aS4RKPHIXmz-Swk|Akibat Bebek Muda|3|nusantara|Bebek muda goreng garing dengan aneka sambal.|Sorrento Place
0wL2L5H9aS4Rx9HBV689k9Y|Bakmi Cide|7|mie|Bakmi kenyal, ada pilihan topping ayam.|Verona Junction|1
2SUt9P39aS4RaB2tGDW0NTI|Exquise Patisserie|8|roti|Kue potong, croissant mini, dan poffertjes.|Aniva Grande
92qxAAD9aS4RdwQ-tlTYum4|Republik Seafood|5|seafood|Rahang tuna bakar dan pojok sambal ambil sendiri.|Gading Serpong Boulevard
V09YLof9aS4RZIfzGWYZ0Zs|Kopi Saking|6|kopi|Sangrai sendiri; es kopi susu dan latte aren.
HUp4bwD9aS4RC9q9u1HlH6Q|Paramount Taman Rasa|18|pasar|Pusat jajanan malam semi terbuka, halal dan nonhalal.|Pagedangan
n1j2mkj9aS4RKILYjCQMis8|Teras by Plataran|9|nusantara|Nasi liwet, nasi goreng kambing, dan es podeng.|Summarecon Mall Serpong 2
mS8jLiL9aS4RCi84MB_5nws|Saemaeul Korean BBQ|10|jepang|BBQ Korea dengan aneka banchan.|CBD Gading Serpong|1
5yscbNX7aS4Rd2Me26d0p8o|Bakmi Bebe|4|mie|Bakmi dan nasi dengan char siu atau babi hong.|Maggiore Grande|1
j73xQcn7aS4RopTsHS9WoxM|Batam Seafood Peranakan|4|seafood|Spesialis kari ikan dan gonggong.|Maggiore Junction
KWeSIQD7aS4RWsgiOOw_Z3c|Bonbonbites|3|roti|Bomboloni mochi dan minuman matcha.|South Sorrento
McIPGgD9aS4RNGZjGJnWU3c|Tentang Kopi 1G|2|kopi|Banyak colokan, enak untuk kerja.|Jl. Kelapa Gading Selatan
9x6r5An8aS4R2k9_M6iXJD8|Pasar Modern Sinpasa|9|pasar|Pasar bersih dengan deretan warung makan.|Sentra Gading Serpong
eScNHgD7aS4RHf-LHG1R-88|Lawoek|4|nusantara|Paket nasi rumahan, pilih lauk dan sayur sendiri.|Maggiore Square
HbSPppn9aS4R5t6ADK5vAkg|Bakmie Afoeng|0|mie|Bakmi ayam kampung dan siomay.|Frankfurt Blok 2C No. 10
N0LSWnf7aS4RBUjZNu-fIqU|Hanu Korean BBQ|11|jepang|BBQ dan sup ala rumah makan lokal Korea.|Golden 8|1
D4Q24ML7aS4RwhlH2Rh9BRw|Tunarasa Nusantara|11|seafood|Olahan tuna, termasuk perut tuna.|Ruko Diamond
DbD3Hdv7aS4RSAYP_3nKWXY|C Bakes|11|roti|Pastry dan kopi, cocok untuk sarapan santai.|Ruko Crystal
M0XpW4D9aS4Rx2u2kV0Z3Y8|Pilona Coffee|2|kopi|Kopi gula aren; ruang merokok terpisah.|Jl. Kelapa Gading Barat
pUjHmYj9aS4R7z2GaoxwaWE|Bakmi Gading Permai (BGP)|8|mie|Bakmi Makassar tebal, tipis, atau keriting.|Aniva Junction|1
UU_9Oyn9aS4R-u0SI-JQPD0|BaGoYam Lidia|12|pasar|Bakso goreng ayam renyah dengan saus pedas.
0TyyBo77aS4RooTaLsjrcng|Hattori|13|jepang|Shabu dan grill sepuasnya.|North Goldfinch
c16YmmP9aS4RgEop3-8XurM|La Grace Scents & Patisserie|14|roti|Salt bread, egg tart, dan macaron.|Hampton Promenade
e5249nz7aS4R6Bpi_jpVV6s|Waroenk Asap Seafood|2|seafood|Seafood asap dan bakar dengan sambal pedas.|Ruko 1A, Blok AF1
oQQeZgD9aS4RhNI2wFd1e_M|Brownie Lab|7|roti|Brownies dan kue kering.|Verona Junction
qyMolpr9aS4R0j5vBFnWMf4|She Bakes Patisserie & Kitchen|8|roti|Kue, kopi, dan makanan berat.|Aniva Junction
k-4tg9j7aS4RN_qOgumSfiM|Lor Payoh|4|kopi|Kopitiam.
Cdv-0FP7aS4RWy7fjvMy-gw|Nam Cheong|4|chinese||Maggiore Grande|1
NY_A06b7aS4R-vjxkAS6P-8|Roti Kebanggaan|11|roti
26fjTjf9aS4Ru9EvlusiNGU|ROKI Brasserie|9|barat|Restoran kasual di mal.
l5HlpOv7aS4RKJVLfhxQRMM|Pringsewu|4|nusantara||Maggiore Grande
L08VQab9aS4RHzXB_SK7kDE|Meera Dessert Cafe|1|es|Kafe dessert.
4-2zo8H7aS4RFuxKfZhtLjs|Noi|4|thai|||1
GZuqHYL7aS4RL-ake2afFt4|Tangban Korean Resto|3|jepang
39Pkv3f7aS4RIAl9cLel3_U|UMAMIE|3|mie||Sorrento Grande West
_bEWZwD7aS4RRk5Ttq3gucw|Bintang Laguna|3|seafood
FYUnVgD7aS4R4zKWu_V5MmE|Gorengan Nusantara|4|pasar|Gorengan.|Maggiore Grande
i-nqM-L9aS4RDIKSS3c4OSg|Joyful Times|11|vege
B5TAXwD7aS4Rp5qckqXFuzI|Uncle Lui|3|kopi|Kopitiam.|Sorrento Place
NW0d4sX7aS4Rc2SGrYzhIow|AmsterDamn!|3|chinese|Wok Belanda-Asia.
C7Rhumv9aS4RsBLIW3CeBDE|Parisienne Bake Club|3|roti||Sorrento Grande West
GXTqJQD9aS4R3rKDu_aEABI|Ishigamaya Hamburg & Steak|9|barat|Steak.
8-PZRQD7aS4R5cXtquJBhH8|LiWang|4|nusantara
g9HYMlP9aS4RwXSXb1UMrLs|Velvet Gelato|0|es|Es krim dan gelato.
b3uqaAD9aS4R15f_-le0Wsk|TomTom Kitchen|9|thai
_9uKQAD7aS4RLNr6TD-BU54|OBBA Jjajang|3|jepang
E7ZUOK77aS4R-v3MCLiVC1U|The Misoa Story|3|mie|Misoa.
LXBXXAD7aS4RNeYTpgUQ-uo|Pulau Sentosa Seafood Market|4|seafood
Y597AnL7aS4RIxStmVrMp5c|Yuloti|11|pasar|Donat kentang.
V6RnPAD7aS4RzhkMBlzeHsk|Veggie Veggie|6|vege
HwF8vcfxaS4RHEYD2tedFbE|Selrasa Cafe & Restaurant|8|kopi|Kafe.
3xByxn39aS4RyCpc5XtXC_s|Porkasia|8|chinese|Nasi campur dan olahan babi.||1
VRnevdf9aS4RoppWvJWrrx8|TRC Patisserie and Cafe|8|roti
M2nd9nf9aS4RDmwRVdw2iVU|Kitchenette|9|barat|Restoran kasual di mal.
h1vp3HX7aS4RbBFvnlgVw4Q|Narie's Eatery & Coffee|4|nusantara|Otak-otak dan hidangan Nusantara.|Maggiore Square
GY5CJH_9aS4Rq0QphAMrVe0|Gellatera by Latteria|14|es|Es krim dan gelato.
U_Jtlib9aS4Rq0aaCSg5zGk|Noble Thai|14|thai
zet_Dhz9aS4RfsAcd0ytC3o|Pepperjo|8|jepang|Masakan Jepang.
aR0kewD7aS4RBzrADtHDc7U|Lomie G8|11|mie|||1
EfWpNvj7aS4RV6e5q2YGLFc|Aroma Dermaga Seafood|2|seafood||Ruko 1A, Blok AF1
ESiynPX7aS4R8TO1Hj6RU_Y|Martabak Djuara|13|pasar|Martabak.
W3AUmU79aS4RPkzkrKO3Hv4|Vegetus Vegetarian|0|vege
z0TSvB37aS4RpfrR6G2s5Hk|Heng Ong Huat (HOH) Kopitiam|8|kopi|Kopitiam.||1
81xQtvP7aS4RiX1XoadSE3M|Hoghock|11|chinese|Nasi campur dan olahan babi.||1
RZwoWxL7aS4RHnasXWgP9oU|Milled Artisan Bakery|4|roti
I5yZUuT9aS4Rq4aTU4U-KqQ|COPAS Resto & Cafe|1|barat|Restoran dan kafe fusion.
D0oAvl_7aS4RWpE-4ZqtjYs|Rumah Tapi|13|nusantara|Rumah makan keluarga.
p5fi6PP7aS4RxgYREr2JcSs|Legato Gelato|13|es|Es krim dan gelato.
l_Q-Cir7aS4RoQSpwfMGgI8|Hay Thien|2|thai|Masakan Vietnam.||1
sbcoZwD7aS4RBD8sKZTi3J4|Kampung Babi (Dwaejichon)|11|jepang|||1
LzZ2cvf9aS4RNVjf9KgNoOk|Bakmi Lofu|11|mie|||1
_Q6uQQD7aS4RWabul4IocBE|Bintang Laut Seafood Manado Peranakan|4|seafood|Seafood Manado Peranakan.
B32C7FL7aS4R1mnRdRq6tpY|Martabak HAR|11|pasar|Martabak.
cRHm8XP8aS4RaHNGZKysc-o|Longlife Vegetarian|12|vege
N0JT6Mr9aS4R1W-OBvd_Be0|Kanika Coffee & Eatery|8|kopi
p5XVLwD9aS4RkUjFiW7BzIE|Fat Duck|9|chinese
r9C-WQD7aS4RGiZ3mDTOrvg|Auburn Patisserie|4|roti
iTInomP7aS4Rv6n_P6sajjk|Bomber Burger|4|barat
Rw0AVMz9aS4R9-yx0tTw6RA|Ahara Rasa|4|nusantara|Restoran keluarga.|Maggiore Junction
15Y3KJT7aS4RFNlhZ-ATaec|Pesca Gelato Station|6|es|Es krim dan gelato.
i7nCAV77aS4RGmHHhQTv-AE|Hog Chi Minh|2|thai|Masakan Vietnam.||1
n8ISKHL7aS4RXHHbOLgZTak|Monokuro|11|jepang|Masakan Jepang.
fW8-zDD5aS4RtA1yXIOgdhM|OTW Bakmie|11|mie|||1
IzSvPHz7aS4RuepsmOPhjKA|Pari 28 Seafood|3|seafood
ayBqs137aS4RdBn-nX9T9cw|Martabak Mickey|2|pasar|Martabak.
jxe8D_b7aS4RGOaezmPAgYM|Sukacita Vegetarian|9|vege
i30nivX7aS4RWwYY2tOVZL4|Awal Bermula Cafe & Eatery|11|kopi|Kafe dan restoran keluarga.
I6MHTDP9aS4RMXIptN3GI8k|Foek Lam|9|chinese|||1
jxn79xX7aS4RX29mQi02jYQ|Lou Patisserie & Gelato|13|roti|Kue dan gelato.|South Goldfinch
IcIEPgD9aS4Rsb8edLQoyjs|All Ace Burger & Chicken|5|barat||Gading Serpong
4epxrvL7aS4RyUa3L5PIN_s|Dapur Srasa|3|nusantara||Sorrento Grande West
7_MQQwD7aS4RxPfHl8HO44g|Luuca|4|es|Es krim dan gelato.
v23oAmj7aS4RvjbvGf33LbY|Tiny Chon|4|thai|||1
EXo7Jcb9aS4RAW9S7mWkz7Y|Yakitate Kalbi|9|jepang|Masakan Jepang.
bR3o6nj7aS4RXarnmZouxo0|Bakmi Wie Sin|11|mie|||1
m21TZgD7aS4RiwY2svvCc7A|Bintang Laut Seafood|13|seafood
T9u8EQD9aS4R7JTuPUEazf4|Martabak Bangka Akhiong77|5|pasar|Martabak.|Gading Serpong
lyOzZ1P9aS4RWtWHNA8U2FE|Dr Susianto Wellness Vegan Center|0|vege
O8ulAJT7aS4Rzloxlh0LeqA|Amyréa Art & Kitchen|11|kopi|Kafe.
c5WdG_T9aS4RQ-BqkehXk2A|Rose Garden Signature|14|chinese|||1
ZZ71kyL9aS4RHzDYwit-EbE|Corebake|3|roti||Sorrento Grande West
v14PXQD7aS4Rk3oZKiFKOHE|BMB Burger|5|barat||Gading Serpong
Owq9b1_7aS4RzFvMzm55saE|Enam Ayam|3|nusantara|Olahan ayam.
0Vnzcpz7aS4RBnc8KkC7tMM|Vittori Gelato|5|es|Es krim dan gelato.|Gading Serpong
a6Q6XqH7aS4R7dUrezj4AZU|Larb Thai Cuisine|13|thai|||1
wb8tIAD9aS4RBnmVHkasbz4|Aburi-EN|9|jepang|Masakan Jepang.
g9kfT1v7aS4RRnO3GHzmAcY|Bakmi & Bubur Ta Wang|13|mie|Bakmi dan bubur ayam kampung.
S5tptgH7aS4RxPGhxMFnn1c|Seafood Market Pisa Grande|6|seafood
ywQqHAD9aS4RkzHOAGNEGZk|Bubur Ayam Tatang|12|pasar
oRecTQD9aS4RecYLiJOSsR0|Mamanara Kitchen|0|vege
nQYqDeH9aS4RZQY1hFLXgfg|Codebrew Coffee|6|kopi
jYkTWwD9aS4R12GOUsAzDs8|Mutiara Restaurant|14|chinese|||1
AQAAAPv7aS4RXfCSlRNtonU|Brasserie Bakery|2|roti
uVe7XAD7aS4RHbXX_t7JEjc|Nerd Buns Burger|4|barat
ZS_Q9k39aS4RkwnZy4rGDw0|Waroeng Nyunda|8|nusantara|Masakan Sunda dan Jawa.|Aniva Grande
RwWmMBP8aS4RwXBWyzTY8iU|Joy's Gelato & Restaurant|0|es|Es krim dan gelato.
waCh99n7aS4RnUy5z7w_NZs|HiGeorge!|13|thai|||1
g9lV35r7aS4RwxEF7krV3CU|Kintaro Japanese Dining|6|jepang|Sushi dan masakan Jepang.|Pisa Grande
J_iBWCv9aS4RhMfUPWdAqPg|Bakmie Bangka Liong Lie|8|mie||Aniva Junction|1
8wAc9U37aS4RAwQkaLonjjI|Twelve Seas Seafood Restaurant|15|seafood
GaUAsSn9aS4RTXOfh672r2I|Bubur Ayam Sultan|7|pasar
AdIjNgD7aS4RNTtpf4gJg_Q|WH Vegetarian|2|vege
21IFFej7aS4RJsnidUuZJBU|Tris Coffee|6|kopi
x0Fjuo4Bai4REpibZF-PMfQ|Acong Chinese Food|8|chinese|||1
g069ZEj7aS4R5FwxNwVC3qg|AJ Bakery & Cake|2|roti
y2mxs2z7aS4R8tz_jzGMsVo|Five Monkeys Burger|5|barat||Gading Serpong
RyWIlvz9aS4RtHwjOgc4M7w|Pondok Medan|8|nusantara|Masakan Medan.|Aniva Junction|1
p_x3-Df7aS4RSykXeUh2sXM|Orbit Gelato|9|es|Es krim dan gelato.
yVNuLQD9aS4Rhdg3dKV8tdg|BKK Boat Noodle|5|thai||Gading Serpong
1clcj3_9aS4RSUQUiGB6BJE|Sushi Maru|10|jepang|Sushi dan masakan Jepang.
uwu2YID8aS4Rf7MfMxHzG-Q|Bakmi Bangka 268|16|mie|||1
iTBFOBD7aS4RP4MpvDLEfH4|Bubur Ayam Tangki 18 Wawah|6|pasar
-0PccRL7aS4RH5PrUrV4kRE|LiuJia Kitchen, Veggie Sushi & Haiso Coffee|10|vege
Ax-CiqH7aS4RXvu57J9dOxg|Diversity Coffee|6|kopi
bS2NJwv8aS4RJXxrZuZ_26U|Warung Ce|10|chinese|Nasi campur dan olahan babi.|Ruko Paramount Center 2, B 31|1
UZIKu_P5aS4Ri5vYVk2uC4E|Breadmood|4|roti
uVlGToX9aS4R2TYE0XCimQA|Burger and Co.|5|barat||Gading Serpong
127HG_39aS4RDQnnElLCquM|Makan Lo-Deh|8|nusantara
3Z8xAQD7aS4Rz0RMVZf8l_s|Minus 18 Creamery|4|es|Es krim dan gelato.
YzqbaWf7aS4RucexmNobWbA|Okinawa Sushi|2|jepang|Sushi dan masakan Jepang.|Ruko 1B, Blok BA4
hYi15vn7aS4Ri5Tq3jKnhYU|Bakmi Ponti Achoi|2|mie||Ruko 1B, Blok BF1|1
nU9iBAD9aS4RG9aDxo_-JPY|BuburCapJago|16|pasar
lfNNxz_9aS4RE47NrlX23Dg|Cavegie|5|vege||Gading Serpong
lVguIqz7aS4RxK773eqAHWg|Be Coffee Pisa Grande|6|kopi
Leo9j8_9aS4RP1ztMYlVktY|Miss Gu Hotpot|2|chinese|Hotpot.
Id6LWKP7aS4R_Zv0MFXAivI|Salte Bakes|3|roti
8bPQQAD9aS4RQZuZ8_9Egcg|Burger’s Cousin|5|barat||Gading Serpong
E5Dj8JD9aS4Rr7LqOA58_eY|Dapoer Sariwangi|16|nusantara|Masakan Sunda dan Jawa.
ccpTfNblaS4RArsGc8heshc|The Hijo|6|es
qXIJZ0f7aS4R6nF8Klfcigo|Ichisan Ramen|3|jepang|Ramen.
GzBJQA38aS4RjrWYW5p6yHI|Bakmi Bangka Asoka 57|0|mie|||1
d_h9WQH9aS4R1bPFaR-8hWM|Bubur Ayam Fajar|5|pasar||Gading Serpong
Y-YCUyv7aS4RRnSviXgu0Ro|Titik Koma|6|kopi||Pisa Grande
35kuQPP7aS4REZDXt0u-Bh4|Kungfu Hotpot|4|chinese|Hotpot.||1
sYdULg_9aS4RDILaI0OUMRY|PAUL Le Café|9|roti
0Xj70VP9aS4Rkv04VxKg5q0|Bootleg Burgers|14|barat
axozesr9aS4RKhAlO5H0LR8|Bogana May-May|8|nusantara
lc-lqkv9aS4RjzRFB0tq-is|Maotea|14|es
mbFj_Y79aS4RQQ1mM7Kze68|Kawa Sushi|16|jepang|Sushi dan masakan Jepang.
mxS3aQv8aS4RzgccQFBwHYY|Bakmi Medan Kebon Jahe|10|mie|||1
n9Q1s9L9aS4RRdR_cjxPkko|Bubur Ayam Raja|5|pasar||Gading Serpong
DSHFmwL7aS4R1tRybHycpVM|Vigo Coffee|6|kopi
cV38Pav9aS4RfNotvhjFWro|Chong Qing Hot Pot|15|chinese|Hotpot.
QWNeNKH7aS4RMNwgWeaHL2g|Kuno Bakery|3|roti||Sorrento Place
r4Ipbur9aS4R1BUEr-pnsO0|Al Gusto Italian Dining & Bar|5|barat|Masakan Italia.|Gading Serpong
8xm3WyT9aS4RRiKYnv6xUBY|Remboelan|9|nusantara
69XSr_P7aS4R6ZqkfBlC094|Xing Fu Tang|9|es
00WSldf7aS4RTJjFsnXetfU|Jinsei No Men|0|jepang|Ramen.
0W79HcP7aS4RkhgEW5k2PzY|Bakmi Ko Hon Toboali|5|mie||Gading Serpong|1
XzIcla_9aS4RrxTfnNW4iSc|Bubur Singkawang Afung|12|pasar|||1
fV6QROT7aS4Ri_2xyUjaGZw|Aming Coffee|6|kopi||Pisa Grande
h88QXGH9aS4RJNhtcRI7X7Q|TOMO Hotpot|1|chinese|Hotpot.|Ruko Maxwell, Blok C
Y4WtV_P7aS4R21DzGTVS0Sk|Rosary Bakery|11|roti
rVhZ6YH1aS4RHBa6FGaGGaE|B'Steak Grill & Pancake|11|barat|Steak.
5bihhFz7aS4RhwmAEudT22E|Royal Tempong|14|nusantara
PeXmxhL9aS4RC49YyWVNBsE|Molly Tea|9|es
BfoQpUD7aS4RFUAYrWgZBc4|Torimaneki|17|jepang|Masakan Jepang.|Ruko Mendrisio, iL Lago
X4hecSf7aS4RJcc1zeIaVvM|Bakmi Macan|11|mie|||1
SwcXcOD9aS4RY6hp2qGHLgE|ANKGS - Atasnama Kopi|0|kopi
X8XEQsz9aS4R5Kny3yw7ozc|Yipin Teochew Beef Hotpot|15|chinese|Hotpot.
2dcxLAD7aS4Rs7CCv8vVEgk|Baking Empire|11|roti
kzAtJwD7aS4RB9WHbe4CXGw|Steak Industry|4|barat|Steak.
hwQgFQD9aS4RYEey4fh_O94|Kuliner Sahabat|14|nusantara
BRO8GgD7aS4RqY9mXFgPvgo|TeaNi|4|es
KQlLVTX9aS4RxRqLmp5cLMk|Gokuro|6|jepang|Ramen.
Z0V-3Lj9aS4RJrYYv54Vn6I|Bakmi Kok Kim|0|mie|||1
bYOKWg77aS4RiiODXaGGc2M|Wargam Klasiko|6|kopi|Kafe.
NRiV8r39aS4Rl3dZAY9mTOA|Lao Lao Huo Guo|10|chinese|Hotpot.||1
-9ElAlP7aS4Ri2uh3ZzdOCQ|Honeybun Bakery & Cake|2|roti
BaQ_mMn9aS4RSwz-Az3Nxk8|Steak Dept|0|barat|Steak.
c4YaRgD9aS4RU405up6N5Y4|Sambal Bakar Indonesia|5|nusantara||Gading Serpong
gztmImT9aS4RsKN_8I4PWAw|Tea + Made|3|es
Q4LZaQv8aS4RDbmq4CpQET8|Sushi Naru|10|jepang|Sushi dan masakan Jepang.
cfXJKJX9aS4RjjHKAq7NOyg|Mie Ayam Koga|8|mie|Mi ayam dan bakso.
40gOhor9aS4RDWtL2wQWHmg|Nongkitiam|14|kopi|Kopitiam.|Hampton Avenue
RQM-cff7aS4RDIpt8w-nKfI|Nasi Akwang|2|chinese|Nasi campur dan olahan babi.||1
nWe9-FP7aS4Rn_9PbjKo3SE|Roti Vien|17|roti|Roti dan kopi.|Mendrisio Square
wYVtTgD9aS4RnZpJ52iysrY|Steak 21|8|barat|Steak.
gUpRJwD9aS4RRlQLEtQLAOs|AyamSobbb Speciality|16|nusantara|Olahan ayam.
ndh8cKn7aS4Rc4crUE9uFlg|Jincha|4|es
2XdiTQD9aS4RXjHy8zKkdBA|Kinkitsuya|15|jepang|Masakan Jepang.
C8cJYXD9aS4RvbLPCaHW-hM|Ayam & Bakso Tjap Bintang|16|mie|Mi ayam dan bakso.
RySTEDrlaS4RXaZxJWoRvYo|SanSan Kopitiam|14|kopi|Kopitiam.|Hampton Boulevard
eVmGe0P9aS4RxHjv4LJ4xPM|Nasi Campur Afuk|5|chinese|Nasi campur dan olahan babi.|Gading Serpong|1
TQP3NwD9aS4RLZ36GsP-1uc|Maison Dorée Cafe & Salt Bread|0|roti
b-DpXK79aS4RdRvhmLEAn_8|Glosis Steakhouse|5|barat|Steak.|Gading Serpong
T0H5PgD9aS4RsJgWstBMnpA|Ayam Kelopoe|5|nusantara|Olahan ayam.|Gading Serpong
Q8Opi_z7aS4RzDMaFkZZhiA|At Eighty Tea Bar|3|es
l8SgZAD9aS4R8WU44pnf4i8|Chadol Gujeolpan|9|jepang
Dwn7qh37aS4R7PESl47N8p8|Bakso Tetelan & Mie Ayam Hakiki|5|mie|Mi ayam dan bakso.|Gading Serpong
TVm3lQL9aS4RrSIlcyI6ry4|Hava Restaurant & Cafe|14|kopi||Hampton Square
Z-Me-fn7aS4RUGzHu8jkxls|Kwetiau AKIAT|2|chinese|Kwetiau.
MaMnakb7aS4R4w1mbsg1D48|Tata Cakery|15|roti
cbx9m4L7aS4RCsTJi5sfMmA|Grill & Twist|13|barat|Steak.
Nwel5Hv7aS4R6lKtGxu5Ju0|Pempek Sari Belido|3|nusantara|Pempek Palembang.
mavy-o_7aS4R7xT4TCA_QAU|HoOD (House of Original Drink)|2|es
5f6vHeX7aS4RjQhWGeiSWoA|Rindu Seoul|4|jepang|||1
ddnEIwv8aS4RtJnsIGjr2oE|Bakso & Mie Ayam Mey Mey|0|mie|Mi ayam dan bakso.
-1vQtVr9aS4Rek6aDIOyfEw|Kedai Surken 567|14|kopi|Kopitiam.||1
6zAamff7aS4R4RkcejeN2As|Nasi Campur ATEK|2|chinese|Nasi campur dan olahan babi.||1
7Y4nkYP7aS4RuvNrvut1KmY|Lady Eve Patisserie|13|roti
w8ZqzQr8aS4Rc61wUplxTaw|Bianco Sapori D'Italia|5|barat|Masakan Italia.|Gading Serpong
Jcypzn37aS4RYWYEdnNGjR8|Waroenk Nasi punya Si Mbok|2|nusantara|Masakan Sunda dan Jawa.
L3abTjv9aS4RWf4ufFbM4Ck|Wu tea|14|es
h8fjqTX7aS4RdPIAzUk-1Fk|Moggumung|3|jepang|||1
i9UR5SH9aS4RilCGAjkJeGg|Mie Ayam Bakso Mang Ujang|5|mie|Mi ayam dan bakso.|Gading Serpong
c33NzFH9aS4RSFEGXGxZiQc|Bliv Cafe & Juice Bar|1|kopi|Kafe.
a6lS2Nf7aS4RMQxXip8DEDc|Kwetiau 28 Aho|11|chinese|Kwetiau.
ZyWkWQz9aS4R8VFWgeFlsDw|The Bake House|17|roti
IeGQMkf7aS4RVcwVjTRZrhs|Trattoria di Sorrento|3|barat|Masakan Italia.
8SZ6crX9aS4RkDjXDMj9oFk|Warung Taburai|1|nusantara||Ruko Maxwell, Blok C
MS4HJjT9aS4RegKQ84fWtVI|JejuDon Korean BBQ House|9|jepang|||1
MwRG_8r9aS4RWYB5muTfqLo|Bakso Mang Oleng|14|mie|Mi ayam dan bakso.
qxwzagD9aS4RLn2-tzLbFX0|Kedai Bu Mamee|0|kopi|Kopitiam.
Px_c3vX7aS4R_f0eaB4dG0Y|Kwetiau Akang|2|chinese|Kwetiau.|Ruko 1A, Blok AA3|1
dw6ibmj9aS4R48KUGqpbyjk|Diadon Cakes|12|roti
oUSWTYz9aS4RucSA3dfqS-Y|Union|9|barat|Brasserie: hidangan Barat dan kue.||1
f6jPwbH9aS4R7EQyioUudfs|Warung Sambel Damas|15|nusantara
68QOqYXlaS4REamqkBi272s|Hwaro MyeongGa K-BBQ|4|jepang|||1
5T96fsv9aS4RoFckCU4RAI0|Bakmi Ayam Acang|2|mie
4_w4Qb37aS4R6F_nHdjIujE|Dk Coffee|11|kopi
I4GPF8T9aS4RXAPhyNuMX1Y|One Dim Sum|14|chinese|Dimsum.|Hampton Promenade
Bcfpggz8aS4R203hEFT6EuE|Pelangi Cake|0|roti
1T6lUob9aS4RGuRFT02w75c|The People's Cafe|9|barat|Restoran kasual di mal.
8Y9uOzv9aS4RW6dt1t87PAM|Waroeng Sunda Express|17|nusantara|Masakan Sunda dan Jawa.|Mendrisio 1
4e3qFoL7aS4RBLniGgtHDmA|Sogogi Shabu & Grill|13|jepang|Shabu dan grill.
vej-MrP9aS4Ri9g6BDKlU0g|Bakso Eyang Wonogiri|15|mie|Mi ayam dan bakso.
czbScpX7aS4RUkJZ4Zou01Y|Cucu Capi|7|kopi|Kafe.
_T-_atH9aS4RZDMi8-fpYoE|Dimsum Tuan Jie & Cerita Dapur|15|chinese|Dimsum.
GQEznT37aS4RNmP37q63pos|Artirasa|13|roti
BWScKwD7aS4RFInCDEkI9Ao|Nasi Uduk 68 Kebon Kacang|3|nusantara|Nasi uduk.
NUHCQwj8aS4RyR9DyzZ16oA|Mie Ayam Banyumas Mas Udin|2|mie|Mi ayam dan bakso.
52HXyjP9aS4RfbaZT8kvsYk|Kopi Niubi|5|kopi||Gading Serpong
MSWiHwD7aS4RVBCHySe9AOc|Temu Dimsum|2|chinese|Dimsum.
yc9LpdOKaS4RGPBcApwVdm0|Clairmont|2|roti
W0Kxkbj7aS4R4A3vSxJAEg8|Uduk Gokar|7|nusantara|Nasi uduk.
DcLVuYP9aS4RSowdVlpqpQk|Bakmi Ayam Asui (Aming)|0|mie
RwXs7Z77aS4RSBLd3LFCWto|White Cafe / Kedai Kokoho|11|kopi|Kopitiam.
MWnkxjb7aS4RX12hkkcjTUo|Wing Heng Hongkong Dimsum|2|chinese|Dimsum.||1
IzScDBv7aS4RpUR6SjrrfeY|Uduk Selera 88|3|nusantara|Nasi uduk.
Lyx4EgD9aS4RZKFpYyQi62Q|BAKBI|8|mie|Mi dan bakso babi.|Aniva Junction|1
UYbG0Pv7aS4RJWOxv5rXhB0|Brownline|3|kopi||Sorrento Grande West
IZQMUAD7aS4RvtS-s3n977w|Foo Heng HK|4|chinese|||1
i7b7OQD9aS4Rp-Rq6YKLlD8|Uduk Tematik|12|nusantara|Nasi uduk.
nUO0S0X7aS4RnAP3nofN4oY|Bakmi Nikmat Rasa|2|mie|||1
K_WUFZ37aS4RoWje7Fn4R1s|SAE Eat & Pottery|2|kopi
H3L-4_X7aS4RUMMPTV_vtsg|WINGLOK Hongkong Dimsum|2|chinese|Dimsum.
oyriIYz7aS4R8ZMAWXLn_Cw|Nasi Uduk Mpo Lin|17|nusantara|Nasi uduk.
HfOlnbP7aS4RolEQbv4wWbQ|Fong Sheng Hongkong Bakmie|9|mie|||1
aUixoWL9aS4RG151ZoZs5xM|Coklat Impian|0|kopi|Minuman cokelat.
q3JvMSX9aS4R3NHakUqE6rU|Grand The Leaf|14|chinese||Hampton Square|1
KRfaHAD7aS4RVUvvZPj86WY|Sari Uduk|4|nusantara|Nasi uduk.
bcwXfHP8aS4RNkWWe7ifVBs|Kwang Koan Kopi Johny|10|kopi|Kopitiam.||1
j1tCWX79aS4R7qI--q2OW9g|Royal Eight Chinese Dining & Dim Sum|5|chinese|Dimsum.|Gading Serpong|1
RTXUgPj7aS4RJCv5iB5vQeg|Lima Saudara Asri|2|nusantara
ja9dX9kHQi4R-yWN0vSlTLI|Unsocial Ape Coffee|17|kopi
qV7BQWj9aS4Rm6s_iu6JOzU|One Oriental Restaurant|15|chinese
17IFZVb9aS4Rh-6-AAOco4w|Nasi Uduk Malam Mama Elsa|5|nusantara|Nasi uduk.|Gading Serpong
OVYKUyT9aS4R4_FaWJ5K1wU|TS Cafe|10|kopi|Kafe.
gYaJOM_9aS4Rp9CA6P07XwA|JChicken Arcadia|0|nusantara|Ayam goreng dan geprek.
Y7ifwdX9aS4R49tiGVz0S54|Can Ngopi|1|kopi
x_u-Jvb7aS4Rm82JC4ioUbw|Hangry|2|nusantara|Ayam goreng dan geprek.
5c-CfHP8aS4RUkY_pvhJ94k|No 27 Coffee & Bistro|12|kopi
c1_9FQD9aS4RZPoOIa8Ik3A|Wale Kawanua|2|nusantara|Masakan Manado.
o4_J4nb8aS4RIUIM-fbbtHo|Scandinavian Coffee shop|10|kopi
NXXehQz8aS4RyZi_T6dwG6w|Restoran Tomohon|5|nusantara|Masakan Manado.|Jl. Boulevard Raya Blok B No. 36, dekat Ruko Glaze|1
t8ngs_P7aS4R13i7ZMiJGQM|Turning Point Coffee|11|kopi
Mz63cUf5aS4RR6e8OJXc9qo|RM Cita Waya|5|nusantara||Gading Serpong
gwxSPxn_aS4RHiU65HiYzMU|Bare Minimum Cafe|14|kopi|Kafe.||1
71ONL_77aS4RgZ0tOJ3n3Uc|Bumbu Blanga|5|nusantara|Masakan Manado.|Gading Serpong|1
LRFO6wD7aS4Rem8TPrv16xk|For a Friend|7|kopi
-WyqunD8aS4R2xhYcqNtgjw|Waroeng WOKA|10|nusantara|Masakan Manado.
1WOKAgb9aS4RSJgO9PbYhRA|Coffee Tiam|17|kopi|Kopitiam.
mXXv0_T7aS4RezcTW9LAl3s|Bumbu Den|11|nusantara
nYCUZ_j9aS4RGxHpq4ryVZk|Muyen Coffee|1|kopi
te0zQ7b9aS4Ryk3B4YMWXpw|Ta' Pe Rasa|2|nusantara|Masakan Manado.
d80WFeP9aS4RSK1VyAGD6e8|The Living Room Coffee|14|kopi
R0E8cwD7aS4RYN4032hU2Cc|Blanga Kawanua|14|nusantara|Masakan Manado.
nyVzGVH9aS4Ru63ahp2s-MU|Sema Coffee|5|kopi||Gading Serpong
rY_aRID7aS4RVwnxyTzT7bE|Levon Manadonese Cuisine|13|nusantara|Masakan Manado.
9yLzsXP9aS4RPYtKwla28_o|Eternal Coffee|1|kopi
E4ZqaAX9aS4RTbwpRmpEEoA|Ayam Goreng GEGERAN|6|nusantara|Olahan ayam.|Pisa Grande
-UWPZ4n9aS4RTYdnwZS5uxg|Why So Serious Coffee Co. & Roastery|0|kopi
0Q0MbAD7aS4RexhWnbtHYgY|Ayam Goreng 288|3|nusantara|Olahan ayam.
NfGmf0f9aS4RoRB8OgTOYws|Ombé Kofie|9|kopi|||1
lR7m64z7aS4R7JZGSANokck|Geprek Bensu|11|nusantara|Ayam goreng dan geprek.
lb6ONgD9aS4R1SoVSnnnG7I|NOTCH|9|kopi|Kafe.
abdIv_39aS4RzUPuBC04H3c|Ayam Goreng Tojoyo|12|nusantara|Olahan ayam.
OwgzRAD9aS4R8uxtaaC_ZOo|Tumbler Coffee Roastery|5|kopi||Gading Serpong
HxKlPqX9aS4RpfpuHDHKC4Q|Ayam Geprek Gemoy Bang Gondrong|2|nusantara|Ayam goreng dan geprek.
i-Z0ier7aS4RPjw1-dlkPgM|Blueast Coffee|3|kopi
afoYmP79aS4Ryhnrc2zIHco|Ayam Goreng Mba Ni|0|nusantara|Olahan ayam.
K8MQCFD9aS4RdVaFZpMD8NU|RO3ST Coffee|1|kopi
xe69UQv8aS4R2B_0ZvrB2wc|Ayam Keprabon Express|0|nusantara|Olahan ayam.
3wBUwyn9aS4Rc9v6ErHANio|H&Y Coffee Roastery|12|kopi
E-OhEiL9aS4RGlJpbrHCgFc|Ayam Pandawa|8|nusantara|Olahan ayam.
Q80SlA39aS4RZpBeEpBmr1U|Triple C cafe & roastery|12|kopi
q7WevyT7aS4RD8JerWdCkc4|Geprek TsadeesT|2|nusantara|Ayam goreng dan geprek.
8xmYa-n7aS4RiHvAITpuLqg|Single Origin Cafe, Roastery & Chocolatier|13|kopi||South Goldfinch
yykoKzL9aS4Rw8JTBQ_jvRQ|Ayam Goreng Pemuda|8|nusantara|Olahan ayam.
B6FaSa39aS4R7jsmsViDYrA|Adonara Coffee & Roastery|16|kopi
acZg9d_9aS4Raq7aqp0mGD4|Soto Tangkar & Sate Kuah Bang Cecep|8|nusantara|Soto dan sop.|Aniva Junction
uRs1x6r5aS4R7GXCrKa_NLk|Nusagiri Coffee Roastery|8|kopi
b_6gLgD9aS4RFhqXYz11oZ4|Soto Tangkar Daging Asap Babe Tito|7|nusantara|Soto dan sop.
q6ZZSgv9aS4R0DdQ4qlXMGw|Bere Beans Coffee Roastery|0|kopi
PcJvsjz7aS4RukhDrYITkd8|Soto Tangkar Bang Ndoet|4|nusantara|Soto dan sop.
_5lfdwD9aS4R_5Hj6LVABAQ|Studio Roast|16|kopi
O9Y86rz5aS4R9Zy3d1dOaII|Soto Betawi Bang Ebet|16|nusantara|Soto dan sop.
45Z1cwD9aS4RghxYJmsgSUU|Äpøstle Koffie & Roastery|8|kopi
zXk8k5j7aS4RzFpAUWu8V0c|Pondok Sate Kambing Muda Pak Saipul|3|nusantara|Sate kambing.
eeSDDGb7aS4Ru9vA037LMDs|Kambiri|11|nusantara|Sate kambing muda khas Tegal.
l9CPstL7aS4RkNY-oRRFII4|Soto Betawi H. Mamat|2|nusantara|Soto dan sop.
f84zNJX9aS4RIYH5s36NmOM|Sop & Soto Bapak Q|16|nusantara|Soto dan sop.
QSSIZdP9aS4RTRQBnozSpFg|Spesial Soto Boyolali SSb Hj Hesti Widodo|0|nusantara|Soto dan sop.
Bxkt9k_9aS4RzeQMPiAMWbk|Sudi Mampir Sop Kaki Kambing|8|nusantara|Soto dan sop.
HcKVZ7r9aS4R-nKyB776Axo|Nasi Kapau Kampuang|8|nusantara|Masakan Padang.
VQ4RMAD9aS4RDSTDj6zOnX8|Rm Sari Bundo|0|nusantara|Masakan Padang.
2bXSOQD7aS4RhGJKftKE6VU|Alam Kapau Bukittinggi|3|nusantara|Masakan Padang.|Sorrento Grande East
dQhFcx77aS4ROJtyUifA16I|Rindu Minang|2|nusantara|Masakan Padang.
F8NtDQT7aS4RHBGWaSZnVPA|Restoran Payakumbuah|3|nusantara|Masakan Padang.
-c4TZoD8aS4RXwTdLUng-YQ|Restoran Sederhana Jaya|7|nusantara|Masakan Padang.
5U-EDgD7aS4RAPYkUFXtqD8|Sarai Wangi|3|nusantara|Masakan Sunda dan Jawa.
p-Tu1_T7aS4RuaPMJPdK3RI|RM Cipta Minang|11|nusantara|Masakan Padang.
q6MuV_b7aS4ReB4mna3w3cA|Indah Jaya Minang|2|nusantara|Masakan Padang.
SXheeMr9aS4Rs8pbEpEDZA4|Rimbun Rasa Nusantara|2|nusantara
TVBi3rb7aS4R_ouyEQUUdzM|ZIBAA Kafe Indonesia|13|nusantara|Masakan Nusantara.|North Goldfinch
Yzv3Wnv7aS4RFDHb9NhxHSw|Chin Ma Ya Ramen & Café|13|jepang|Ramen.|North Goldfinch
ozRs3HL7aS4RpGoTQz6HsFs|Rossy Baking Centre|13|roti|Roti dan kue.|South Goldfinch
H1j-Ygj7aS4RwxY_JoOHazA|Kafe Kacapiring|13|kopi|Kafe.|South Goldfinch
k1rFyzP7aS4RA8K9xrBNEvI|22 Cafe & Resto|13|kopi|Kafe dan resto.|Ruko Goldfinch
Xxn14_L7aS4RM-Q2uWbx6KQ|Hojia Kitchen|13|nusantara|Restoran.|South Goldfinch
_0PukPf7aS4R5EE6Gg0Nznk|Srasi Coffee & Eatery|13|kopi|Kafe.|Springs, Goldfinch
zVibYQL9aS4RmgA6lN3tRqw|Yogiseo|13|jepang|Restoran.|Ruko Goldfinch
_zo3C_b7aS4RLrTPjDxrerg|Gerobak Sukabumi|13|nusantara|Restoran.|South Goldfinch
bz_cYqL_aS4RGGR45OjsSiM|Bakmi Vin's|13|mie|Bakmi.|South Goldfinch
yf58vrr7aS4RNg3HMjC4BzQ|Bakmi Siantar Kofei|13|mie|Bakmi Siantar.|South Goldfinch
M8FaR1_7aS4RMZqEiJXmJK0|Huasan Chinese Food Medan|13|chinese|Chinese food Medan.|South Goldfinch
rffsHAD7aS4RM7WJLSYxKC0|Kedai Soto Peranakan|13|nusantara|Soto dan masakan rumahan.|South Goldfinch
zzByDKH7aS4RwaN3L75HMcg|Mr Yao|4|chinese|Restoran.|Maggiore Grande
xXMWZwD7aS4R3m62A5bs8_Q|Bakmie Bangka Afong Alun|4|mie|Bakmi Bangka.|Maggiore Grande
9-aN8fH7aS4RTYVycu8k5Fw|Edelys|4|roti|Dessert dan patisserie.|Maggiore Grande
xyLKSa37aS4RPexknEE5tLo|Nagaru Ramen|4|jepang|Ramen.|Maggiore Grande
k9mGIGrlaS4RemUTgMawHTE|Broodjie|4|barat|Roti isi.|Maggiore Grande
ZXfTWx77aS4RcuEvOr3mptk|KONGMI|4|kopi|Minuman cheong, kopi, dan dessert.|Maggiore Grande
0-MCWC_7aS4RQF-7hJIoA_E|GOFFEÉ Doughnuts & Coffee|4|roti|Donat dan kopi.|Maggiore Grande
mUJPB_L7aS4RNBGfQEqfOoQ|Rasa Dulu Coffee & Eatery|4|kopi|Kafe.|Maggiore Square
dZuk3fD7aS4RwHWCr2gXH_w|Bakmi Bintang Gading|4|mie|Bakmi.|Maggiore Square
-_ZeMwD7aS4R_DYuNBo_5tI|HAKA Dimsum|4|chinese|Dimsum.|Maggiore Square
vYNcTJz9aS4RKH3ESUvYDNM|Choux Lala|4|roti|Kue sus.|Maggiore Square
M_NVZ837aS4RftU04A7tS0w|Suji Suan Cai Yu Express & Su Wah|4|chinese|Ikan suan cai dan Chinese food.|Maggiore Square
JRD5FX37aS4RQiIBvmFOA30|Bloomery Cake & Patisserie|4|roti|Kue dan patisserie.|Maggiore Square
uQpnx3H7aS4R4IOK2ds_L-c|Soto Oseng Abing|4|nusantara|Soto dan masakan rumahan.|Maggiore Junction
4T0Mypj9aS4Rk0yzZrQpups|Rakuni Bakery|17|roti|Roti dan kue.|Mendrisio 1
C3azA5j7aS4RptCjPGHQou4|Ayam Goreng Mba Ni Mendrisio|17|nusantara|Ayam goreng.|Mendrisio 3
j13lw3z7aS4RjCgKEc7PjMo|Lugano Café|17|kopi|Kafe.|Jl. BSD Raya Utama, dekat Maggiore Junction
0UaE1Tz7aS4RNxHcHxwBXBk|Atmospace|3|kopi|Kafe.|Sorrento Grande West
U1vC_Rz7aS4RV-QXu7BVCCE|Tous Les Jours|3|roti|Roti dan kue.|Sorrento Junction
MzzWrLz7aS4RfpTOuiw8ZUU|Roji Ramen|3|jepang|Ramen.|Sorrento Place
dzg_oib7aS4RxAlj15HVeP0|Bakmi Atot|3|mie|Bakmi.|Sorrento Grande East
i2x4Jqb7aS4Rwo8TO9hM5q8|December Coffee (Dec.)|3|kopi|Kafe.|Jl. Ir. Sukarno, dekat Sorrento
o1fRGwD7aS4Rc7EdEAekepw|Warteg Sedayu Bahari|6|nusantara|Warteg, masakan rumahan.|Pisa Grande
64qmawD7aS4RmZdk9mH00ew|Mie Joy|6|mie|Bakmi dan mi.|Pisa Grande
6TjNKQD9aS4RV7MRdAD9RJ4|Bakmi Belitung Afaku|6|mie|Bakmi Belitung.|Pisa Grande
xdgRoC_7aS4RnKmcLh1ZjEk|Soto Betawi & Sop Buntut Mamamiku|6|nusantara|Soto betawi dan sop buntut.|Pisa Grande 2
m_oEcgD9aS4RXrv9XOqV3BQ|House of Siram|14|nusantara|Nasi siram.|Hampton Avenue
Vd-ymAn9aS4Rrivx77d7z4A|Friday Deli|14|es|Dessert dan kafe.|Hampton Avenue
lQZyFwD7aS4Ri56SEyZkV8U|Summercake & Coffee|14|roti|Kue dan cookies.|Hampton Avenue
FWr46ur9aS4RC8ceNcbWtJQ|En's Bakery, Coffee & Eatery|14|roti|Bakery dan kafe.|Hampton Avenue
twRVVQD9aS4RiGxlFH3X-rE|Bakmi Abong|14|mie|Bakmi.|Hampton Avenue
0UD9tbf9aS4RveTZOwsv7hc|Bakmi Kadut|14|mie|Bakmi.|Hampton Avenue
cW65DQD9aS4REDt14_SVqe4|Bakmi Lung Kee|14|mie|Bakmi dan Chinese food.|Hampton Promenade
P0YKaLb5aS4RLTzJ_eDxMFY|HogMamaHug|14|barat|Restoran.|Hampton Promenade
Pdvzixr9aS4R1lCnEAXzXi0|Kedai Sudut|14|kopi|Kafe dan kedai makan.|Hampton Promenade
387ZQLX9aS4RCwFoufEzcSc|Kedai Oriental Tang|14|chinese|Chinese food.|Hampton Promenade
KYpMJAD9aS4RmtJ67GZirzE|Ootoya|14|jepang|Masakan Jepang.|Hampton Square
qYy9bBf9aS4REr8vSe2rNSI|Oseng Endok|14|nusantara|Restoran.|Ruko Hampton, Manhattan District
sWcauUrlaS4ROse8yVqeuRk|JChicken Aniva Grande|8|barat|Ayam goreng.|Aniva Grande
J3R-Xfn9aS4RblLNy0h6LVg|Potteria|8|nusantara|Claypot.|Aniva Junction
hZ4PvWL_aS4Rsq63xDQRsWU|Mala Kitchen|8|chinese|Masakan mala.|Aniva Junction
M4TQmdX9aS4RdVy0ynyE6jY|Bakmie BB|8|mie|Bakmi.|Aniva Junction
XedDiNb9aS4R68J-Nde0G_4|F5TY F5VE Coffee|8|kopi|Kedai kopi.|Ruko Aniva
Wy4pzuH9aS4RFuYs3xpO_Vk|ARAH Coffee|8|kopi|Kedai kopi.|Aniva Junction
scsoTR3_aS4RLElrcAh1rJA|Bakmi Karet Asiu|8|mie|Bakmi karet.|Aniva Junction
928ShtP9aS4RG426K0SJePQ|Warung Soto Anak Medan|8|nusantara|Soto Medan.|Aniva Junction
x0NTPyX9aS4RouwI6RBKo18|Bungkus Bro|8|nusantara|Restoran.|Aniva Junction
7bBtQ83_aS4RhwzVQFPnRwQ|Haochichealsea|8|chinese|Chinese food.|Aniva Junction
tSVZ4AH7aS4RoMVVDcdGmw8|Soto Betawi Nyonya Afung|2|nusantara|Soto betawi.|Ruko 1A, Blok AA3
y3XPW4j7aS4RPsum7wxkeQg|Sawarna Seafood|2|seafood|Seafood.|Ruko 1A, Blok AD14
30sTe_f7aS4RBZ7-6qr51XU|Bornga|2|jepang|BBQ Korea.|Ruko 1B, Blok BA3|1
jbw1A1b5aS4R3_hNmiaafJI|Abuba Steak|2|barat|Steak.|Ruko 1B, Blok BA4
mVSCcTn7aS4RfTr42JssFP0|Bakmi PHG|5|mie|Bakmi.|Ruko Boulevard, Blok M5 No. 62
kxb5Upv9aS4R_hjWog9PmMM|Bubur & Bakmi Wangresto|12|mie|Bubur dan bakmi.|Ruko Pasar Paramount, Blok F No. 26
f2PAtfj9aS4R5ulcHQay-SE|Shabu Hachi|5|jepang|Shabu-shabu sepuasnya.|South78, Lantai 2
z42ZFeb9aS4RPz35TttmD98|Nasi Bebek Madura Bang Hafid|5|nusantara|Nasi bebek Madura.|Jl. Boulevard Raya, dekat Ruko Bavaria
0y5SIwD9aS4RtgjK0Ve1W-4|Lan Zhou Mee Tarik Zhang Lala|1|mie|Mi tarik Lanzhou.|Ruko Aristoteles Utara 33
wW3LkRf9aS4R6V5VsHkd0SA|Kampung Kecil|1|nusantara|Masakan Nusantara.|Jl. Scientia Boulevard
sXKuy-L9aS4ROnvgtP-XQsc|Richeese Factory|1|barat|Ayam pedas saus keju.|Jl. Scientia Boulevard, dekat Summarecon Digital Center
v9gS-j39aS4RRpayy-5TCIo|Fried Chicken Master|1|barat|Ayam goreng.|Scientia Square Park
`.trim().split('\n').map(r => {
  if (r === '@') return TOKO_SENDIRI;
  const [id, n, z, k, d, a, babi] = r.split('|');
  return { id: 'ChIJ' + id, n, z: KAWASAN[z], k, d: d || KET[k], a: a || KAWASAN[z], babi: +babi || 0 };
});
if (typeof module !== 'undefined') module.exports = TEMPAT;
