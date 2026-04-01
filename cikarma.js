const sayi1 = document.getElementById('sayi1');
const sayi2 = document.getElementById('sayi2');
const sonuc = document.getElementById('sonuc');

function cikar() {
    if(parseInt(sayi1.value) < parseInt(sayi2.value))
        alert("Birinci sayı ikinci sayıdan küçük olamaz!");
    else
    sonuc.innerHTML = Number(sayi1.value) - Number(sayi2.value);

}

