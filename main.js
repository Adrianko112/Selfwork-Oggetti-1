// Crea un oggetto persona con le seguenti caratteristiche:
// nome
// cognome
// eta'
// un metodo che permetta di presentarti

// Output: "Ciao, sono nome cognome ed ho età anni"

let persona ={
    nome: 'Lino',
    cognome: 'Banfi',
    età : 50,
    presentati: function () {
        console.log(`ciao, sono ${this.nome} ${this.cognome} ed ho ${this.età} anni`);
    }
}


persona.presentati();
