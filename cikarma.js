function cikar() {
    const s1 = Number(sayi1.value);
    const s2 = Number(sayi2.value);

    if (isNaN(s1) || isNaN(s2)) {
        alert("Lütfen iki geçerli sayı girin!");
    } else if (s1 < s2) {
        alert("Birinci sayı ikinci sayıdan küçük olamaz!");
    } else {
        sonuc.innerHTML = s1 - s2;
    }
}