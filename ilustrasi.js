/* Ilustrasi orang (SVG buatan sendiri), memakai warna tema dari style.css */
(function () {
'use strict';
const U = '#6b4fd8', UT = '#503aa8', UM = '#a58df0', T = '#ece7fb', D = '#2f2b45', P = '#fff';

const garis = (d, w, c, k) => '<path ' + (k ? 'class="' + k + '" ' : '') + 'd="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
const kotak = (x, y, w, h, r, c, ex) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '" ' + (ex || '') + '/>';
const bulat = (x, y, r, c, ex) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" ' + (ex || '') + '/>';
const centang = (x, y, r, c) => bulat(x, y, r, c || U) + garis('M' + (x - r * .45) + ' ' + y + 'l' + r * .32 + ' ' + r * .32 + 'l' + r * .58 + ' ' + -r * .62, r * .24, P);

/* Kepala: pusat (0,0). Gaya "p" = perempuan, "l" = laki-laki, "h" = berhijab */
function kepala(gaya, kulit, rambut) {
  const muka = bulat(0, 0, 17, kulit) + bulat(-6, 0, 1.8, D) + bulat(6, 0, 1.8, D) + garis('M-5 7q5 4 10 0', 1.8, D);
  if (gaya === 'h') return '<path d="M-24 2c0-34 48-34 48 0 0 14-4 24 3 34h-54c7-10 3-20 3-34z" fill="' + rambut + '"/>' + '<ellipse cx="0" cy="2" rx="14" ry="16" fill="' + kulit + '"/>' + bulat(-5, 0, 1.8, D) + bulat(5, 0, 1.8, D) + garis('M-4 8q4 3 8 0', 1.8, D);
  if (gaya === 'p') return '<path d="M-21 24c-6-26-6-50 21-50s27 24 21 50z" fill="' + rambut + '"/>' + muka + '<path d="M-18-3c2-18 30-22 36 0-12 0-22-4-25-10-2 5-6 9-11 10z" fill="' + rambut + '"/>';
  return muka + '<path d="M-18-2c-4-26 40-28 36 0l-4-9c-10 3-22 1-27-2z" fill="' + rambut + '"/>';
}
/* Orang berdiri: tinggi sekitar 210, titik (0,0) di antara kaki */
function orang(x, y, s, o) {
  o = Object.assign({ baju: U, celana: D, kulit: '#f2b99b', rambut: D, gaya: 'l', kiri: 'M-22-132q-14 26-12 52', kanan: 'M22-132q14 26 12 52', tangan: [[-34, -76], [34, -76]] }, o);
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    garis('M-10-76L-16-10', 17, o.celana) + garis('M10-76L18-10', 17, o.celana) +
    '<path d="M-28-8h18v9h-22q0-9 4-9zM10-8h18q6 0 6 9H10z" fill="' + UT + '"/>' +
    garis(o.kiri, 13, o.baju) + bulat(o.tangan[0][0], o.tangan[0][1], 7, o.kulit) +
    '<path d="M-25-130q3-18 25-18t25 18l-4 60h-42z" fill="' + o.baju + '"/>' +
    kotak(-6, -159, 12, 14, 4, o.kulit) + '<g transform="translate(0 -172)">' + kepala(o.gaya, o.kulit, o.rambut) + '</g>' +
    garis(o.kanan, 13, o.baju) + bulat(o.tangan[1][0], o.tangan[1][1], 7, o.kulit) + '</g>';
}
const tanaman = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + garis('M0-20C0-45-4-55-2-70', 3, UT) +
  '<path d="M-2-48c-22 0-26-16-26-24 20 0 27 12 26 24zM-1-58c20-2 25-18 25-26-19 1-27 14-25 26zM-2-70c-12-8-11-22-4-28 10 9 12 19 4 28z" fill="' + UM + '"/><path d="M-16-24h32l-5 24h-22z" fill="' + U + '"/></g>';
const latar = () => '<path d="M52 250C10 200 26 110 92 88c58-19 74-66 148-52 80 15 112 92 100 156-8 42-40 62-84 66z" fill="' + T + '"/>' +
  '<ellipse cx="180" cy="259" rx="160" ry="6" fill="#ded8f2"/>';
const hias = () => '<g class="apung lambat">' + bulat(46, 62, 7, UM) + bulat(318, 56, 5, U) + garis('M322 112v14M315 119h14', 3, UM) + garis('M30 140v12M24 146h12', 3, U) + '</g>';
const svg = (isi, label) => '<svg class="ilus" viewBox="0 0 360 270" role="img" aria-label="' + label + '">' + isi + '</svg>';

const ADEGAN = {
  /* mahasiswa mengerjakan soal di layar ponsel besar */
  ujian: () => svg(latar() + hias() + kotak(130, 24, 128, 232, 22, D) + kotak(137, 31, 114, 218, 16, P) + kotak(174, 36, 40, 7, 3, D) +
    kotak(150, 54, 88, 9, 4, U) + kotak(150, 69, 60, 6, 3, '#d9d4ee') +
    [90, 126, 162].map((y, i) => kotak(147, y, 94, 28, 9, i === 1 ? T : '#f6f5fb') + (i === 1 ? centang(161, y + 14, 8) : bulat(161, y + 14, 7, P, 'stroke="' + UM + '" stroke-width="2"')) + kotak(175, y + 11, i === 2 ? 40 : 54, 6, 3, '#c9c2e8')).join('') +
    kotak(160, 208, 68, 22, 11, U) + orang(88, 258, 1, { gaya: 'p', baju: UM, kanan: 'M22-132q24 10 44-6', tangan: [[-34, -76], [68, -140]] }) +
    orang(300, 258, .9, { kiri: 'M-22-132q-20 8-34-10', tangan: [[-57, -144], [34, -76]] }) + '<g class="apung">' + centang(292, 46, 20) + '</g>', 'Dua mahasiswa mengerjakan ujian pada layar besar'),
  /* pembayaran dan bukti */
  bayar: () => svg(latar() + hias() + '<g class="apung"><path d="M152 34h106v178l-13-9-13 9-14-9-13 9-13-9-13 9-13-9-14 9z" fill="' + P + '" stroke="#ded8f2" stroke-width="2"/>' +
    centang(205, 70, 18) + kotak(175, 100, 60, 8, 4, D) + [122, 138, 154].map(y => kotak(168, y, 34, 6, 3, '#c9c2e8') + kotak(214, y, 28, 6, 3, UM)).join('') +
    [168, 173, 180, 184, 191, 198, 202, 209, 214, 221, 228, 233, 239].map((bx, i) => kotak(bx, 170, i % 3 ? 2 : 4, 20, 0, D)).join('') + '</g>' +
    orang(96, 258, 1, { gaya: 'h', rambut: U, baju: UT, kanan: 'M22-132q22 6 40-14', tangan: [[-34, -76], [64, -149]] }) +
    kotak(270, 214, 62, 42, 10, U) + kotak(306, 226, 30, 18, 7, UT) + bulat(316, 235, 4, P) + bulat(292, 196, 14, '#f4c95d') + bulat(312, 180, 11, '#f4c95d') + tanaman(40, 256, .8), 'Peserta memegang bukti pembayaran'),
  /* hasil nilai */
  nilai: () => svg(latar() + hias() + kotak(118, 44, 148, 134, 18, P, 'stroke="#ded8f2" stroke-width="2"') +
    [[138, 46], [168, 70], [198, 58], [228, 100]].map(b => kotak(b[0], 156 - b[1], 18, b[1], 6, b[1] > 80 ? U : UM)).join('') + garis('M136 82l34-12 30 10 34-30', 3, D) +
    orang(84, 258, 1, { baju: U, kanan: 'M22-132q28-8 32-38', tangan: [[-34, -76], [54, -173]] }) +
    orang(286, 258, .94, { gaya: 'p', baju: UM, kiri: 'M-22-132q-30-6-30-40', kanan: 'M22-132q28-6 28-40', tangan: [[-52, -175], [50, -175]] }) +
    '<g class="apung"><path d="M172 188h40v14c0 14-8 22-16 24v10h12v10h-32v-10h12v-10c-8-2-16-10-16-24z" fill="#f4c95d"/>' + garis('M172 192h-10q0 16 14 18M212 192h10q0 16-14 18', 4, '#f4c95d') + '</g>', 'Mahasiswa merayakan hasil nilai'),
  /* mahasiswa belajar dengan laptop */
  belajar: () => svg(latar() + hias() + kotak(70, 182, 230, 10, 5, UT) + garis('M94 192v62M276 192v62', 8, UT) +
    garis('M160 150q-8 24 18 32', 14, U) + '<path d="M150 184q2-62 34-62t34 62z" fill="' + U + '"/>' + kotak(178, 108, 12, 16, 4, '#f2b99b') +
    '<g transform="translate(184 92) scale(1.25)">' + kepala('p', '#f2b99b', D) + '</g>' + garis('M208 150q10 24-12 32', 14, U) +
    '<path d="M146 132h76l-6 50h-64z" fill="' + D + '"/>' + bulat(184, 156, 7, UM) + kotak(132, 178, 104, 6, 3, '#4a4566') +
    kotak(248, 160, 20, 22, 4, P) + garis('M268 165q10 4 0 12', 3, P) + kotak(84, 166, 46, 8, 3, UM) + kotak(88, 174, 46, 8, 3, U) +
    '<g class="apung">' + kotak(52, 74, 68, 54, 12, P) + centang(70, 92, 7) + kotak(82, 89, 28, 6, 3, '#c9c2e8') + centang(70, 112, 7, UM) + kotak(82, 109, 22, 6, 3, '#c9c2e8') + '</g>' +
    '<g class="apung lambat">' + bulat(286, 96, 30, P) + bulat(286, 96, 22, T) + garis('M286 82v14l10 7', 4, U) + '</g>' + tanaman(318, 256, .9), 'Mahasiswa mengerjakan ujian dengan laptop'),
  /* dosen di depan papan */
  dosen: () => svg(latar() + hias() + kotak(132, 46, 186, 128, 14, D) + kotak(140, 54, 170, 112, 8, P) + kotak(156, 72, 90, 9, 4, U) +
    [96, 116, 136].map((y, i) => centang(163, y + 3, 7, i === 2 ? UM : U) + kotak(178, y, 108 - i * 18, 6, 3, '#c9c2e8')).join('') + garis('M180 174l-16 80M270 174l16 80', 6, UT) +
    orang(90, 258, 1.05, { gaya: 'h', rambut: UT, baju: U, kanan: 'M22-132q26 4 42-18', tangan: [[-34, -76], [66, -152]] }) + garis('M160 98l24-18', 4, D) +
    tanaman(320, 256, .8), 'Dosen menjelaskan soal di papan'),
  /* admin memverifikasi pembayaran */
  admin: () => svg(latar() + hias() + kotak(60, 58, 168, 110, 16, U) + kotak(60, 80, 168, 20, 0, D) + kotak(76, 118, 70, 9, 4, P) + kotak(76, 138, 44, 8, 4, UM) + bulat(186, 140, 12, UM) + bulat(202, 140, 12, P, 'opacity=".75"') +
    '<g class="apung">' + centang(228, 62, 24) + '</g>' + orang(266, 258, 1.05, { baju: UM, kiri: 'M-22-132q-26 4-42-16', tangan: [[-66, -150], [34, -76]] }) +
    kotak(92, 196, 92, 60, 10, P, 'stroke="#ded8f2" stroke-width="2"') + [208, 222, 236].map(y => kotak(104, y, 68, 6, 3, '#c9c2e8')).join('') + tanaman(46, 256, .85), 'Admin memverifikasi pembayaran')
};
window.ILUS = nama => (ADEGAN[nama] || ADEGAN.ujian)();
})();
