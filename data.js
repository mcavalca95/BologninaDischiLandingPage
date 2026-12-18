/**
 * ============================================================================
 * BOLOGNINA DISCHI — FILE DATI DEL SITO (data.js)
 * ============================================================================
 * Modifica questo file per aggiornare testi, news, artisti, uscite e contatti.
 * Non servono build né server speciali: salva il file e ricarica il browser.
 *
 * CONSIGLI RAPIDI:
 * - Per aggiungere una NEWS: copia uno degli oggetti dentro `news: [ ... ]`
 *   e incollalo in cima all'elenco. L'ordine determina tutto in automatico:
 *   la 1ª è quella in evidenza, la 2ª e la 3ª vanno in lista, tutte le altre
 *   appaiono nella modale archivio ("Apri tutte le news").
 *   Campi: `id`, `date`, `category`, `image`, `title`, `text` (stringa o array
 *   di paragrafi) e `links` (array di `{ label, url }`).
 * - Per aggiungere un ARTISTA: aggiungi un oggetto dentro `roster: [ ... ]`
 *   e metti la foto (quadrata, es. 800x800 px) dentro `assets/artists/`.
 * - Per cambiare LOGO: sostituisci il file `assets/logo.svg` mantenendo lo stesso nome,
 *   oppure aggiorna `label.logoSrc` qui sotto (es. "./assets/mio-logo.png").
 * ============================================================================
 */

