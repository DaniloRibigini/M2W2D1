//ESERCIZI SUGLI IF: 

/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/
//* SCRIVI QUI LA TUA RISPOSTA */
// let num1 = 33
// let num2 = 22
// let numMagg;

// if (num1 > num2) {
//   numMagg = num1
// console.log('num1 è maggiore di num2')

// } else if (num1 < num2) {
//   numMagg = num2
//   console.log('num2 è maggiore di num1')
// } else {
//   console.log('num1 è uguale a num2')
// }
// console.log(numMagg);


/*
ESERCIZIO 2
  Crea un blocco condizionale if/else per mostrare in console il messaggio corretto in ogni condizione.

  num < 5 - mostra in console "Tiny"
  num < 10 - mostra in console "Small"
  num < 15 - mostra in console "Medium"
  num < 20 - mostra in console "Large"
  num >= 20 - mostra in console "Huge"
*/
// let num3 = 34

// if (num3 < 5) {
//   console.log('Tiny')
// } else if (num3 < 10) {
//   console.log('Small')
// } else if (num3 < 15) {
//   console.log('Medium')
// } else if (num3 < 20) {
//   console.log('Large')
// } else if (num3 >=20){
//   console.log('Huge')
// } else {console.log('Num non è un numero') 
// // qui Ale mi ha fatto capire che se l'utente 
// // potesse trollarci mettendoci una parola anzichè un numero
// };

//---Qui abbiamo visto con Alessandro l'errore nel mettere 
// sempre gli if anzichè mettere gli else if----//

// let num4 = 2
// if (num4 < 5) {
//   console.log('Tiny')
// } if (num4 < 10) {
//   console.log('Small')
// } if (num4 < 15) {
//   console.log('Medium')
// } if (num4 < 20) {
//   console.log('Large')
// } else {
//   console.log('Huge')
// }


/* SCRIVI QUI LA TUA RISPOSTA */

//ESERCIZI SUI CICLI: 

/* ESERCIZIO 3
  Mostra i numeri da 0 a 10 (incluso) in ordine ascendente, ma evitando di mostrare i numeri 3 e 8 (suggerimento: ripassa l'uso di "continue").
*/

// /* SCRIVI QUI LA TUA RISPOSTA */
// for (let i = 0; i <= 10; i++) {
//   if (i === 3 || i === 8) {
//     continue
//   }
//   console.log(i)
// }
/* ESERCIZIO 4
  Scrivi un ciclo in JavaScript per iterare da 0 a 15. Per ciascun elemento, il ciclo deve controllare the il valore corrente sia pari o dispari, e mostrare il risultato in console.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

// for (let i = 0; i <= 15; i++) {
//   if (i % 2 == 0) {
//      console.log(i, ' pari')

//   } else {
//     console.log(i,' dispari')
//   }

// }


//ESERCIZI EXTRA NON OBBLIGATORI

/* ESERCIZIO EXTRA 1
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
// let numA = 7
// let numB = 15
// let somma = numA + numB
// let sottrazione = Math.abs(numA - numB)
// if (numA == 8 || numB == 8 || somma == 8 || sottrazione == 8) {
//   console.log('uno dei valori è 8 oppure la loro addizione o sottrazione è uguale a 8')
// } 
/* ESERCIZIO EXTRA 2
Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
// let numC = 20;
// let numD= 5;
// let numE= 5;
// let totalShoppingCart = numC + numD + numE;
// let spedizione = 10;
// let somma = totalShoppingCart + spedizione;
// if (totalShoppingCart <= 50 ) {
//   console.log('Totale carrello: ' + totalShoppingCart + '€ . Non ti viene applicato la PROMO e verranno aggiunte le spese di spedizione pari a: ' + spedizione + '€ . Per un totale di ' + somma + '€.')
// } 
// else if  (totalShoppingCart > 50) {
//  console.log('il tuo totale è di ' + totalShoppingCart + '€. Ti è stato applicato la PROMO.')

// };




/* ESERCIZIO EXTRA 3
  Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando, usando l'algoritmo del codice precedente, se le spedizioni siano gratuite oppure no e e calcolando il totale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

// let numC = 20 ;
// let numD= 5 ;
// let numE= 5 ;
// let BlackFriday = numC * 0.8 + numD * 0.8 + numE * 0.8; 
// let totalShoppingCart = numC + numD + numE;
// let spedizione = 10;
// let somma = BlackFriday + spedizione;
// if (BlackFriday <= 50 ) {
//   console.log('Totale carrello: ' + BlackFriday + '€ . Non ti viene applicato la PROMO e verranno aggiunte le spese di spedizione pari a: ' + spedizione + '€ . Per un totale di ' + somma + '€.')
// } 
// else if  (BlackFriday > 50) {
//  console.log('il tuo totale è di ' + BlackFriday + '€. Ti è stato applicato la PROMO.')

// };








/*  ESERCIZIO EXTRA 4
  Usa un operatore ternaio per assegnare ad una variabile chiamata "gender" i valori "male" o "female".
  La scelta deve essere basata sul valore di un'altra variabile booleana chiamata isMale.
  Es. se isMale e' vero, il valore di gender deve essere "male"
*/

/* SCRIVI QUI LA TUA RISPOSTA */


// let isMale = true;
// let gender = isMale ? "male" : "female";
// console.log (gender);

/* ESERCIZIO EXTRA 5
  Scrivi un algoritmo che iteri i numeri da 1 a 100, stampandoli in console. Se un valore tuttavia è multiplo di 3 (operatore modulo!), stampa al suo posto la parola "Fizz" e se il numero è multiplo di 5, stampa "Buzz". Se le condizioni si verificano entrambe, stampa "FizzBuzz".
*/

// for (let i = 0; i <= 15; i++) {
//   if (i % 2 == 0) {
//      console.log(i, ' pari')

//   } else {
//     console.log(i,' dispari')
//   }

// }
for (let i = 1; i <=100; i++){
  if (i % 3 == 0 && i % 5 != 0) {
    console.log(i, ' Fizz')
  }
  else if (i % 5 == 0 && i % 3 != 0) {
    console.log(i, 'Buzz')
  }
  else if (i % 3 == 0 && i % 5 == 0)
    {console.log(i, 'FizzBuzz')

    } else {
      console.log(i)
    }

};
