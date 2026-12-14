/* Edizione per Thomas, detto Totto, amico di Francesco (14/12/2026): l'indirizzo è …github.io/totto/
   Va online al posto di app/edizione.js. Stessa app di Francesco, tale e quale (stesso nome e stessi cibi: ogni
   pubblicazione aggiorna anche questa), con i dati suoi in chiavi sue e senza le correzioni una tantum dei giorni di
   Francesco (i blocchi <solo-francesco> di app.js, tolti da pubblica.py).
   In più il saluto in piccolo sotto il titolo, richiesto da Francesco: {A} = titolo + nome o un appellativo intero,
   {N} = solo il nome. Nomi e soprannomi sono quelli dati da Francesco, con la maiuscola. */
self.EDIZIONE = {
  nome: 'totto',
  titolo: 'Che Alimentazione Devastante',
  chiave: 'alimentazione-totto.v1',
  chiavePref: 'alimentazione-totto.preferenze',
  cache: 'alim-totto-',          // dopo «alim-» non c'è una cifra: le memorie di Francesco e queste non si toccano
  saluti: {
    nomi: ['Thomas', 'Totto', 'Tottuz', 'Otelma', 'Tottum', 'Topt', 'Toptz', 'Kopf', 'Tottic', 'Tottiren'],
    titoli: ['messer', 'signor', 'sir', 'nobile', 'prode', 'illustre', 'eccelso', 'mastro', 'don', 'esimio', 'sommo'],
    soli: ['General Tottic', 'General'],
    quotaSoli: 0.15,
    frasi: {
      mattina: [
        'buondì {A}, oggi è un bel giorno per nutrire lo spirito e lo stomaco',
        'buondì signor {N}, oggi è un bel giorno per nutrire lo spirito e lo stomaco',
        'buongiorno {A}: la colazione dei campioni attende',
        'ben svegliato, {A}. Il regno chiede: cosa c\'è a colazione?',
        'mattina gloriosa, {A}: si comincia dalla colazione',
        'ave, {A}! Che il primo pasto sia degno di te',
        'il gallo ha cantato, {A}. Ora tocca alla colazione',
        'buongiorno {A}, il forno del regno è già acceso'
      ],
      giorno: [
        '{A}, il desco è pronto: cosa si mangia a pranzo?',
        'buon pranzo, {A}. Narrami delle tue gesta a tavola',
        'bentornato {A}: il pranzo va messo agli atti',
        'oh {A}, che il tuo pranzo sia leggendario',
        'salve {A}, la merenda è un diritto sancito dalla corona',
        'riverito {A}, il pomeriggio è lungo e la dispensa vicina'
      ],
      sera: [
        'buonasera {A}, cosa porta la cena a codesta corte?',
        'il giorno volge al termine, {A}: rendi conto del desco',
        'salve {A}, la cena è servita e il diario attende',
        'bentornato a casa, {A}. Cosa si cena stasera?',
        'buonasera {A}, che la cena sia all\'altezza della giornata'
      ],
      notte: [
        '{A}, a quest\'ora? Lo spuntino di mezzanotte non passa inosservato',
        'notte fonda, {A}: il frigorifero ti ha chiamato?',
        'silenzio a corte, {A}: anche gli spuntini notturni vanno segnati',
        'le stelle vegliano, {A}, e pure la dispensa'
      ],
      sempre: [
        'salve messer {N}, di cosa si nutre codesto giorno?',
        'salve {A}, di cosa si nutre codesto giorno?',
        'gloria a te, {A}, flagello dei buffet',
        'onore a te, {A}: i muscoli si fanno anche a tavola',
        'lunga vita a te, {A}, e ai tuoi macro',
        'al vostro servizio, {A}. Cosa annotiamo?',
        '{A}, le cronache attendono il tuo prossimo pasto',
        'che le proteine siano con te, {A}',
        'ai vostri ordini, General. Cosa si mangia?',
        'rispetto, {A}: qui ogni boccone entra nella storia',
        'salute a te, {A}, signore delle calorie',
        'il regno ha fame di notizie, {A}: cosa hai mangiato?'
      ]
    }
  }
};