window.SITE_DATA = {
  label: {
    name: "Bolognina Dischi",
    about: [
      "Bolognina Dischi è un'etichetta discografica indipendente italiana, fondata da Alessio Amos Amorati a Bologna nel 2016.",
      "Il genere musicale principale trattato è il rock italiano in tutte le sue declinazioni, ma ogni proposta musicale verrà sempre attentamente vagliata dallo staff e nel caso inserita in catalogo.",
      {
        prefix: "La distribuzione è affidata al nostro partner ",
        linkText: "Metropolitan Groove Merchants (MGM)",
        linkUrl: "https://www.thegroovemerchants.com/",
        suffix: "."
      },
      "In maniera dedicata e ragionata vengono stampate inoltre edizioni limitate e numerate in formato CD, musicassetta (MC) e vinile."
    ],
    city: "Bologna, IT",
    attitude: "Indipendente",
    founded: "2016",
    logoSrc: "./assets/logo.webp",
    logoAlt: "Bolognina Dischi — Logo ufficiale",
    socials: [
      {
        id: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/bologninadischi?cnvx=ZWY1dmEyYWllZWZj"
      }
    ]
  },

  news: [
    {
      id: "news-2026-12-18",
      category: "NUOVA USCITA",
      date: "18 DIC 2026",
      image: "./assets/news/2026-12-18.webp",
      title: "RAIN – SPACEPIRATES 2026 (NUOVO EP)",
      text: [
        "A dieci anni da “Spacepirates” (2016), i RAIN tornano il 18 dicembre 2026 con il nuovo EP “SPACEPIRATES 2026”: quattro brani storici dell’album originale — Spacepirates 2026, Cops 2026, Blackford 2026 e Hellfire 2026 — completamente reincisi con la produzione di Giuseppe “Dualized” Bassi per un sound hard’n’heavy contemporaneo.",
        "L’EP corona un 2026 scandito dai quattro singoli e da importanti appuntamenti live come l’AMA Music Festival (con Scorpions e Saxon) e il successo del Dirty Rain Fest – Act III all’Alchemica Music Club di Bologna insieme alle Dirty Dianas. Dieci anni dopo, stessi pirati, nuova potenza di fuoco."
      ],
      links: [
        { label: "Ascolta qui", url: "https://mgmreleases.com/spacepirates-2026" }
      ]
    },
    {
      id: "news-1",
      category: "NUOVA USCITA",
      date: "05 SET 2025",
      image: "./assets/news/2025-09-05.webp",
      title: "MAGENTA#9 - GELATI (COVER SKIANTOS)",
      text: [
        "\"Gelati\" è il nuovo singolo dei Ceffi Della Bolognina, una fresca, moderna e graffiante reinterpretazione del brano omonimo degli Skiantos. L'opera racchiude l'essenza demenziale e irruente della band punk originale, ma viene vestita dello stile rock moderno dei Magenta#9.",
        "Il brano uscirà il 5 Settembre 2025 e sarà disponibile su tutte le piattaforme digitali. Lo stesso giorno sarà disponibile su YouTube il videoclip ufficiale del brano in Premiere."
      ],
      links: [
        { label: "Ascolta su tutte le piattaforme", url: "https://ffm.to/gelati" },
        { label: "Segui la Premiere su YouTube", url: "https://www.youtube.com/watch?v=D8vyGgxcdVQ" }
      ]
    },
    {
      id: "news-2",
      category: "NUOVA USCITA",
      date: "30 MAG 2025",
      image: "./assets/news/2025-05-30.webp",
      title: "MAGENTA#9 - NOTTE BRAVA",
      text: [
        "Dal 30 Maggio 2025 i Magenta#9 sono lieti di regalarvi il pezzo più irriverente della loro discografia. Passate una notte indimenticabile insieme a loro!"
      ],
      links: [
        { label: "Ascolta su tutte le piattaforme", url: "https://ffm.to/nottebrava" }
      ]
    },
    {
      id: "news-3",
      category: "NUOVA USCITA",
      date: "12 LUG 2024",
      image: "./assets/news/2024-07-12.webp",
      title: "REMIX DE IL CIELO IN UNA STANZA FT. GINO PAOLI",
      text: [
        "Il 12 Luglio 2024 i Magenta#9 pubblicheranno il Remix de “Il Cielo in una Stanza”, cover dell’omonimo brano di Gino Paoli estratta dal primo album della band bolognese. Il brano è stato remixato da Steve Tosi e Max Magnani, e vede la partecipazione straordinaria di Gino Paoli come featuring ufficiale del singolo.",
        "Il 16 dello stesso mese verrà pubblicata la versione Extended sulla pagina BandCamp della band, attraverso la quale sarà possibile effettuare il download."
      ],
      links: [
        { label: "Ascolta il singolo", url: "https://ffm.to/ilcieloinunastanza" },
        { label: "Versione Extended su Bandcamp", url: "https://magenta9.bandcamp.com/album/ceffi-della-bolognina" }
      ]
    },
    {
      id: "news-4",
      category: "VIDEO",
      date: "19 APR 2024",
      image: "./assets/news/2024-04-19.webp",
      title: "\"CEFFI DELLA BOLOGNINA\" IL NUOVO VIDEO DEI MAGENTA#9",
      text: [
        "Fuori dal 19 Aprile 2024 “Ceffi della Bolognina” il nuovo video dei Magenta#9, girato da Patrizia Cogliati e realizzato con il sostegno di R.A.S.I. Rete Artisti Spettacolo per l’Innovazione nelle strade della Bolognina! Il video è una parodia del cult movie “The Warriors”, uscito nelle sale cinematografiche italiane nel 1979 con il nome di “Guerrieri Della Notte”.",
        "Così come la pellicola originale è tratta dall’omonimo romanzo di Sol Yurick, ispirato a sua volta dall’Anabasi di Senofonte, tradotto dall’autore in un contesto di guerra tra bande giovanili rivali, il video narra il ritorno dei Ceffi in Bolognina attraverso le pericolose strade della città. Riusciranno i nostri eroi nel loro intento?",
        "L’uscita del video verrà accompagnata dalla versione speciale “radio edit” del brano già disponibile su tutti i portali digitali."
      ],
      links: [
        { label: "Guarda il video su YouTube", url: "https://youtu.be/Xa_cQvUsRXo?feature=shared" },
        { label: "Preordina la Radio Edit", url: "https://ffm.to/ceffidellabolognina" }
      ]
    },
    {
      id: "news-5",
      category: "NUOVA USCITA",
      date: "07 LUG 2023",
      image: "./assets/news/2023-07-07.webp",
      title: "\"ROCKIN'N'ROLLIN\" COVER DEI \"THE INCREDIBILE BORGO BAND\"",
      text: [
        "In uscita venerdì 7 Luglio 2023 per Bolognina Dischi la coveraccia della mitica “Rockin’n’Rollin’” (1983) di Scialpi in versione 2023 (40-esimo anniversario) calata con ignoranza nella realtà paesana di un piccolo borgo medioevale emiliano ai confini con la Romagna: Castel San Pietro Terme. Suonata dalla “The Incredibile Borgo Band” composta per l’occasione da Marco Negroni (ex Primadonna voce), Alessio AMOS Amorati (Magenta#9 - RAIN cori e chitarra), Emanuele Pieroni (chitarra), Andrea KAPPA Martelli (Acoustic Rock Jam, The Flood, ARJ basso), Bonimba (tastiere), Franz Brini (batteria), Davide ed Emanuela Tonioni (cori) arrangiata e prodotta da Giuseppe Bassi. Registrata al Fear Studio da Gabriele Ravaglia. Mix e master di Giuseppe Bassi. La canzone sarà l’inno della manifestazione musicale “ROCK IN BORGO” che si terrà il 5 Settembre proprio nel Borgo di Castel San Pietro Terme in concomitanza con i festeggiamenti per la Carrera e per il Settembre Castellano."
      ],
      links: [
        { label: "Sito Rock in Borgo", url: "https://sites.google.com/view/rock-in-borgo/" }
      ]
    },
    {
      id: "news-6",
      category: "NUOVA USCITA",
      date: "12 GEN 2023",
      image: "./assets/news/2023-01-12.webp",
      title: "\"QUESTO SONO IO\" IL QUARTO SINGOLO DEI CEFFI DELLA BOLOGNINA",
      text: [
        "Il 12 gennaio 2023 la band bolognese Magenta#9 pubblicherà il quarto singolo \"Questo sono io\", in occasione del loro concerto al Bravo Caffé di Bologna. Il singolo è corredato dal video presentato alle 12:00 dello stesso giorno in premiere su Youtube."
      ],
      links: [
        { label: "Guarda il video su YouTube", url: "https://www.youtube.com/watch?v=73rzWQzfre0" }
      ]
    },
    {
      id: "news-7",
      category: "LIVE",
      date: "02 OTT 2022",
      image: "./assets/news/2022-10-02-magenta9.webp",
      title: "MAGENTA#9 AL TEATRO DEHON DI BOLOGNA",
      text: [
        "I Magenta#9 presentano uno spettacolo teatrale unico in occasione del quale pubblicheranno ufficialmente il loro primo album \"Ceffi della Bolognina\". All'evento saranno presenti ospiti d'eccezione e sarà possibile acquistare il disco fisico in edizione limitata! Lo spettacolo comprenderà musica, danza e arti visive.",
        "L'evento si terrà al Teatro Dehon il 2 ottobre 2022."
      ],
      links: [
        { label: "Biglietti su Vivaticket", url: "https://www.vivaticket.com/it/ticket/magenta-9/183787" }
      ]
    },
    {
      id: "news-8",
      category: "LIVE",
      date: "02 OTT 2022",
      image: "./assets/news/2022-10-02-venere.webp",
      title: "\"ABBRACCIO ETERNO\" IL PRIMO SINGOLO DI VENERE AL TEATRO DEHON",
      text: [
        "La giovanissima Venere pubblicherà ufficialmente il suo primo singolo \"Abbraccio eterno\" il 2 ottobre 2022 al Teatro Dehon, come ospite speciale della serata dei Magenta#9."
      ],
      links: [
        { label: "Biglietti su Vivaticket", url: "https://www.vivaticket.com/it/ticket/magenta-9/183787" }
      ]
    }
  ],

  roster: [
    {
      id: "magenta-9",
      name: "Magenta#9",
      catalog: "",
      genre: "Rock Italiano",
      image: "./assets/artists/mag9.webp",
      shortBio:
        "Rock energico e ruvido ma melodico, nato in Bolognina nel 2017. Vincitori della 33ª edizione di Sanremo Rock al Teatro Ariston.",
      fullBio: [
        "Il progetto Magenta#9 nasce all’inizio del 2017 nel quartiere “Bolognina” di Bologna, dove erano soliti ritrovarsi i primi due membri, il frontman Alessio “Amos” Amorati e Amedeo Mongiorgi, chitarra e seconda voce. La formazione si vede completare con l’aggiunta di Raffaele “Raffa” Marchesini alla batteria, Michele Cavalca al basso e Fausto De Bellis alla chitarra solista. Il progetto prende forma attraverso la scrittura di brani inediti e la rivisitazione di canzoni celebri del repertorio della musica italiana, consolidandosi in un rock energico e ruvido, ma al tempo stesso melodico.",
        "Nel giugno 2017 i Magenta#9 arrivano in finale a Standing Ovation, prestigioso concorso indetto dal Comune di Modena in occasione di Modena Park, il celebre evento live di Vasco Rossi. Nel corso della manifestazione si esibiscono in Piazza Pomposa e successivamente al Baluardo della Cittadella, davanti al Maestro Beppe Vessicchio. A ottobre 2017 arrivano in finale al BMA, il concorso interno di Fonoprint, esibendosi al Teatro delle Celebrazioni di Bologna davanti a Luca Carboni e Gaetano Curreri.",
        "Nel 2018 vengono selezionati e segnalati dalla rivista Classic Rock Italia. Nel 2019 partecipano alla Tattoo Convention al Pala De Andrè (RA) ed aprono la serata principale della prestigiosa Festa Bikers di Cologno al Serio. Nello stesso anno attivano una campagna di crowdfunding raccogliendo oltre 5.000,00 euro in un mese dalla propria fan base per registrare il primo singolo.",
        "Nel 2020 entrano in studio ed il 29 aprile 2020 esce “Non Si Può“, il primo singolo prodotto ed arrangiato da Marco Barusso. Tramite il suddetto brano inedito il 12 settembre dello stesso anno i Magenta#9 vincono la 33-esima edizione di Sanremo Rock, calcando il prestigioso palco del Teatro Ariston. Il 18 giugno 2021 è uscito “La Doccia“, il secondo singolo dei “Ceffi della Bolognina“, prodotto sempre da Marco Barusso in Fonoprint, al seguito del quale la band ha intrapreso un tour estivo di dodici date.",
        "Il 10 settembre 2021 è uscito il terzo singolo, “Il Cielo in una Stanza“, cover dell’omonimo pezzo di Gino Paoli. Il brano è stato presentato durante l’esibizione in piazza Borea D’Olmo a Sanremo in occasione di Sanremo Live in the City. L’11 settembre il gruppo è stato invitato alla finale del Sanremo Rock Festival 2021, suonando per la seconda volta al Teatro Ariston.",
        "Il 2 dicembre 2021 è uscito “Ceffi della Bolognina” il primo album del gruppo, disponibile su tutti gli store digitali. A seguito di questo evento la band ha iniziato un tour invernale nei peggiori bar del nord Italia ed uno estivo per tutta la penisola.",
        "Il 13 luglio 2022 la band ha aperto il concerto di Gianluca Grignani durante il festival “RockInRoma” presso l’Ippodromo delle Capannelle (Roma). Il 2 ottobre 2022 hanno presentato ufficialmente l’album “Ceffi della Bolognina” al teatro Dehon di Bologna, uscito per l’occasione in formato CD in edizione limitata.",
        "Il 12 gennaio 2023 uscirà il quarto singolo “Questo sono io“, corredato di video in premiere su Youtube. La band presenterà il singolo lo stesso giorno al Bravo Caffé di Bologna, in occasione del primo concerto del nuovo tour acustico invernale."
      ],
      lineup: [
        "Alessio “Amos” Amorati - voce",
        "Fausto De Bellis - chitarra solista",
        "Amedeo Mongiorgi - chitarra e seconda voce",
        "Raffaele “Raffa” Marchesini - batteria",
        "Michele Cavalca - basso elettrico"
      ],
      links: {
        instagram: "https://www.instagram.com/magenta_n.9/",
        facebook: "https://www.facebook.com/MAGENTAnum.9/",
        tiktok: "https://www.tiktok.com/@magenta9",
        spotify: "https://open.spotify.com/artist/1zNFbspXc5bS1SyFaKHXOt",
        youtube: "https://www.youtube.com/channel/UC5NhqxoQXAryMdPBiztuPfQ",
        amazon: "https://music.amazon.com/artists/B087D8QKSP/magenta-9",
        apple: "https://music.apple.com/it/artist/magenta-9/1509175648"
      }
    },
    {
      id: "rain",
      name: "RAIN",
      catalog: "",
      genre: "Hard'n'Heavy",
      image: "./assets/artists/rain.webp",
      shortBio:
        "Dal 1980 nella scena heavy metal italiana ed europea. Hard'n'heavy stradaiolo e diretto tra palchi internazionali e dischi storici.",
      fullBio: [
        "When was the last time you have listened to a hard’n’heavy band capable of making vibrate your heart, your head and other much more intimate parts of your body? If you’ve ever crossed your path with RAIN‘s, you already know the answer.",
        "RAIN was born in 1980, when the only possible description for their music was simply “heavy metal”. Their artistic career has gone through several style changes, but the passion for the most physical, lascivious and metallic hard rock has finally found the way home.",
        "Although their latest album Spacepirates dates back to 2016 and the band fronted a double lineup change the year after, RAIN never slowed down their activity on the live front, establishing themselves as one of the most everlasting and consistent bands in the Italian and European heavy metal scene.",
        "Today the group from Bologna is back in the saddle, relying on the tireless determination of the veteran guitarist Amos The Snake, who in the last decade has been joined by bassist King Gabry, drummer Gunner, singer Evil Mala and solo guitarist Freddy V.",
        "Despite having experienced several creative phases in such a long career, RAIN‘s style evolved year after year into an energetic, irreverent and street-oriented hard’n’heavy, in the most genuine and rock’n’roll sense of the term. A classic sound, but never nostalgic, which has always succeeded to get inspiration from the most recent evolutions of contemporary music.",
        "The band’s willingness to stay constantly updated in terms of production and influences, in fact, allowed RAIN to range naturally from power metal to hard rock, incorporating the heavier branches of the alternative sound and focusing the creative process on the heritage of heavy music’s cornerstones.",
        "Over the years, mandatory landmarks such as Motörhead, Judas Priest and Accept have been updated in the vein of an increasingly personal and versatile sound. RAIN have therefore become the ideal band to open concerts of iconic artists (Paul Di’ Anno, Michael Schenker, Udo Dirkschneider and Yngwie Malmsteen), but also perfect festival animals, as clearly stated by the amazing performances at the Metal Camp in 2005 and at Metalitalia Festival of 2019 (with Slayer, Anthrax, Children of Bodom, Gotthard, Hardcore Superstar and Phil Campbell).",
        "An artistic path wide open to groove metal and street/glam rock contaminations since the album Bigditch 4707 (1998, Eternal Shadows Records), which RAIN developed even better in the follow-up Headshaker (2002, Deadsun Records) and in the modern classic Dad Is Dead (2008, Aural Music). The European and American tours, supporting respectively Blaze Bayley and the legendary W.A.S.P., become the obvious consequence of this growth.",
        "The album Mexican Way (2013, Aural Music) satisfied the need to experiment with acoustic sounds, paving the way for RAIN‘s participation in Pistoia Blues 2015 (with The Darkness and Black Label Society). That was just an episode, anyway, because the call of heavy music is too wild and invigorates the celebrated Spacepirates (2016, Aural Music), as always supported by intense Italian and European tours with Jeff Scott Soto’s band.",
        "Along the production of the highly anticipated new album, in 2017 the latest RAIN line-up released the single Good Morning Texas (featuring Alessandro Del Vecchio and the American producer Beau Hill) and the cover of Disperato Erotico Stomp by fellow citizen Lucio Dalla, departing immediately for a new European tour again with the masters W.A.S.P.",
        "The recent 10th anniversary reissue of Dad Is Dead, featuring the bonus disc Live In Russi, contributed to point the future stylistic direction.",
        "During 2019 and 2020 the band worked hard on a bunch of new songs, along with the pre-production and mix of Giuseppe “Dualized” Bassi (Fear Factory and more), who gave a new and fresh boost to the sound and arrangements, insisting even more on modern and groovy solutions, which however will not jeopardize their bloody and down-to-earth trademark.",
        "In October 2021 RAIN released Come back A-Live, the first book ever done by the band, published by Arcana Edizioni and based on the on-the-road 2010 U.S.A. tour experience with W.A.S.P., written by Dave Tonioni (who took part in that tour as merchandiser, photographer, tour manager and much more) and highly acclaimed by the Italian press.",
        "Simultaneously with the book’s release, RAIN published a brand new single as a logical soundtrack, named Come back A-Live.",
        "For a band already used to get acclaimed live, the upcoming album A New Tomorrow, scheduled for release in late 2022, represents a great challenge especially on a creative level. If RAIN have always proved capable of igniting the stages of half the world, this time they have your stereo system in their sights. So, you better be ready."
      ],
      lineup: [
        "Maurizio “Evil Mala” Malaguti – vocals",
        "Freddy “V” Veratti – lead guitar – backing vocals",
        "Alessio “Amos” Amorati – rhythm guitar – backing vocals",
        "Gabry “The King” Ravaglia – bass",
        "Andrew Gunner – drums"
      ],
      discography: [
        {
          heading: "Discografia",
          items: [
            "1984 “Bad Situation” Self producted (Ep)",
            "1986 “Rain is Coming” Self producted (Ep)",
            "1990 “Ten Years After” Sisma records",
            "1995 “Red Revolution” Self producted",
            "1998 “Bigditch 4707” Eternal shadows",
            "2002 “Headshaker” – Deadsun / Self",
            "2008 “Dad is Dead” – Aural Music / Audioglobe",
            "2011 “XXX” – Aural Music / Audioglobe",
            "2013 “Mexican Way” – Aural Music / Audioglobe",
            "2016 “Spacepirates” – Aural Music",
            "2017 “Disperato Erotico Stomp” – 7 inches vynil – Cimbarecord",
            "2018 “Dad is Dead” 10th Anniversary Edition – Aural Music"
          ]
        },
        {
          heading: "DVD",
          items: [
            "DVD 2010 “Rain come back aLive” Lm records/Crotalo, which includes the 01/05/2010 show in Russi (RA), and a 2010 U.S.A. tour report supporting W.A.S.P."
          ]
        },
        {
          heading: "Libri",
          items: [
            "2021 “Come Back A-Live” – Arcana Edizioni"
          ]
        }
      ],
      links: {
        facebook: "https://www.facebook.com/rainbanditaly",
        instagram: "https://www.instagram.com/rain_band_italy",
        youtube: "https://www.youtube.com/raincrashtube",
        spotify: "https://open.spotify.com/artist/5TRVLPPCKjLrdOK6z9gzBO",
        apple: "https://music.apple.com/it/artist/rain/4898614"
      }
    },
    {
      id: "venere",
      name: "Venere",
      catalog: "",
      genre: "Cantautorato",
      image: "./assets/artists/venere.webp",
      shortBio:
        "Cantautrice bolognese classe 2004. Chitarra, basso, pianoforte e scrittura intima tra pop e cantautorato.",
      fullBio: [
        "Venere, cantautrice bolognese, generazione Z, precisamente anno 2004.",
        "Fin da piccola ha avuto un’attrazione per l’arte, in particolare per la musica cominciando a suonare chitarra, basso e pianoforte per poi concentrarsi specialmente sul canto e sulla scrittura.",
        "Il 2 ottobre 2022, a soli diciotto anni, pubblica il suo primo singolo “abbraccio eterno”, prima canzone di un futuro disco, la cui presentazione si terrà al teatro Dehon di Bologna, domenica 2 ottobre."
      ],
      lineup: [],
      links: {
        instagram: "https://www.instagram.com/stosuvenere/",
        tiktok: "https://www.tiktok.com/@stosuvenere"
      }
    }
  ],

  contact: {
    // Incolla qui l'Access Key gratuita ricevuta da https://web3forms.com per info@bologninadischi.it
    web3formsAccessKey: "58e571b7-e9ec-410c-a406-d8c77d62ab9d",
    infoEmail: "info@bologninadischi.it",
    headline: "Scrivici o mandaci la tua musica.",
    intro:
      "Compila il form qui sotto per informazioni, stampa, booking, collaborazioni o per proporci il tuo progetto. Rispondiamo direttamente dall'indirizzo info@bologninadischi.it.",
    demoGuidelines: [
      "Accettiamo sia link in streaming (SoundCloud, Bandcamp) sia file MP3 o WAV tramite link da scaricare (Google Drive, Dropbox, WeTransfer, ecc.).",
      "Incolla il link direttamente nel campo Messaggio del form qui accanto oppure invialo a info@bologninadischi.it.",
      "Presentati in poche righe: città, formazione, genere e link ai tuoi social o uscite precedenti.",
      "Ascoltiamo tutto con attenzione e ti rispondiamo appena possibile."
    ],
    location: "Quartiere Bolognina · 40128 Bologna, Italia"
  }
};
