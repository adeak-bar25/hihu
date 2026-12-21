//Function biasa vs Arrow Function

//Function biasa
function BuatKopi (jenis_kopi) {
    return "Kopi " + jenis_kopi + " sudah dibuat";
}

//Arrow Function
const BuatKopi = (jenis_kopi) => {
    return "Kopi " + jenis_kopi + " sudah dibuat";  
}

//-------------------------------------------------------//


//Template literals
const BuatKopi = (jenis_kopi) => {
    return `Kopi ${jenis_kopi} sudah dibuat`;       //Menggunakan backticks (`) untuk membuat string dengan template literals
}

//-------------------------------------------------------//


//Modules
//Menggunakan export untuk mengekspor fungsi atau variabel dari sebuah modul
export const BuatKopi = (jenis_kopi) => {
    return `Kopi ${jenis_kopi} sudah dibuat`;
}

//Menggunakan import untuk mengimpor fungsi atau variabel dari modul lain
import { BuatKopi } from './buatKopi.js';

//-------------------------------------------------------//

//Array & Object
const jenis_kopi = ["Espresso", "Latte", "Cappuccino"]; //Array

const espresso = {
    jenis: "Espresso",
    harga: 15000
};

espresso.jenis; //Mengakses properti jenis dari object espresso
espresso.harga; //Mengakses properti harga dari object espresso

const kopi = [
    {
        jenis: "Americano",
        harga: 12000
    },
    {
        jenis: "Latte",
        harga: 20000
    }
]


//-------------------------------------------------------//

//Destructuring
const { jenis, harga } = espresso //Destructuring object espresso menjadi variabel jenis dan harga