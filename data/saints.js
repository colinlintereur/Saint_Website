/**
 * Sanctorum Catalog — Initial 25-Entry Structured Dataset
 * 22 Canonized Saints + 3 Blesseds (Modern Roman Calendar, Dual Historical/Modern Place Naming + Primary Texts)
 */
window.SAINT_CATALOG_DATA = {
  "metadata": {
    "catalogName": "Sanctorum",
    "version": "0.1.0-prototype",
    "totalEntries": 25,
    "statusValues": [
      "Saint",
      "Blessed",
      "Venerable",
      "Servant of God"
    ],
    "calendars": [
      "General Roman Calendar",
      "Roman Martyrology / Proper"
    ],
    "sourceTiers": [
      "Magisterial",
      "Liturgical Official",
      "Patristic / Primary",
      "Scholarly Reference"
    ],
    "locationPrecisionValues": [
      "shrine",
      "city",
      "region"
    ]
  },
  "saints": [
    {
      "id": "peter",
      "name": "St. Peter the Apostle",
      "birthName": "Simon bar Jonah",
      "latinOrTraditionalTitle": "Prince of the Apostles",
      "status": "Saint",
      "century": 1,
      "eraLabel": "1st c.",
      "stateInLife": "Apostle & First Pope",
      "religiousOrder": null,
      "isMartyr": true,
      "martyrdomNote": "Executed in Rome during the Neronian persecution (c. 64–68 AD).",
      "ecclesialTitles": [
        "Apostle",
        "First Pope"
      ],
      "dates": {
        "birth": {
          "display": "c. 1st c. BC (Bethsaida)",
          "sortYear": -1,
          "precision": "century"
        },
        "death": {
          "display": "c. AD 64–68",
          "sortYear": 64,
          "monthDay": "06-29",
          "precision": "circa"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "A Galilean fisherman from Bethsaida whom Jesus renamed Kephas (Peter), he led the early Jerusalem community and ministered in Antioch before reaching Rome.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        },
        {
          "text": "First-century witness (1 Clement 5) and Vatican Necropolis excavations under St. Peter's Basilica anchor his martyrdom and venerated tomb on the Vatican Hill.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Early Christian tradition recorded by Origen and Tertullian holds that Peter requested to be crucified upside down because he felt unworthy to die in the same manner as Christ.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 6,
          "day": 29,
          "displayDate": "Jun 29",
          "calendar": "General Roman Calendar",
          "rank": "Solemnity",
          "color": "Red",
          "note": "Joint Solemnity with St. Paul the Apostle"
        },
        {
          "month": 2,
          "day": 22,
          "displayDate": "Feb 22",
          "calendar": "General Roman Calendar",
          "rank": "Feast",
          "color": "White",
          "note": "Chair of St. Peter, Apostle"
        },
        {
          "month": 11,
          "day": 18,
          "displayDate": "Nov 18",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Dedication of the Basilicas of Sts. Peter and Paul, Apostles"
        }
      ],
      "locations": [
        {
          "id": "peter-bethsaida",
          "type": "birth",
          "place": "Bethsaida Julias, Tetrarchy of Galilee",
          "historicalPlace": "Bethsaida Julias, Tetrarchy of Galilee",
          "modernPlace": "et-Tell (Bethsaida), Sea of Galilee",
          "locationPrecision": "city",
          "modernCountry": "Israel / Palestine",
          "lat": 32.9102,
          "lng": 35.6305,
          "years": "1st c.",
          "importance": "major",
          "summary": "Home town on the Sea of Galilee where Simon and his brother Andrew worked as fishermen."
        },
        {
          "id": "peter-jerusalem",
          "type": "ministry",
          "place": "Hierosolyma (Jerusalem), Roman Judaea",
          "historicalPlace": "Hierosolyma (Jerusalem), Roman Judaea",
          "modernPlace": "Old City, Jerusalem",
          "locationPrecision": "city",
          "modernCountry": "Israel / Palestine",
          "lat": 31.7767,
          "lng": 35.2345,
          "years": "c. 30–49",
          "importance": "primary",
          "summary": "Spokesman of the Twelve at Pentecost and pillar of the Council of Jerusalem."
        },
        {
          "id": "peter-antioch",
          "type": "ministry",
          "place": "Antioch on the Orontes, Roman Syria",
          "historicalPlace": "Antioch on the Orontes, Roman Syria",
          "modernPlace": "Antakya, Hatay, Turkey",
          "locationPrecision": "city",
          "modernCountry": "Turkey",
          "lat": 36.2021,
          "lng": 36.1604,
          "years": "c. 40s",
          "importance": "notable",
          "summary": "Early Gentile-Jewish church center where Peter exercised pastoral leadership."
        },
        {
          "id": "peter-rome",
          "type": "death",
          "place": "Ager Vaticanus (Circus of Nero), Imperial Rome",
          "historicalPlace": "Ager Vaticanus (Circus of Nero), Imperial Rome",
          "modernPlace": "St. Peter's Basilica, Vatican City",
          "locationPrecision": "shrine",
          "modernCountry": "Vatican City",
          "lat": 41.9022,
          "lng": 12.4539,
          "years": "c. 64–68",
          "importance": "primary",
          "summary": "Site of martyrdom near Nero's Circus and burial beneath the high altar of St. Peter's Basilica."
        }
      ],
      "patronages": {
        "places": [
          "Rome",
          "Universal Church"
        ],
        "professions": [
          "Fishermen",
          "Locksmiths",
          "Popes",
          "Shipbuilders"
        ],
        "causes": [
          "Longevity",
          "Papal Unity"
        ]
      },
      "symbols": [
        "Crossed keys (gold & silver)",
        "Inverted cross",
        "Rooster",
        "Fishing net"
      ],
      "associations": [
        {
          "targetId": "paul",
          "targetName": "St. Paul the Apostle",
          "relationType": "Co-founder of Roman Church",
          "note": "Debated Gentile observance at Antioch and jointly venerated in Rome on June 29."
        },
        {
          "targetId": "john-paul-ii",
          "targetName": "St. John Paul II",
          "relationType": "Successor in Petrine Office",
          "note": "264th Pope occupying the See of Peter in Rome."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Catechism of the Catholic Church (§551–553, §880–881)",
          "authorOrBody": "Holy See / Magisterium",
          "year": "1992",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
          "supports": [
            "Petrine primacy",
            "Keys of the Kingdom",
            "Apostolic succession"
          ],
          "whyUsed": "Authoritative magisterial synthesis of Peter's scriptural commission and ongoing role in Catholic ecclesiology."
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Jun 29 & Feb 22)",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Martyrdom in Rome",
            "Feast days"
          ],
          "whyUsed": "Official liturgical witness to the Roman martyrdom and dual feasts of St. Peter.",
          "url": "https://archive.org/details/MartyrologiumRomanum2004"
        },
        {
          "id": "S3",
          "title": "First Epistle of Clement (Ch. 5) & Eusebius, Ecclesiastical History II.25",
          "authorOrBody": "St. Clement of Rome / Eusebius of Caesarea",
          "year": "c. 96 / c. 324",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Roman martyrdom",
            "Vatican tropaion",
            "Inverted crucifixion tradition"
          ],
          "whyUsed": "Earliest sub-apostolic and fourth-century witnesses linking Peter's death to Nero's Rome and early tradition.",
          "url": "https://www.newadvent.org/fathers/1010.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Sermon on the Feast of Sts. Peter and Paul (Sermo 82)",
          "context": "Liturgy of the Hours · Jun 29 Second Reading (St. Leo the Great)",
          "incipit": "Out of the whole world one man, Peter, is chosen to preside over the calling of all nations and all the Apostles.",
          "url": "https://www.newadvent.org/fathers/360382.htm"
        },
        {
          "type": "Primary Writing",
          "title": "First & Second Epistles of Peter",
          "context": "New Testament Canonical Letters · c. AD 60–64",
          "incipit": "Come to him, a living stone, rejected by human beings but chosen and precious in the sight of God.",
          "url": "https://bible.usccb.org/bible/1peter/1"
        }
      ]
    },
    {
      "id": "paul",
      "name": "St. Paul the Apostle",
      "birthName": "Saul of Tarsus",
      "latinOrTraditionalTitle": "Apostle to the Gentiles",
      "status": "Saint",
      "century": 1,
      "eraLabel": "1st c.",
      "stateInLife": "Apostle",
      "religiousOrder": null,
      "isMartyr": true,
      "martyrdomNote": "Beheaded outside Rome along the Via Ostiensis under Emperor Nero (c. 64–67 AD).",
      "ecclesialTitles": [
        "Apostle"
      ],
      "dates": {
        "birth": {
          "display": "c. AD 5 (Tarsus)",
          "sortYear": 5,
          "precision": "circa"
        },
        "death": {
          "display": "c. AD 64–67",
          "sortYear": 65,
          "monthDay": "06-29",
          "precision": "circa"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "Born a Roman citizen and Pharisaic scholar in Tarsus, Paul converted after encountering the risen Christ near Damascus and authored foundational New Testament epistles across three Mediterranean missionary journeys.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Brought to Rome for trial, he was executed outside the city walls and buried along the Via Ostiensis, where archaeological probes under St. Paul Outside the Walls confirmed an ancient first-century marble sarcophagus shrine.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Roman pious tradition at Tre Fontane recounts that when Paul was beheaded, his head bounced three times, causing three springs of water to erupt from the ground.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 6,
          "day": 29,
          "displayDate": "Jun 29",
          "calendar": "General Roman Calendar",
          "rank": "Solemnity",
          "color": "Red",
          "note": "Joint Solemnity with St. Peter"
        },
        {
          "month": 1,
          "day": 25,
          "displayDate": "Jan 25",
          "calendar": "General Roman Calendar",
          "rank": "Feast",
          "color": "White",
          "note": "Conversion of St. Paul the Apostle"
        },
        {
          "month": 11,
          "day": 18,
          "displayDate": "Nov 18",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Dedication of the Basilicas of Sts. Peter and Paul, Apostles"
        }
      ],
      "locations": [
        {
          "id": "paul-tarsus",
          "type": "birth",
          "place": "Tarsus, Roman Cilicia",
          "historicalPlace": "Tarsus, Roman Cilicia",
          "modernPlace": "Tarsus, Mersin, Turkey",
          "locationPrecision": "city",
          "modernCountry": "Turkey",
          "lat": 36.9165,
          "lng": 34.8951,
          "years": "c. 5",
          "importance": "major",
          "summary": "Cosmopolitan Hellenistic city where Paul was born into a Jewish family holding Roman citizenship."
        },
        {
          "id": "paul-damascus",
          "type": "ministry",
          "place": "Damascus, Roman Syria",
          "historicalPlace": "Damascus, Roman Syria",
          "modernPlace": "Damascus, Syria",
          "locationPrecision": "city",
          "modernCountry": "Syria",
          "lat": 33.5138,
          "lng": 36.2765,
          "years": "c. 34",
          "importance": "primary",
          "summary": "Road to Damascus conversion site and place of his baptism by Ananias."
        },
        {
          "id": "paul-corinth",
          "type": "ministry",
          "place": "Colonia Laus Iulia Corinthiensis, Roman Achaea",
          "historicalPlace": "Colonia Laus Iulia Corinthiensis, Roman Achaea",
          "modernPlace": "Ancient Corinth, Peloponnese, Greece",
          "locationPrecision": "city",
          "modernCountry": "Greece",
          "lat": 37.9062,
          "lng": 22.8789,
          "years": "c. 50–52",
          "importance": "major",
          "summary": "Major Mediterranean mission hub where Paul founded a church and wrote letters to Thessalonica and Rome."
        },
        {
          "id": "paul-rome",
          "type": "death",
          "place": "Via Ostiensis (Aquae Salviae), Imperial Rome",
          "historicalPlace": "Via Ostiensis (Aquae Salviae), Imperial Rome",
          "modernPlace": "Basilica of St. Paul Outside the Walls, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.8587,
          "lng": 12.4767,
          "years": "c. 64–67",
          "importance": "primary",
          "summary": "Martyrdom site near Tre Fontane and burial beneath the Basilica of St. Paul Outside the Walls."
        }
      ],
      "patronages": {
        "places": [
          "Malta",
          "Rome",
          "Greece"
        ],
        "professions": [
          "Theologians",
          "Missionaries",
          "Writers",
          "Tentmakers"
        ],
        "causes": [
          "Evangelization",
          "Christian Unity"
        ]
      },
      "symbols": [
        "Double-edged sword",
        "Open epistle / scroll",
        "Horse"
      ],
      "associations": [
        {
          "targetId": "peter",
          "targetName": "St. Peter the Apostle",
          "relationType": "Apostolic Co-Founder",
          "note": "Shared Apostolic leadership and dual Roman martyrdom."
        },
        {
          "targetId": "augustine",
          "targetName": "St. Augustine of Hippo",
          "relationType": "Theological Influence",
          "note": "Reading Paul's Epistle to the Romans 13 triggered Augustine's 386 conversion in Milan."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "General Audiences on St. Paul (Pauline Year 2008–2009)",
          "authorOrBody": "Pope Benedict XVI",
          "year": "2008–2009",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2008.index.html",
          "supports": [
            "Conversion theology",
            "Missionary letters",
            "Pauline ecclesiology"
          ],
          "whyUsed": "Magisterial catechesis summarizing Paul's historical mission and enduring doctrine."
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Jan 25 & Jun 29)",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Via Ostiensis burial",
            "Feast calendar"
          ],
          "whyUsed": "Official liturgical specification of Paul's Roman martyrdom and Conversion feast.",
          "url": "https://archive.org/details/MartyrologiumRomanum2004"
        },
        {
          "id": "S3",
          "title": "Acts of Paul & Vatican Archaeological Reports on Via Ostiensis",
          "authorOrBody": "Early Christian Acts / Pontifical Institute",
          "year": "2nd c. / 2006",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Tre Fontane springs tradition",
            "Sarcophagus excavations"
          ],
          "whyUsed": "Distinguishes late second-century pious legend from modern archaeological tomb findings.",
          "url": "https://www.newadvent.org/fathers/0816.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Homily in Praise of St. Paul (De laudibus sancti Pauli 4)",
          "context": "Liturgy of the Hours · Jun 29 / Jan 25 Reading (St. John Chrysostom)",
          "incipit": "Paul's heart was large enough to embrace the entire world, burning always with the charity of Christ.",
          "url": "https://www.newadvent.org/fathers/2200.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Epistle to the Romans",
          "context": "New Testament Letter · c. AD 57 (Corinth)",
          "incipit": "Neither death, nor life, nor angels, nor principalities will be able to separate us from the love of God.",
          "url": "https://bible.usccb.org/bible/romans/8"
        }
      ]
    },
    {
      "id": "lawrence",
      "name": "St. Lawrence of Rome",
      "birthName": "Laurentius",
      "latinOrTraditionalTitle": "Archdeacon of Rome",
      "status": "Saint",
      "century": 3,
      "eraLabel": "3rd c.",
      "stateInLife": "Deacon",
      "religiousOrder": null,
      "isMartyr": true,
      "martyrdomNote": "Martyred in Rome during Emperor Valerian's persecution on August 10, 258.",
      "ecclesialTitles": [
        "Archdeacon",
        "Roman Martyr"
      ],
      "dates": {
        "birth": {
          "display": "c. 225 (Huesca)",
          "sortYear": 225,
          "precision": "circa"
        },
        "death": {
          "display": "Aug 10, 258",
          "sortYear": 258,
          "monthDay": "08-10",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "Serving as one of the seven deacons of Rome under Pope Sixtus II, Lawrence managed Church alms and was executed four days after the Pope during Emperor Valerian's 258 edict.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "His tomb along the Via Tiburtina (San Lorenzo fuori le Mura) quickly became one of the most venerated martyr shrines of early Christian Rome.",
          "sourceRefs": [
            "S2"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Fourth-century accounts by St. Ambrose and Prudentius recount that Lawrence presented Rome's poor as the Church's true treasures and jested while roasted on an iron gridiron: 'Turn me over, I am done on this side.'",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 8,
          "day": 10,
          "displayDate": "Aug 10",
          "calendar": "General Roman Calendar",
          "rank": "Feast",
          "color": "Red",
          "note": "Universal Feast of St. Lawrence, Deacon & Martyr"
        }
      ],
      "locations": [
        {
          "id": "lawrence-huesca",
          "type": "birth",
          "place": "Osca, Hispania Tarraconensis",
          "historicalPlace": "Osca, Hispania Tarraconensis",
          "modernPlace": "Huesca, Aragon, Spain",
          "locationPrecision": "city",
          "modernCountry": "Spain",
          "lat": 42.1401,
          "lng": -0.4089,
          "years": "c. 225",
          "importance": "notable",
          "summary": "Traditional Iberian birthplace before he entered service in Rome."
        },
        {
          "id": "lawrence-rome",
          "type": "death",
          "place": "Agro Verano, Imperial Rome",
          "historicalPlace": "Agro Verano, Imperial Rome",
          "modernPlace": "Basilica of San Lorenzo fuori le Mura, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.9029,
          "lng": 12.5206,
          "years": "258",
          "importance": "primary",
          "summary": "Place of his diaconal ministry, execution under Valerian, and basilica burial tomb."
        }
      ],
      "patronages": {
        "places": [
          "Rome",
          "Huesca",
          "Sri Lanka"
        ],
        "professions": [
          "Deacons",
          "Cooks",
          "Chefs",
          "Librarians",
          "Comedians"
        ],
        "causes": [
          "The Poor",
          "Firefighters"
        ]
      },
      "symbols": [
        "Iron gridiron",
        "Deacon's dalmatic",
        "Coin purse",
        "Martyr's palm"
      ],
      "associations": [
        {
          "targetId": "ambrose",
          "targetName": "St. Ambrose of Milan",
          "relationType": "Early Hagiographical Witness",
          "note": "Ambrose preserved the earliest surviving narrative of Lawrence's trial and witness in De Officiis."
        },
        {
          "targetId": "francis-assisi",
          "targetName": "St. Francis of Assisi",
          "relationType": "Order Tradition",
          "note": "Both held diaconal ordination and embodied radical solidarity with the urban poor."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Roman Canon (Eucharistic Prayer I) & Roman Martyrology (Aug 10)",
          "authorOrBody": "Holy See / Liturgical Tradition",
          "year": "4th c. / 2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Date of martyrdom",
            "Commemoration in the Roman Canon"
          ],
          "whyUsed": "Naming Lawrence daily in the Roman Canon demonstrates his singular liturgical rank in Rome.",
          "url": "https://www.newadvent.org/cathen/03255c.htm"
        },
        {
          "id": "S2",
          "title": "Depositio Martyrum (Chronography of 354)",
          "authorOrBody": "Roman Church Calendar",
          "year": "354",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Historical burial on Via Tiburtina",
            "August 10 date"
          ],
          "whyUsed": "Oldest extant Roman liturgical calendar verifying his 3rd-century burial location and feast date.",
          "url": "https://www.tertullian.org/fathers/chronography_of_354_12.htm"
        },
        {
          "id": "S3",
          "title": "De Officiis Ministrorum (I.41) & Peristephanon II",
          "authorOrBody": "St. Ambrose of Milan / Prudentius",
          "year": "c. 388 / c. 400",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Gridiron account",
            "Treating the poor as Church treasure"
          ],
          "whyUsed": "Primary patristic source for the famous traditions surrounding Lawrence's martyrdom.",
          "url": "https://www.newadvent.org/fathers/3401.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Sermon on St. Lawrence (Sermo 302)",
          "context": "Liturgy of the Hours · Aug 10 Second Reading (St. Augustine)",
          "incipit": "In that flame Lawrence loved Christ intensely, conquering the fire without by the stronger fire within.",
          "url": "https://www.newadvent.org/fathers/1603.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Peristephanon, Hymn II (To Lawrence the Martyr)",
          "context": "Early Christian Latin Poetry · Prudentius (c. 400)",
          "incipit": "Bring forward your sick and poor; behold the eternal gold and living vessels of Christ's Church.",
          "url": "https://www.newadvent.org/cathen/09089a.htm"
        }
      ]
    },
    {
      "id": "nicholas",
      "name": "St. Nicholas of Myra",
      "birthName": "Nikolaos",
      "latinOrTraditionalTitle": "Wonderworker of Myra",
      "status": "Saint",
      "century": 4,
      "eraLabel": "4th c.",
      "stateInLife": "Bishop",
      "religiousOrder": null,
      "isMartyr": false,
      "ecclesialTitles": [
        "Bishop",
        "Confessor"
      ],
      "dates": {
        "birth": {
          "display": "c. 270 (Patara)",
          "sortYear": 270,
          "precision": "circa"
        },
        "death": {
          "display": "Dec 6, c. 343",
          "sortYear": 343,
          "monthDay": "12-06",
          "precision": "circa"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "Greek Christian bishop of Myra in Lycia (modern Turkey) during the fourth century who endured imprisonment under Diocletian before witnessing the growth of Nicene Christianity.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "In 1087, merchants from Bari translated the bulk of his relics from Myra to the Basilica di San Nicola in southern Italy, fueling massive Western devotion.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Beloved traditions credit Nicholas with secretly tossing gold coins through a window to rescue three daughters from poverty and allegedly slapping Arius at the Council of Nicaea.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 12,
          "day": 6,
          "displayDate": "Dec 6",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "St. Nicholas, Bishop"
        }
      ],
      "locations": [
        {
          "id": "nicholas-patara",
          "type": "birth",
          "place": "Patara, Roman Lycia",
          "historicalPlace": "Patara, Roman Lycia",
          "modernPlace": "Gelemiş (Patara), Antalya, Turkey",
          "locationPrecision": "city",
          "modernCountry": "Turkey",
          "lat": 36.2603,
          "lng": 29.3144,
          "years": "c. 270",
          "importance": "notable",
          "summary": "Coastal Lycian port city recorded as his birthplace."
        },
        {
          "id": "nicholas-myra",
          "type": "ministry",
          "place": "Myra, Roman Lycia",
          "historicalPlace": "Myra, Roman Lycia",
          "modernPlace": "Demre, Antalya, Turkey",
          "locationPrecision": "city",
          "modernCountry": "Turkey",
          "lat": 36.2449,
          "lng": 29.9854,
          "years": "c. 300–343",
          "importance": "primary",
          "summary": "Episcopal see where Nicholas governed, died, and lay entombed until 1087."
        },
        {
          "id": "nicholas-bari",
          "type": "relics",
          "place": "Barium, Norman Duchy of Apulia",
          "historicalPlace": "Barium, Norman Duchy of Apulia",
          "modernPlace": "Basilica di San Nicola, Bari, Apulia, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.1303,
          "lng": 16.8703,
          "years": "1087–present",
          "importance": "primary",
          "summary": "Major European pilgrimage shrine holding his translated relics since May 1087."
        }
      ],
      "patronages": {
        "places": [
          "Bari",
          "Russia",
          "Greece",
          "Lorraine"
        ],
        "professions": [
          "Sailors",
          "Merchants",
          "Pawnbrokers",
          "Unmarried Women"
        ],
        "causes": [
          "Children",
          "Prisoners",
          "Falsely Accused"
        ]
      },
      "symbols": [
        "Three gold balls / bags",
        "Bishop's crosier",
        "Anchor",
        "Ship"
      ],
      "associations": [
        {
          "targetId": "ambrose",
          "targetName": "St. Ambrose of Milan",
          "relationType": "Fourth-Century Nicene Episcopate",
          "note": "Both fourth-century bishops defended Nicene orthodoxy and civic charity."
        },
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Relics Shrine Proximity",
          "note": "Bari and nearby Fossanova anchored Southern Italian medieval pilgrimage networks."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Apostolic Visit Address at Basilica of San Nicola, Bari",
          "authorOrBody": "Pope Francis / Holy See",
          "year": "2018",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/francesco/en/speeches/2018/july/documents/papa-francesco_20180707_bari-ecumenismo.html",
          "supports": [
            "Ecumenical bridge between East and West",
            "Bari relics significance"
          ],
          "whyUsed": "Recent papal reflection on Nicholas's enduring significance for Catholic-Orthodox unity."
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Dec 6)",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Episcopate at Myra",
            "Charity toward the needy"
          ],
          "whyUsed": "Concise official liturgical entry distinguishing confirmed episcopal ministry from later folklore.",
          "url": "https://archive.org/details/MartyrologiumRomanum2004"
        },
        {
          "id": "S3",
          "title": "The Saint Nicholas Center — Historical Sources Survey",
          "authorOrBody": "Academic & Patristic Compilation (ed. Charles W. Jones)",
          "year": "1978 / 2023",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "url": "https://www.stnicholascenter.org/",
          "supports": [
            "Three daughters tradition",
            "1087 Bari translation",
            "Nicaea legend analysis"
          ],
          "whyUsed": "Transparent historical criticism separating 4th-century attestations from medieval hagiographical expansions."
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Praise of St. Nicholas of Myra",
          "context": "Liturgy of the Hours · Dec 6 Second Reading (Liturgical Tradition)",
          "incipit": "A rule of faith and an image of gentleness, Nicholas showed himself a watchful shepherd over the flock at Myra.",
          "url": "https://universalis.com/L/0/readings.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Ecumenical Discourse at Basilica of San Nicola, Bari",
          "context": "Papal Witness Address · Pope Francis (2018)",
          "incipit": "Before the relics of St. Nicholas, East and West rediscover a common path of reconciliation and prayer.",
          "url": "https://www.vatican.va/content/francesco/en/speeches/2018/july/documents/papa-francesco_20180707_bari-ecumenismo.html"
        }
      ]
    },
    {
      "id": "monica",
      "name": "St. Monica",
      "birthName": "Monica of Tagaste",
      "latinOrTraditionalTitle": "Model of Christian Mothers",
      "status": "Saint",
      "century": 4,
      "eraLabel": "4th c.",
      "stateInLife": "Married Laywoman / Widow",
      "religiousOrder": null,
      "isMartyr": false,
      "ecclesialTitles": [
        "Matron"
      ],
      "dates": {
        "birth": {
          "display": "c. 331 (Tagaste)",
          "sortYear": 331,
          "precision": "circa"
        },
        "death": {
          "display": "May 387 (Ostia)",
          "sortYear": 387,
          "monthDay": "08-27",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "A North African Berber Christian married to the pagan official Patricius, Monica prayed for decades for her son Augustine's conversion and followed him to Milan.",
          "sourceRefs": [
            "S2"
          ]
        },
        {
          "text": "After Augustine's Easter 387 baptism by St. Ambrose, Monica fell ill at Ostia while preparing to sail home and was buried there before her relics moved to Rome in 1430.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Augustine records an unnamed bishop reassuring a weeping Monica that 'the child of so many tears could never perish,' inspiring centuries of maternal intercession.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 8,
          "day": 27,
          "displayDate": "Aug 27",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Placed one day before St. Augustine's feast (Aug 28)"
        }
      ],
      "locations": [
        {
          "id": "monica-tagaste",
          "type": "birth",
          "place": "Tagaste, Roman Numidia",
          "historicalPlace": "Tagaste, Roman Numidia",
          "modernPlace": "Souk Ahras, Algeria",
          "locationPrecision": "city",
          "modernCountry": "Algeria",
          "lat": 36.2864,
          "lng": 7.9511,
          "years": "331–383",
          "importance": "major",
          "summary": "Numidian town where Monica was born, married Patricius, and raised Augustine."
        },
        {
          "id": "monica-carthage",
          "type": "ministry",
          "place": "Carthago, Africa Proconsularis",
          "historicalPlace": "Carthago, Africa Proconsularis",
          "modernPlace": "Carthage (Tunis), Tunisia",
          "locationPrecision": "city",
          "modernCountry": "Tunisia",
          "lat": 36.8528,
          "lng": 10.3233,
          "years": "383",
          "importance": "notable",
          "summary": "Port where Augustine secretly sailed for Italy while Monica prayed in a shoreline chapel."
        },
        {
          "id": "monica-milan",
          "type": "ministry",
          "place": "Mediolanum, Western Roman Empire",
          "historicalPlace": "Mediolanum, Western Roman Empire",
          "modernPlace": "Milan, Lombardy, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 45.4642,
          "lng": 9.19,
          "years": "385–387",
          "importance": "primary",
          "summary": "Formed a close spiritual circle with Ambrose and witnessed Augustine's conversion and baptism."
        },
        {
          "id": "monica-ostia",
          "type": "death",
          "place": "Ostia Tiberina, Roman Italia",
          "historicalPlace": "Ostia Tiberina, Roman Italia",
          "modernPlace": "Ostia Antica (Rome), Lazio, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 41.7556,
          "lng": 12.2921,
          "years": "387",
          "importance": "primary",
          "summary": "Port of Rome where she shared a mystical vision with Augustine and died."
        },
        {
          "id": "monica-rome",
          "type": "relics",
          "place": "Campo Marzio, Papal Rome",
          "historicalPlace": "Campo Marzio, Papal Rome",
          "modernPlace": "Basilica of Sant'Agostino, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.9007,
          "lng": 12.4744,
          "years": "1430–present",
          "importance": "major",
          "summary": "Chapel housing her translated relics since the pontificate of Martin V."
        }
      ],
      "patronages": {
        "places": [
          "Santa Monica, CA"
        ],
        "professions": [
          "Mothers",
          "Wives",
          "Homemakers"
        ],
        "causes": [
          "Conversions",
          "Victims of Verbal Abuse",
          "Wayward Children"
        ]
      },
      "symbols": [
        "Tears / handkerchief",
        "Girdle of St. Augustine",
        "Book",
        "Cross"
      ],
      "associations": [
        {
          "targetId": "augustine",
          "targetName": "St. Augustine of Hippo",
          "relationType": "Mother & Son",
          "note": "Her decades of prayer and witness directly preceded his conversion in Milan."
        },
        {
          "targetId": "ambrose",
          "targetName": "St. Ambrose of Milan",
          "relationType": "Spiritual Father",
          "note": "Ambrose guided Monica's liturgical adaptation in Milan and baptized her son."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "General Audience on St. Monica (August 2008) & Roman Martyrology",
          "authorOrBody": "Holy See / Benedict XVI",
          "year": "2004 / 2008",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "Ostia death",
            "Aug 27 pairing with Augustine",
            "Vocation of Christian mothers"
          ],
          "whyUsed": "Magisterial and liturgical framing of Monica's lay vocation alongside her son's feast.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080827.html"
        },
        {
          "id": "S2",
          "title": "Confessions (Books III, V, VI, IX)",
          "authorOrBody": "St. Augustine of Hippo",
          "year": "c. 397–400",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Tagaste origins",
            "Milan days",
            "Ostia Vision",
            "Bishop's words"
          ],
          "whyUsed": "Unmatched firsthand eyewitness biography written by her son within a decade of her death.",
          "url": "https://www.newadvent.org/fathers/110109.htm"
        },
        {
          "id": "S3",
          "title": "Epigraphic Discovery at Ostia (Anicius Auchenius Bassus Epitaph)",
          "authorOrBody": "Pontifical Commission of Sacred Archaeology",
          "year": "1945",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Original burial site in Ostia"
          ],
          "whyUsed": "Twentieth-century marble fragment excavation confirming Monica's historic Ostian grave.",
          "url": "https://www.ostia-antica.org/dict/topics/christianity/aurea.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Confessions, Book IX: The Vision at Ostia",
          "context": "Liturgy of the Hours · Aug 27 Second Reading (St. Augustine)",
          "incipit": "Lay this body anywhere, and let nothing trouble you; only remember me at the altar of the Lord wherever you may be.",
          "url": "https://www.newadvent.org/fathers/110109.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Confessions, Book III (The Bishop's Consolation)",
          "context": "Patristic Witness · St. Augustine (c. 397)",
          "incipit": "Go your way and God bless you, for it is impossible that the son of these tears should perish.",
          "url": "https://www.newadvent.org/fathers/110103.htm"
        }
      ]
    },
    {
      "id": "ambrose",
      "name": "St. Ambrose of Milan",
      "birthName": "Aurelius Ambrosius",
      "latinOrTraditionalTitle": "Doctor of the Church",
      "status": "Saint",
      "century": 4,
      "eraLabel": "4th c.",
      "stateInLife": "Bishop",
      "religiousOrder": null,
      "isMartyr": false,
      "ecclesialTitles": [
        "Church Father",
        "Doctor of the Church",
        "Latin Doctor"
      ],
      "doctorYear": 1298,
      "dates": {
        "birth": {
          "display": "c. 340 (Trier)",
          "sortYear": 340,
          "precision": "circa"
        },
        "death": {
          "display": "Apr 4, 397",
          "sortYear": 397,
          "monthDay": "12-07",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "Serving as Roman imperial governor of Liguria and Emilia, Ambrose was acclaimed Bishop of Milan in 374 while still an unbaptized catechumen, going on to pioneer Latin hymnody and defend Nicene orthodoxy.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "He famously compelled Emperor Theodosius I to perform public penance after the 390 massacre of Thessalonica and baptized St. Augustine in 387.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Early biographical tradition by Paulinus of Milan tells of a swarm of bees landing on the infant Ambrose's lips without stinging, foretelling his 'honey-tongued' preaching.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 12,
          "day": 7,
          "displayDate": "Dec 7",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Anniversary of his episcopal ordination (374)"
        }
      ],
      "locations": [
        {
          "id": "ambrose-trier",
          "type": "birth",
          "place": "Augusta Treverorum, Gallia Belgica",
          "historicalPlace": "Augusta Treverorum, Gallia Belgica",
          "modernPlace": "Trier, Rhineland-Palatinate, Germany",
          "locationPrecision": "city",
          "modernCountry": "Germany",
          "lat": 49.7499,
          "lng": 6.6371,
          "years": "c. 340",
          "importance": "notable",
          "summary": "Gallic imperial capital where his father served as Praetorian Prefect."
        },
        {
          "id": "ambrose-milan",
          "type": "death",
          "place": "Basilica Martyrum, Mediolanum (Western Roman Empire)",
          "historicalPlace": "Basilica Martyrum, Mediolanum (Western Roman Empire)",
          "modernPlace": "Basilica di Sant'Ambrogio, Milan, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 45.4622,
          "lng": 9.1756,
          "years": "372–397",
          "importance": "primary",
          "summary": "Episcopal seat, liturgical center of the Ambrosian Rite, and burial basilica where his relics remain visible."
        }
      ],
      "patronages": {
        "places": [
          "Milan",
          "Lombardy"
        ],
        "professions": [
          "Beekeepers",
          "Candlemakers",
          "Bishops",
          "Students"
        ],
        "causes": [
          "Sacred Music",
          "Church Independence"
        ]
      },
      "symbols": [
        "Beehive",
        "Bishop's miter & crosier",
        "Scourge (discipline)",
        "Book"
      ],
      "associations": [
        {
          "targetId": "augustine",
          "targetName": "St. Augustine of Hippo",
          "relationType": "Mentor & Baptizer",
          "note": "Ambrose's allegorical preaching resolved Augustine's intellectual doubts and he baptized him at Easter 387."
        },
        {
          "targetId": "monica",
          "targetName": "St. Monica",
          "relationType": "Pastoral Counselor",
          "note": "Instructed Monica on Milanese fasting customs and consoled her vigil for Augustine."
        },
        {
          "targetId": "lawrence",
          "targetName": "St. Lawrence of Rome",
          "relationType": "Early Chronicler",
          "note": "Recorded the earliest Latin account of Lawrence's martyrdom."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "General Audience on St. Ambrose (Oct 24, 2007)",
          "authorOrBody": "Pope Benedict XVI",
          "year": "2007",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20071024.html",
          "supports": [
            "Sudden episcopal election",
            "Scriptural preaching",
            "Conversion of Augustine"
          ],
          "whyUsed": "Magisterial overview of Ambrose's patristic theology and pastoral courage."
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Dec 7) & Boniface VIII Doctor Decree",
          "authorOrBody": "Holy See",
          "year": "1298 / 2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "1298 Doctor of the Church title",
            "Dec 7 consecration feast"
          ],
          "whyUsed": "Documents his formal inclusion among the original four Latin Doctors of the Church.",
          "url": "https://archive.org/details/MartyrologiumRomanum2004"
        },
        {
          "id": "S3",
          "title": "Vita Sancti Ambrosii",
          "authorOrBody": "Paulinus of Milan",
          "year": "c. 422",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Thessalonica penance",
            "Infant bees tradition"
          ],
          "whyUsed": "Contemporary biography written by Ambrose's personal secretary at Augustine's request.",
          "url": "https://archive.org/details/vitasanctiambros00paul"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Letter to Constantius (Epistola 2)",
          "context": "Liturgy of the Hours · Dec 7 Second Reading (St. Ambrose)",
          "incipit": "Let your preaching be clear, plain, and full of grace, drawn from the living waters of Sacred Scripture.",
          "url": "https://www.newadvent.org/fathers/340902.htm"
        },
        {
          "type": "Primary Writing",
          "title": "De Officiis Ministrorum (On the Duties of the Clergy)",
          "context": "Patristic Moral Treatise · c. 388",
          "incipit": "No duty is more urgent than returning thanks, nor any beauty greater than justice tempered with mercy.",
          "url": "https://www.newadvent.org/fathers/3401.htm"
        }
      ]
    },
    {
      "id": "augustine",
      "name": "St. Augustine of Hippo",
      "birthName": "Aurelius Augustinus",
      "latinOrTraditionalTitle": "Doctor Gratiae (Doctor of Grace)",
      "status": "Saint",
      "century": 4,
      "eraLabel": "4th–5th c.",
      "stateInLife": "Bishop & Monastic Founder",
      "religiousOrder": {
        "code": "O.S.A.",
        "name": "Augustinian Tradition (Rule of St. Augustine)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Church Father",
        "Doctor of the Church",
        "Latin Doctor"
      ],
      "doctorYear": 1298,
      "dates": {
        "birth": {
          "display": "Nov 13, 354",
          "sortYear": 354,
          "precision": "exact"
        },
        "death": {
          "display": "Aug 28, 430",
          "sortYear": 430,
          "monthDay": "08-28",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "After years as a rhetorician and Manichaean hearer, Augustine converted in Milan in 386, later serving as Bishop of Hippo Regius where he authored Confessions, The City of God, and On the Trinity.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "His monastic Rule shaped later Augustinian and Dominican communities, and he died in 430 while Vandals besieged Hippo before his relics were moved to Pavia around 723.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Medieval tradition tells of Augustine walking along a seashore pondering the Trinity when he saw a child pouring the ocean into a small sand hole—illustrating the mystery's boundlessness.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 8,
          "day": 28,
          "displayDate": "Aug 28",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial of St. Augustine, Bishop & Doctor"
        }
      ],
      "locations": [
        {
          "id": "aug-tagaste",
          "type": "birth",
          "place": "Tagaste, Roman Numidia",
          "historicalPlace": "Tagaste, Roman Numidia",
          "modernPlace": "Souk Ahras, Algeria",
          "locationPrecision": "city",
          "modernCountry": "Algeria",
          "lat": 36.2864,
          "lng": 7.9511,
          "years": "354–370",
          "importance": "major",
          "summary": "Birthplace where he grew up and later founded his first lay monastic community."
        },
        {
          "id": "aug-carthage",
          "type": "ministry",
          "place": "Carthago, Africa Proconsularis",
          "historicalPlace": "Carthago, Africa Proconsularis",
          "modernPlace": "Carthage (Tunis), Tunisia",
          "locationPrecision": "city",
          "modernCountry": "Tunisia",
          "lat": 36.8528,
          "lng": 10.3233,
          "years": "371–383",
          "importance": "notable",
          "summary": "Rhetoric school center and scene of his early philosophical struggles and African synods."
        },
        {
          "id": "aug-milan",
          "type": "ministry",
          "place": "Mediolanum, Western Roman Empire",
          "historicalPlace": "Mediolanum, Western Roman Empire",
          "modernPlace": "Milan, Lombardy, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 45.4642,
          "lng": 9.19,
          "years": "384–387",
          "importance": "primary",
          "summary": "Site of his 'Tolle, lege' garden conversion and Easter 387 baptism by Ambrose."
        },
        {
          "id": "aug-hippo",
          "type": "death",
          "place": "Hippo Regius, Roman Numidia",
          "historicalPlace": "Hippo Regius, Roman Numidia",
          "modernPlace": "Annaba, Algeria",
          "locationPrecision": "city",
          "modernCountry": "Algeria",
          "lat": 36.8833,
          "lng": 7.75,
          "years": "391–430",
          "importance": "primary",
          "summary": "See where he served 35 years as bishop, composed his major treatises, and died during the Vandal siege."
        },
        {
          "id": "aug-pavia",
          "type": "relics",
          "place": "Ticinum (Pavia), Kingdom of the Lombards",
          "historicalPlace": "Ticinum (Pavia), Kingdom of the Lombards",
          "modernPlace": "San Pietro in Ciel d'Oro, Pavia, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 45.1886,
          "lng": 9.1538,
          "years": "c. 723–present",
          "importance": "major",
          "summary": "Lombard basilica housing his ornate marble Arca di Sant'Agostino reliquary."
        }
      ],
      "patronages": {
        "places": [
          "Hippo",
          "Pavia",
          "Bridgeport, CT"
        ],
        "professions": [
          "Theologians",
          "Printers",
          "Brewers",
          "Sore-Eye Sufferers"
        ],
        "causes": [
          "Seekers of Truth",
          "Conversion of Sinners"
        ]
      },
      "symbols": [
        "Flaming heart pierced by arrows",
        "Open book",
        "Eagle",
        "Seashell"
      ],
      "associations": [
        {
          "targetId": "monica",
          "targetName": "St. Monica",
          "relationType": "Mother",
          "note": "Documented her life and death deeply in Book IX of the Confessions."
        },
        {
          "targetId": "ambrose",
          "targetName": "St. Ambrose of Milan",
          "relationType": "Mentor & Baptizer",
          "note": "Baptized Augustine at Easter Vigil 387."
        },
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Intellectual Forebear",
          "note": "Aquinas cited Augustine more frequently than any other Church Father in the Summa Theologiae."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Augustinum Hipponensem (Apostolic Letter, 1600th Anniversary of Conversion)",
          "authorOrBody": "Pope St. John Paul II",
          "year": "1986",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1986/documents/hf_jp-ii_apl_26081986_augustinum-hipponensem.html",
          "supports": [
            "Theological legacy",
            "Doctor of Grace",
            "Rule of St. Augustine"
          ],
          "whyUsed": "Papal apostolic letter outlining Augustine's permanent doctrinal weight across Western theology."
        },
        {
          "id": "S2",
          "title": "Confessions & Vita Augustini",
          "authorOrBody": "St. Augustine / St. Possidius of Calama",
          "year": "c. 397 / c. 432",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Exact dates",
            "Milan conversion",
            "Death during Vandal siege"
          ],
          "whyUsed": "Primary autobiography paired with Possidius's eyewitness account of Augustine's final days.",
          "url": "https://www.tertullian.org/fathers/possidius_life_of_augustine_02_text.htm"
        },
        {
          "id": "S3",
          "title": "Augustine of Hippo: A Biography (2nd ed.)",
          "authorOrBody": "Peter Brown",
          "year": "2000",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Relics translation to Sardinia/Pavia",
            "Historical context of seashore legend"
          ],
          "whyUsed": "Standard scholarly reference clarifying late-antique historical chronology versus medieval legend.",
          "url": "https://archive.org/details/augustineofhippo00brow"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Confessions, Book X ('Late Have I Loved You')",
          "context": "Liturgy of the Hours · Aug 28 Second Reading (St. Augustine)",
          "incipit": "Late have I loved you, Beauty so ancient and so new; you were within, and I was outside.",
          "url": "https://www.newadvent.org/fathers/110110.htm"
        },
        {
          "type": "Primary Writing",
          "title": "The City of God (De Civitate Dei)",
          "context": "Apologetic Masterwork · 413–426",
          "incipit": "Two cities have been formed by two loves: the earthly by love of self, the heavenly by love of God.",
          "url": "https://www.newadvent.org/fathers/1201.htm"
        }
      ]
    },
    {
      "id": "benedict",
      "name": "St. Benedict of Nursia",
      "birthName": "Benedictus",
      "latinOrTraditionalTitle": "Father of Western Monasticism",
      "status": "Saint",
      "century": 6,
      "eraLabel": "5th–6th c.",
      "stateInLife": "Abbot & Monastic Founder",
      "religiousOrder": {
        "code": "O.S.B.",
        "name": "Order of Saint Benedict"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Abbot",
        "Patron of Europe"
      ],
      "dates": {
        "birth": {
          "display": "c. 480 (Nursia)",
          "sortYear": 480,
          "precision": "circa"
        },
        "death": {
          "display": "c. Mar 21, 547",
          "sortYear": 547,
          "monthDay": "07-11",
          "precision": "circa"
        },
        "beatification": null,
        "canonization": {
          "display": "Pre-Congregation",
          "year": null,
          "byPope": null,
          "mode": "Pre-Congregation"
        }
      },
      "historicalFacts": [
        {
          "text": "After living three years as a hermit at Subiaco, Benedict founded Monte Cassino around 529 and composed the Rule of St. Benedict balancing prayer and manual work (Ora et Labora).",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Proclaimed Patron of Europe by Pope St. Paul VI in 1964, his Rule remains the foundational text for Benedictine and Cistercian monasticism.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "St. Gregory the Great relates that a poisoned chalice shattered when Benedict made the Sign of the Cross over it, inspiring the famed St. Benedict Medal.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 7,
          "day": 11,
          "displayDate": "Jul 11",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial (Patron of Europe)"
        }
      ],
      "locations": [
        {
          "id": "benedict-nursia",
          "type": "birth",
          "place": "Nursia, Valeria (Late Antique Italia)",
          "historicalPlace": "Nursia, Valeria (Late Antique Italia)",
          "modernPlace": "Norcia, Umbria, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 42.7924,
          "lng": 13.0931,
          "years": "c. 480–495",
          "importance": "major",
          "summary": "Umbrian hill town where Benedict and his twin sister St. Scholastica were born."
        },
        {
          "id": "benedict-subiaco",
          "type": "ministry",
          "place": "Sublaqueum (Anio Valley), Ostrogothic Italy",
          "historicalPlace": "Sublaqueum (Anio Valley), Ostrogothic Italy",
          "modernPlace": "Sacro Speco Monastery, Subiaco, Lazio, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.9255,
          "lng": 13.1128,
          "years": "c. 500–529",
          "importance": "primary",
          "summary": "Cave retreat above the Anio valley where he lived as a hermit and founded twelve small monasteries."
        },
        {
          "id": "benedict-cassino",
          "type": "death",
          "place": "Casinum (Mons Casinus), Campania",
          "historicalPlace": "Casinum (Mons Casinus), Campania",
          "modernPlace": "Abbey of Monte Cassino, Cassino, Lazio, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.4903,
          "lng": 13.8139,
          "years": "c. 529–547",
          "importance": "primary",
          "summary": "Hilltop abbey where he authored his Rule, died standing in prayer, and shares a tomb with Scholastica."
        }
      ],
      "patronages": {
        "places": [
          "Europe",
          "Norcia"
        ],
        "professions": [
          "Monks",
          "Architects",
          "Speleologists",
          "Farmworkers"
        ],
        "causes": [
          "Protection against Poison",
          "Dying Persons",
          "Schoolchildren"
        ]
      },
      "symbols": [
        "Broken poisoned cup",
        "Raven with bread",
        "Rule book",
        "Abbot's crosier"
      ],
      "associations": [
        {
          "targetId": "hildegard",
          "targetName": "St. Hildegard of Bingen",
          "relationType": "Monastic Founder",
          "note": "Hildegard lived her entire monastic life under the Rule of St. Benedict."
        },
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Childhood Educator Order",
          "note": "Aquinas began his childhood education as a Benedictine oblate at Monte Cassino."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Pacis Nuntius (Apostolic Letter Proclaiming St. Benedict Patron of Europe)",
          "authorOrBody": "Pope St. Paul VI",
          "year": "1964",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/paul-vi/la/apost_letters/documents/hf_p-vi_apl_19641024_pacis-nuntius.html",
          "supports": [
            "Patron of Europe",
            "Monastic synthesis of cross, book, and plow"
          ],
          "whyUsed": "Magisterial rationale for relocating Benedict's universal celebration and elevating his European patronage."
        },
        {
          "id": "S2",
          "title": "Dialogues, Book II (Life of St. Benedict)",
          "authorOrBody": "Pope St. Gregory the Great",
          "year": "c. 593",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Subiaco cave",
            "Monte Cassino foundation",
            "Broken cup miracle"
          ],
          "whyUsed": "Sole sixth-century narrative source for Benedict's life, written within fifty years of his death.",
          "url": "https://www.newadvent.org/fathers/3505.htm"
        },
        {
          "id": "S3",
          "title": "The Rule of St. Benedict (RB 1980 Critical Edition)",
          "authorOrBody": "Timothy Fry, O.S.B. (ed.)",
          "year": "1981",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Authorship chronology",
            "Ora et Labora ethos",
            "Calendar shift Mar 21 vs Jul 11"
          ],
          "whyUsed": "Peer-reviewed monastic scholarship validating text history and feast-date variations.",
          "url": "https://litpress.org/Products/1220/RB-1980"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Dialogues, Book II (Life of St. Benedict)",
          "context": "Liturgy of the Hours · Jul 11 Second Reading (St. Gregory the Great)",
          "incipit": "He wrote a Rule for monks remarkable for its discernment and lucid in its language.",
          "url": "https://www.newadvent.org/fathers/3505.htm"
        },
        {
          "type": "Letters / Rule",
          "title": "Rule of St. Benedict (Prologue & Ch. 72)",
          "context": "Foundational Monastic Rule · c. 530–547",
          "incipit": "Listen carefully, my son, to the master's instructions, and prefer nothing whatever to the love of Christ.",
          "url": "https://christdesert.org/prayer/rule-of-st-benedict/"
        }
      ]
    },
    {
      "id": "hildegard",
      "name": "St. Hildegard of Bingen",
      "birthName": "Hildegard von Bermersheim",
      "latinOrTraditionalTitle": "Sibyl of the Rhine",
      "status": "Saint",
      "century": 12,
      "eraLabel": "12th c.",
      "stateInLife": "Abbess & Mystic",
      "religiousOrder": {
        "code": "O.S.B.",
        "name": "Order of Saint Benedict"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Benedictine Abbess"
      ],
      "doctorYear": 2012,
      "dates": {
        "birth": {
          "display": "1098 (Bermersheim)",
          "sortYear": 1098,
          "precision": "exact"
        },
        "death": {
          "display": "Sep 17, 1179",
          "sortYear": 1179,
          "monthDay": "09-17",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "May 10, 2012 (Equipollent)",
          "year": 2012,
          "byPope": "Pope Benedict XVI",
          "mode": "Equipollent"
        }
      },
      "historicalFacts": [
        {
          "text": "Benedictine abbess who founded Rupertsberg Abbey and produced Scivias, medical treatises, and over 70 liturgical chants with approval from Pope Eugene III.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        },
        {
          "text": "Though long venerated in Germany and listed in the Roman Martyrology, Pope Benedict XVI extended her cult universally by equipollent canonization in May 2012 and named her a Doctor of the Church five months later.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Monastic chroniclers describe Hildegard experiencing the 'Shade of the Living Light' from age three, while local Rhine tradition attributes protective healing to her Eibingen shrine.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 9,
          "day": 17,
          "displayDate": "Sep 17",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Inscribed in the General Roman Calendar by Pope Francis in 2021"
        }
      ],
      "locations": [
        {
          "id": "hild-bermersheim",
          "type": "birth",
          "place": "Bermersheim, Duchy of Franconia (Holy Roman Empire)",
          "historicalPlace": "Bermersheim, Duchy of Franconia (Holy Roman Empire)",
          "modernPlace": "Bermersheim vor der Höhe, Rhineland-Palatinate, Germany",
          "locationPrecision": "city",
          "modernCountry": "Germany",
          "lat": 49.7867,
          "lng": 8.0869,
          "years": "1098",
          "importance": "notable",
          "summary": "Rhenish village where she was born as the tenth child of a noble family."
        },
        {
          "id": "hild-disibodenberg",
          "type": "ministry",
          "place": "Mount Disibod Abbey, Archdiocese of Mainz",
          "historicalPlace": "Mount Disibod Abbey, Archdiocese of Mainz",
          "modernPlace": "Disibodenberg Abbey Ruins, Odernheim am Glan, Germany",
          "locationPrecision": "shrine",
          "modernCountry": "Germany",
          "lat": 49.7764,
          "lng": 7.7025,
          "years": "1112–1150",
          "importance": "major",
          "summary": "Monastery where she professed vows under Bl. Jutta and began composing Scivias."
        },
        {
          "id": "hild-bingen",
          "type": "death",
          "place": "Rupertsberg Abbey, Bingium, Archdiocese of Mainz",
          "historicalPlace": "Rupertsberg Abbey, Bingium, Archdiocese of Mainz",
          "modernPlace": "Bingen am Rhein, Rhineland-Palatinate, Germany",
          "locationPrecision": "shrine",
          "modernCountry": "Germany",
          "lat": 49.9681,
          "lng": 7.8936,
          "years": "1150–1179",
          "importance": "primary",
          "summary": "Independent women's abbey she founded along the Rhine and where she died."
        },
        {
          "id": "hild-eibingen",
          "type": "relics",
          "place": "Eibingen Priory, Electorate of Mainz",
          "historicalPlace": "Eibingen Priory, Electorate of Mainz",
          "modernPlace": "St. Hildegard Parish Shrine, Rüdesheim-Eibingen, Germany",
          "locationPrecision": "shrine",
          "modernCountry": "Germany",
          "lat": 49.9854,
          "lng": 7.9301,
          "years": "1632–present",
          "importance": "primary",
          "summary": "Houses the golden shrine preserving her relics after Rupertsberg's destruction."
        }
      ],
      "patronages": {
        "places": [
          "Rhineland",
          "Bingen"
        ],
        "professions": [
          "Musicians",
          "Writers",
          "Naturalists",
          "Botanists"
        ],
        "causes": [
          "Holistic Medicine",
          "Sacred Chant"
        ]
      },
      "symbols": [
        "Feather quill",
        "Mandorla / tongues of fire",
        "Harp / psaltery",
        "Abbess's crosier"
      ],
      "associations": [
        {
          "targetId": "benedict",
          "targetName": "St. Benedict of Nursia",
          "relationType": "Order Founder",
          "note": "Commentary on the Rule of St. Benedict formed part of her monastic teaching."
        },
        {
          "targetId": "catherine-siena",
          "targetName": "St. Catherine of Siena",
          "relationType": "Female Doctor Peer",
          "note": "Both women Doctors of the Church directly exhorted popes and clergy on Church reform."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Apostolic Letter Proclaiming St. Hildegard Doctor of the Universal Church",
          "authorOrBody": "Pope Benedict XVI",
          "year": "2012",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/benedict-xvi/en/apost_letters/documents/hf_ben-xvi_apl_20121007_ildegarda.html",
          "supports": [
            "Equipollent canonization (May 2012)",
            "Doctor title (Oct 2012)",
            "Orthodoxy of Scivias"
          ],
          "whyUsed": "Primary papal decree explaining why an equipollent canonization and Doctor proclamation were issued."
        },
        {
          "id": "S2",
          "title": "Decree Inscribing Hildegard in the General Roman Calendar",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2021",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Sep 17 Optional Memorial",
            "Universal liturgical status"
          ],
          "whyUsed": "Official liturgical decree elevating her September 17 memorial across the Roman Rite.",
          "url": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20210125_decreto-dottori-chiesa_en.html"
        },
        {
          "id": "S3",
          "title": "Vita Sanctae Hildegardis",
          "authorOrBody": "Gottfried of Disibodenberg & Theodoric of Echternach",
          "year": "c. 1185",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "1098–1179 chronology",
            "Childhood visionary accounts",
            "Abbey founding"
          ],
          "whyUsed": "Contemporary twelfth-century biography compiled partly from Hildegard's own autobiographical notes.",
          "url": "https://sourcebooks.fordham.edu/med/hildegarde.asp"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Scivias (Know the Ways of the Lord)",
          "context": "Liturgy of the Hours · Sep 17 Second Reading (St. Hildegard)",
          "incipit": "A fiery light of exceeding brilliance came from the open heaven and permeated my entire heart and mind.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/apost_letters/documents/hf_ben-xvi_apl_20121007_ildegarda.html"
        },
        {
          "type": "Primary Writing",
          "title": "Symphonia Armonie Celestium Revelationum",
          "context": "Liturgical Chants & Sequences · c. 1150",
          "incipit": "O viridissima virga, hail! In the wind of the saints you blossomed in bright splendor.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20100901.html"
        }
      ]
    },
    {
      "id": "francis-assisi",
      "name": "St. Francis of Assisi",
      "birthName": "Giovanni di Pietro di Bernardone",
      "latinOrTraditionalTitle": "Il Poverello",
      "status": "Saint",
      "century": 13,
      "eraLabel": "12th–13th c.",
      "stateInLife": "Deacon & Mendicant Founder",
      "religiousOrder": {
        "code": "O.F.M.",
        "name": "Order of Friars Minor (Franciscans)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Deacon",
        "Mendicant Founder"
      ],
      "dates": {
        "birth": {
          "display": "1181/1182 (Assisi)",
          "sortYear": 1181,
          "precision": "circa"
        },
        "death": {
          "display": "Oct 3, 1226",
          "sortYear": 1226,
          "monthDay": "10-04",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Jul 16, 1228",
          "year": 1228,
          "byPope": "Pope Gregory IX",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Renouncing his merchant father's wealth in 1206, Francis founded the Order of Friars Minor (approved orally by Innocent III in 1209), co-founded the Poor Clares, and preached peace to Sultan al-Kamil in Egypt in 1219.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "He received the stigmata on Mount La Verna in 1224 and was formally canonized by his former cardinal protector, Pope Gregory IX, less than two years after his death.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Franciscan lore recounts Francis taming a fierce wolf at Gubbio, preaching to birds near Bevagna, and staging the first living Nativity crèche at Greccio in 1223.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 10,
          "day": 4,
          "displayDate": "Oct 4",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial (Patron of Italy & Ecology)"
        }
      ],
      "locations": [
        {
          "id": "francis-assisi",
          "type": "birth",
          "place": "Commune of Assisi, Duchy of Spoleto",
          "historicalPlace": "Commune of Assisi, Duchy of Spoleto",
          "modernPlace": "Assisi & Santa Maria degli Angeli, Umbria, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 43.0707,
          "lng": 12.6196,
          "years": "1181–1226",
          "importance": "primary",
          "summary": "Birthplace, Portiuncula chapel, and death site at Santa Maria degli Angeli."
        },
        {
          "id": "francis-damietta",
          "type": "ministry",
          "place": "Dimyat (Damietta), Ayyubid Sultanate of Egypt",
          "historicalPlace": "Dimyat (Damietta), Ayyubid Sultanate of Egypt",
          "modernPlace": "Damietta, Nile Delta, Egypt",
          "locationPrecision": "city",
          "modernCountry": "Egypt",
          "lat": 31.4175,
          "lng": 31.8144,
          "years": "1219",
          "importance": "major",
          "summary": "Nile delta port where Francis crossed Crusade battle lines for peaceful dialogue with Sultan al-Kamil."
        },
        {
          "id": "francis-laverna",
          "type": "ministry",
          "place": "Mount Alvernia (La Verna), Tuscan Apennines",
          "historicalPlace": "Mount Alvernia (La Verna), Tuscan Apennines",
          "modernPlace": "Santuario della Verna, Chiusi della Verna, Tuscany, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.7069,
          "lng": 11.9306,
          "years": "1224",
          "importance": "primary",
          "summary": "Tuscan mountain hermitage where Francis received the stigmata."
        },
        {
          "id": "francis-basilica",
          "type": "relics",
          "place": "Colle del Paradiso, Papal Assisi",
          "historicalPlace": "Colle del Paradiso, Papal Assisi",
          "modernPlace": "Papal Basilica of San Francesco, Assisi, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.0748,
          "lng": 12.6056,
          "years": "1230–present",
          "importance": "primary",
          "summary": "Papal basilica preserving his hidden stone tomb rediscovered in 1818."
        }
      ],
      "patronages": {
        "places": [
          "Italy",
          "Assisi",
          "San Francisco"
        ],
        "professions": [
          "Merchants",
          "Ecologists",
          "Veterinarians"
        ],
        "causes": [
          "Animals",
          "Creation Care",
          "Peace"
        ]
      },
      "symbols": [
        "Brown habit with three-knotted cord",
        "Stigmata",
        "Wolf",
        "Birds",
        "Tau cross"
      ],
      "associations": [
        {
          "targetId": "clare",
          "targetName": "St. Clare of Assisi",
          "relationType": "Co-founder & Spiritual Sibling",
          "note": "Received Clare's vows at the Portiuncula and entrusted San Damiano to her."
        },
        {
          "targetId": "anthony-padua",
          "targetName": "St. Anthony of Padua",
          "relationType": "Appointed Lector",
          "note": "Francis personally authorized Anthony to teach theology to the friars."
        },
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Mendicant Contemporary Movement",
          "note": "Dominican and Franciscan friars together renewed 13th-century theology and preaching."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Mira circa nos (Bull of Canonization) & Laudato Si' (§10–12)",
          "authorOrBody": "Pope Gregory IX / Pope Francis",
          "year": "1228 / 2015",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/francesco/en/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html",
          "supports": [
            "1228 Canonization",
            "Stigmata attestation",
            "Ecological patronage"
          ],
          "whyUsed": "Combines the original 1228 papal canonization bull with modern papal teaching on Francis."
        },
        {
          "id": "S2",
          "title": "Early Writings of St. Francis & Regula Bullata",
          "authorOrBody": "St. Francis of Assisi / Honorius III",
          "year": "1223",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Damietta mission ethos",
            "Approved Franciscan Rule"
          ],
          "whyUsed": "Primary surviving documents directly reflecting Francis's intentions.",
          "url": "https://franciscantradition.org/early-sources"
        },
        {
          "id": "S3",
          "title": "Vita Prima (1228) & Fioretti (Little Flowers of St. Francis)",
          "authorOrBody": "Thomas of Celano / Anonymous Franciscan Compiler",
          "year": "1228 / 14th c.",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "1228 official biography",
            "Greccio & Wolf of Gubbio traditions"
          ],
          "whyUsed": "Separates Celano's commissioned canonization biography from later Fioretti folklore.",
          "url": "https://www.newadvent.org/cathen/06221a.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Letter to All the Faithful",
          "context": "Liturgy of the Hours · Oct 4 Second Reading (St. Francis)",
          "incipit": "All those who love the Lord with their whole heart and cling to his sweet fragrance are mothers of Christ.",
          "url": "https://franciscantradition.org/early-sources"
        },
        {
          "type": "Letters / Rule",
          "title": "Canticle of the Creatures & Later Rule (Regula Bullata)",
          "context": "Primary Franciscan Writings · 1223–1225",
          "incipit": "Praised be You, my Lord, with all Your creatures, especially Sir Brother Sun, who brings us the day.",
          "url": "https://www.newadvent.org/cathen/06221a.htm"
        }
      ]
    },
    {
      "id": "clare",
      "name": "St. Clare of Assisi",
      "birthName": "Chiara Offreduccio",
      "latinOrTraditionalTitle": "First Woman to Write a Religious Rule",
      "status": "Saint",
      "century": 13,
      "eraLabel": "13th c.",
      "stateInLife": "Abbess & Contemplative Founder",
      "religiousOrder": {
        "code": "O.S.C.",
        "name": "Order of Saint Clare (Poor Clares)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Abbess",
        "Co-founder of Poor Clares"
      ],
      "dates": {
        "birth": {
          "display": "Jul 16, 1194",
          "sortYear": 1194,
          "precision": "exact"
        },
        "death": {
          "display": "Aug 11, 1253",
          "sortYear": 1253,
          "monthDay": "08-11",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Sep 26, 1255",
          "year": 1255,
          "byPope": "Pope Alexander IV",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Leaving a noble Assisi household on Palm Sunday 1212, Clare led the Poor Ladies at San Damiano for forty years, winning papal approval for her own Rule—the first written by a woman—two days before her death.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "She successfully defended the 'Privilege of Poverty' against three popes so her sisters would never be forced to hold communal property.",
          "sourceRefs": [
            "S2"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Tradition recalls Clare raising the Eucharistic monstrance above San Damiano's walls to repel invading Saracen mercenaries, and seeing Christmas Mass projected onto her cell wall—making her patroness of television.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 8,
          "day": 11,
          "displayDate": "Aug 11",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial on her death anniversary (Aug 11)"
        }
      ],
      "locations": [
        {
          "id": "clare-assisi",
          "type": "birth",
          "place": "Piazza San Rufino, Commune of Assisi",
          "historicalPlace": "Piazza San Rufino, Commune of Assisi",
          "modernPlace": "Basilica di Santa Chiara, Assisi, Umbria, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.0684,
          "lng": 12.6177,
          "years": "1194–1212 / 1260+",
          "importance": "primary",
          "summary": "Noble family home near Piazza San Rufino and later Basilica holding her incorrupt body."
        },
        {
          "id": "clare-sandamiano",
          "type": "death",
          "place": "Oratory & Cloister of San Damiano, Assisi",
          "historicalPlace": "Oratory & Cloister of San Damiano, Assisi",
          "modernPlace": "Sanctuary of San Damiano, Assisi, Umbria, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.0626,
          "lng": 12.6184,
          "years": "1212–1253",
          "importance": "primary",
          "summary": "Cloister below Assisi where she governed the Poor Clares and died holding Innocent IV's Rule bull."
        }
      ],
      "patronages": {
        "places": [
          "Assisi",
          "Santa Clara, CA"
        ],
        "professions": [
          "Television Broadcasters",
          "Embroiderers",
          "Goldsmiths"
        ],
        "causes": [
          "Eye Disease",
          "Good Weather",
          "Contemplative Life"
        ]
      },
      "symbols": [
        "Eucharistic monstrance",
        "Lily",
        "Rule scroll",
        "Lamp"
      ],
      "associations": [
        {
          "targetId": "francis-assisi",
          "targetName": "St. Francis of Assisi",
          "relationType": "Spiritual Father & Co-founder",
          "note": "Tonsured Clare at the Portiuncula and sent her to live at San Damiano."
        },
        {
          "targetId": "teresa-avila",
          "targetName": "St. Teresa of Ávila",
          "relationType": "Contemplative Rule Reformer",
          "note": "Both women fought fiercely for strict evangelical poverty in their cloisters."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Clara claris praeclara (Bull of Canonization) & 1958 Television Patronage Brief",
          "authorOrBody": "Pope Alexander IV / Pope Pius XII",
          "year": "1255 / 1958",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "1255 Canonization",
            "Television patronage",
            "San Damiano siege account"
          ],
          "whyUsed": "Authentic papal acts establishing Clare's rapid canonization and modern media patronage.",
          "url": "https://www.vatican.va/content/pius-xii/la/apost_letters/documents/hf_p-xii_apl_19580214_clarius-explendescit.html"
        },
        {
          "id": "S2",
          "title": "Form of Life (Rule of St. Clare) & Letters to Agnes of Prague",
          "authorOrBody": "St. Clare of Assisi",
          "year": "1234–1253",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "First woman-authored papal Rule",
            "Privilege of Poverty"
          ],
          "whyUsed": "Clare's own authentic writings demonstrating her theological vision and agency.",
          "url": "https://franciscantradition.org/early-sources"
        },
        {
          "id": "S3",
          "title": "Acts of the Canonization Process (1253) & Legend of St. Clare",
          "authorOrBody": "Witness Depositions of San Damiano Nuns",
          "year": "1253–1255",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Christmas wall vision",
            "Monstrance miracle testimony"
          ],
          "whyUsed": "Sworn testimonies collected under oath two months after her death from her own sisters.",
          "url": "https://www.newadvent.org/cathen/04004a.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Fourth Letter to St. Agnes of Prague",
          "context": "Liturgy of the Hours · Aug 11 Second Reading (St. Clare)",
          "incipit": "Look into that spotless mirror daily, O queen and spouse of Jesus Christ, and continually study your face therein.",
          "url": "https://franciscantradition.org/early-sources"
        },
        {
          "type": "Letters / Rule",
          "title": "Form of Life (Rule of St. Clare)",
          "context": "First Papal Rule Authored by a Woman · 1253",
          "incipit": "The form of life of the Order of the Poor Sisters is to observe the holy Gospel of our Lord Jesus Christ.",
          "url": "https://www.newadvent.org/cathen/04004a.htm"
        }
      ]
    },
    {
      "id": "anthony-padua",
      "name": "St. Anthony of Padua",
      "birthName": "Fernando Martins de Bulhões",
      "latinOrTraditionalTitle": "Doctor Evangelicus",
      "status": "Saint",
      "century": 13,
      "eraLabel": "13th c.",
      "stateInLife": "Priest & Friar",
      "religiousOrder": {
        "code": "O.F.M.",
        "name": "Order of Friars Minor (Franciscans)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Evangelical Doctor"
      ],
      "doctorYear": 1946,
      "dates": {
        "birth": {
          "display": "Aug 15, 1195 (Lisbon)",
          "sortYear": 1195,
          "precision": "exact"
        },
        "death": {
          "display": "Jun 13, 1231 (Arcella)",
          "sortYear": 1231,
          "monthDay": "06-13",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "May 30, 1232",
          "year": 1232,
          "byPope": "Pope Gregory IX",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Born into Portuguese nobility and initially an Augustinian canon in Coimbra, Anthony joined the Franciscans in 1220, served as the Order's first theology teacher, and preached across northern Italy and southern France.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Canonized in a record 352 days after his death, he was proclaimed Doctor Evangelicus by Pope Pius XII in 1946.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Popular devotion venerates him as finder of lost articles after a novice returned his stolen psalter, and early Franciscan chronicles describe fish surfacing at Rimini to hear him preach.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 6,
          "day": 13,
          "displayDate": "Jun 13",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial of St. Anthony of Padua"
        }
      ],
      "locations": [
        {
          "id": "ant-lisbon",
          "type": "birth",
          "place": "Olisipo / Medieval Lisbon, Kingdom of Portugal",
          "historicalPlace": "Olisipo / Medieval Lisbon, Kingdom of Portugal",
          "modernPlace": "Igreja de Santo António, Lisbon, Portugal",
          "locationPrecision": "city",
          "modernCountry": "Portugal",
          "lat": 38.7101,
          "lng": -9.1326,
          "years": "1195–1210",
          "importance": "major",
          "summary": "Birthplace adjacent to Lisbon Cathedral where he received classical schooling."
        },
        {
          "id": "ant-coimbra",
          "type": "ministry",
          "place": "Mosteiro de Santa Cruz, Coimbra, Kingdom of Portugal",
          "historicalPlace": "Mosteiro de Santa Cruz, Coimbra, Kingdom of Portugal",
          "modernPlace": "Igreja de Santa Cruz, Coimbra, Portugal",
          "locationPrecision": "shrine",
          "modernCountry": "Portugal",
          "lat": 40.2109,
          "lng": -8.4288,
          "years": "1212–1220",
          "importance": "major",
          "summary": "Augustinian abbey where he mastered Scripture before joining the Franciscans."
        },
        {
          "id": "ant-morocco",
          "type": "ministry",
          "place": "Western Maghreb, Almohad Caliphate",
          "historicalPlace": "Western Maghreb, Almohad Caliphate",
          "modernPlace": "Northern Atlantic / Rif Coast, Morocco",
          "locationPrecision": "region",
          "modernCountry": "Morocco",
          "lat": 35.7595,
          "lng": -5.834,
          "years": "1220–1221",
          "importance": "notable",
          "summary": "Brief mission cut short by severe malaria, diverting his ship to Sicily and Assisi."
        },
        {
          "id": "ant-padua",
          "type": "relics",
          "place": "Commune of Padua, March of Treviso",
          "historicalPlace": "Commune of Padua, March of Treviso",
          "modernPlace": "Pontifical Basilica of St. Anthony, Padua, Veneto, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 45.4014,
          "lng": 11.8808,
          "years": "1229–1231 / Relics",
          "importance": "primary",
          "summary": "Center of his Lenten preaching, debt-relief advocacy, and monumental pilgrimage tomb."
        }
      ],
      "patronages": {
        "places": [
          "Padua",
          "Lisbon",
          "Portugal",
          "Brazil"
        ],
        "professions": [
          "Travelers",
          "Bakers",
          "Social Workers"
        ],
        "causes": [
          "Lost Items",
          "The Poor",
          "Marriage Petitions"
        ]
      },
      "symbols": [
        "Infant Jesus on open Bible",
        "White lily",
        "Loaf of bread",
        "Tongue relic"
      ],
      "associations": [
        {
          "targetId": "francis-assisi",
          "targetName": "St. Francis of Assisi",
          "relationType": "Founder & Superior",
          "note": "Francis addressed him warmly as 'my bishop' when commissioning him to teach theology."
        },
        {
          "targetId": "augustine",
          "targetName": "St. Augustine of Hippo",
          "relationType": "Early Order Rule",
          "note": "Formed for ten years as an Augustinian Canon Regular before transferring to the Franciscans."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Exulta, Lusitania felix (Doctor Decree) & 1232 Canonization Bull",
          "authorOrBody": "Pope Pius XII / Pope Gregory IX",
          "year": "1232 / 1946",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "Fastest canonization record",
            "Doctor Evangelicus title",
            "Scriptural sermons"
          ],
          "whyUsed": "Magisterial bookends linking his 1232 canonization to his 1946 Doctorate.",
          "url": "https://www.vatican.va/content/pius-xii/la/apost_letters/documents/hf_p-xii_apl_19460116_antonius-patavinus.html"
        },
        {
          "id": "S2",
          "title": "Assidua (First Life of St. Anthony) & Sermones Dominicales",
          "authorOrBody": "Anonymous Paduan Friar / St. Anthony",
          "year": "1232",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Portuguese origins",
            "Paduan preaching & debt law reform"
          ],
          "whyUsed": "Immediate contemporary biography written for his canonization alongside his authentic sermons.",
          "url": "https://www.santantonio.org/en/bl_life_anthony"
        },
        {
          "id": "S3",
          "title": "Actus Beati Francisci & Paduan Devotional Archive",
          "authorOrBody": "Franciscan Historical Studies",
          "year": "14th c. / 2005",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Stolen psalter story",
            "Sermon to the fish tradition"
          ],
          "whyUsed": "Distinguishes popular hagiographic anecdotes from Anthony's documented historical sermons.",
          "url": "https://www.newadvent.org/cathen/01556a.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Sermons for Sundays and Feast Days",
          "context": "Liturgy of the Hours · Jun 13 Second Reading (St. Anthony)",
          "incipit": "Actions speak louder than words; let your words teach and your actions speak.",
          "url": "https://www.newadvent.org/cathen/01556a.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Sermones Dominicales et Festivi",
          "context": "Scriptural Preaching Corpus · c. 1228–1231",
          "incipit": "Whoever is filled with the Holy Spirit speaks in diverse tongues of humility, poverty, patience, and obedience.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20100210.html"
        }
      ]
    },
    {
      "id": "thomas-aquinas",
      "name": "St. Thomas Aquinas",
      "birthName": "Tommaso d'Aquino",
      "latinOrTraditionalTitle": "Doctor Angelicus",
      "status": "Saint",
      "century": 13,
      "eraLabel": "13th c.",
      "stateInLife": "Priest & Friar",
      "religiousOrder": {
        "code": "O.P.",
        "name": "Order of Preachers (Dominicans)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Angelic Doctor"
      ],
      "doctorYear": 1567,
      "dates": {
        "birth": {
          "display": "c. 1225 (Roccasecca)",
          "sortYear": 1225,
          "precision": "circa"
        },
        "death": {
          "display": "Mar 7, 1274",
          "sortYear": 1274,
          "monthDay": "01-28",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Jul 18, 1323",
          "year": 1323,
          "byPope": "Pope John XXII",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Joining the Dominicans over his noble family's opposition, Thomas studied under St. Albert the Great in Cologne and taught at Paris and Naples, authoring the Summa Theologiae and the Corpus Christi hymns.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "He died at Fossanova Abbey in 1274 en route to the Second Council of Lyon, and his relics were translated to Toulouse in 1369.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Classmates nicknamed the quiet scholar the 'Dumb Ox,' prompting Albert the Great to declare that his bellowing would echo worldwide, while a Neapolitan crucifix reportedly commended him: 'You have written well of me, Thomas.'",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 1,
          "day": 28,
          "displayDate": "Jan 28",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Commemorates the 1369 relic translation to Toulouse"
        }
      ],
      "locations": [
        {
          "id": "aquinas-roccasecca",
          "type": "birth",
          "place": "Castello dei Conti d'Aquino, Roccasecca, Kingdom of Sicily",
          "historicalPlace": "Castello dei Conti d'Aquino, Roccasecca, Kingdom of Sicily",
          "modernPlace": "Roccasecca, Lazio, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.5517,
          "lng": 13.6664,
          "years": "c. 1225 / 1244–1245",
          "importance": "major",
          "summary": "Ancestral fortress where he was born and briefly confined by his brothers."
        },
        {
          "id": "aquinas-cologne",
          "type": "ministry",
          "place": "Dominican Studium Generale, Free Imperial City of Cologne",
          "historicalPlace": "Dominican Studium Generale, Free Imperial City of Cologne",
          "modernPlace": "St. Andreas, Cologne, Germany",
          "locationPrecision": "city",
          "modernCountry": "Germany",
          "lat": 50.9375,
          "lng": 6.9603,
          "years": "1248–1252",
          "importance": "major",
          "summary": "Studied Aristotle and theology under St. Albert the Great."
        },
        {
          "id": "aquinas-paris",
          "type": "ministry",
          "place": "Couvent Saint-Jacques, University of Paris, Kingdom of France",
          "historicalPlace": "Couvent Saint-Jacques, University of Paris, Kingdom of France",
          "modernPlace": "Latin Quarter (Rue Saint-Jacques), Paris, France",
          "locationPrecision": "city",
          "modernCountry": "France",
          "lat": 48.8473,
          "lng": 2.3456,
          "years": "1252–1259, 1269–1272",
          "importance": "primary",
          "summary": "Regent Master of Theology where he wrote major disputations and portions of the Summa."
        },
        {
          "id": "aquinas-naples",
          "type": "ministry",
          "place": "Convento di San Domenico Maggiore, Angevin Kingdom of Naples",
          "historicalPlace": "Convento di San Domenico Maggiore, Angevin Kingdom of Naples",
          "modernPlace": "Basilica of San Domenico Maggiore, Naples, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 40.8489,
          "lng": 14.2546,
          "years": "1272–1273",
          "importance": "primary",
          "summary": "Final teaching post where he ceased writing after a Dec 1273 mystical experience."
        },
        {
          "id": "aquinas-fossanova",
          "type": "death",
          "place": "Cistercian Abbey of Fossanova, Papal Campagna",
          "historicalPlace": "Cistercian Abbey of Fossanova, Papal Campagna",
          "modernPlace": "Abbazia di Fossanova, Priverno, Lazio, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.4383,
          "lng": 13.1958,
          "years": "1274",
          "importance": "primary",
          "summary": "Cistercian abbey where he dictated commentary on the Song of Songs and died."
        },
        {
          "id": "aquinas-toulouse",
          "type": "relics",
          "place": "Couvent des Jacobins, Languedoc, Kingdom of France",
          "historicalPlace": "Couvent des Jacobins, Languedoc, Kingdom of France",
          "modernPlace": "Church of the Jacobins, Toulouse, France",
          "locationPrecision": "shrine",
          "modernCountry": "France",
          "lat": 43.6037,
          "lng": 1.4402,
          "years": "1369–present",
          "importance": "primary",
          "summary": "Dominican motherhouse preserving his major relics beneath the high altar."
        }
      ],
      "patronages": {
        "places": [
          "Aquino",
          "Toulouse"
        ],
        "professions": [
          "Scholars",
          "Students",
          "Philosophers",
          "Booksellers"
        ],
        "causes": [
          "Catholic Universities",
          "Chastity",
          "Eucharistic Devotion"
        ]
      },
      "symbols": [
        "Sunburst on chest",
        "Chalice & Host",
        "Open Summa book",
        "Ox",
        "Dove"
      ],
      "associations": [
        {
          "targetId": "augustine",
          "targetName": "St. Augustine of Hippo",
          "relationType": "Patristic Authority",
          "note": "Synthesized Augustinian theology with Aristotelian philosophy."
        },
        {
          "targetId": "catherine-siena",
          "targetName": "St. Catherine of Siena",
          "relationType": "Dominican Peer",
          "note": "Fellow Dominican Doctor of the Church shaped by Thomistic preaching."
        },
        {
          "targetId": "fra-angelico",
          "targetName": "Bl. Fra Angelico",
          "relationType": "Dominican Order Brother",
          "note": "Fra Angelico visually painted Thomistic theology in the frescoes of San Marco."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Aeterni Patris (1879) & Doctoris Angelici (1914)",
          "authorOrBody": "Pope Leo XIII / Pope St. Pius X",
          "year": "1879 / 1914",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/leo-xiii/en/encyclicals/documents/hf_l-xiii_enc_04081879_aeterni-patris.html",
          "supports": [
            "Perennial philosophical authority",
            "1567 Doctor proclamation context"
          ],
          "whyUsed": "Landmark magisterial encyclicals affirming Aquinas's methodology for Catholic philosophy and theology."
        },
        {
          "id": "S2",
          "title": "Canonization Inquest at Naples (1319) & Bull Redemptionem misit (1323)",
          "authorOrBody": "Pope John XXII / Papal Commission",
          "year": "1319–1323",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "1323 Canonization",
            "Fossanova death",
            "Dec 1273 mystical silence"
          ],
          "whyUsed": "Sworn eyewitness testimonies from Naples and Fossanova gathered for his official canonization.",
          "url": "https://www.newadvent.org/cathen/14663b.htm"
        },
        {
          "id": "S3",
          "title": "Ystoria Sancti Thome de Aquino",
          "authorOrBody": "William of Tocco, O.P.",
          "year": "c. 1323",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Dumb Ox nickname",
            "Speaking crucifix account",
            "Toulouse relic history"
          ],
          "whyUsed": "Principal Dominican biographical source compiled by a contemporary who knew Thomas personally.",
          "url": "https://archive.org/details/lifeofsaintthoma0000fost"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Opusculum on the Two Precepts of Charity",
          "context": "Liturgy of the Hours · Jan 28 Second Reading (St. Thomas Aquinas)",
          "incipit": "To love God above all things and our neighbor as ourselves fulfills the entire law and every theological inquiry.",
          "url": "https://www.newadvent.org/summa/"
        },
        {
          "type": "Primary Writing",
          "title": "Summa Theologiae & Corpus Christi Hymns",
          "context": "Scholastic Synthesis & Eucharistic Liturgy · 1264–1273",
          "incipit": "Grace does not destroy nature, but perfects and elevates it toward the beatific vision.",
          "url": "https://www.newadvent.org/summa/"
        }
      ]
    },
    {
      "id": "catherine-siena",
      "name": "St. Catherine of Siena",
      "birthName": "Caterina di Giacomo di Benincasa",
      "latinOrTraditionalTitle": "Co-Patroness of Italy & Europe",
      "status": "Saint",
      "century": 14,
      "eraLabel": "14th c.",
      "stateInLife": "Lay Tertiary & Mystic",
      "religiousOrder": {
        "code": "O.P.",
        "name": "Order of Preachers (Dominican Tertiary)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Patroness of Italy",
        "Co-Patroness of Europe"
      ],
      "doctorYear": 1970,
      "dates": {
        "birth": {
          "display": "Mar 25, 1347",
          "sortYear": 1347,
          "precision": "exact"
        },
        "death": {
          "display": "Apr 29, 1380",
          "sortYear": 1380,
          "monthDay": "04-29",
          "precision": "exact"
        },
        "beatification": null,
        "canonization": {
          "display": "Jun 29, 1461",
          "year": 1461,
          "byPope": "Pope Pius II",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "A Sienese Dominican Mantellata tertiary who nursed plague victims and dictated The Dialogue, Catherine traveled to Avignon in 1376 to urge Pope Gregory XI to return the papacy to Rome.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Dying in Rome at age 33 during the Western Schism, she was canonized by fellow Sienese Pope Pius II in 1461 and named one of the first two female Doctors of the Church in 1970.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Her confessor Bl. Raymond of Capua recorded her mystical espousal to Christ with an invisible ring and invisible stigmata received at Pisa in 1375.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 4,
          "day": 29,
          "displayDate": "Apr 29",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Memorial on her death anniversary (Feast in Europe)"
        }
      ],
      "locations": [
        {
          "id": "cat-siena",
          "type": "birth",
          "place": "Fontebranda (Contrada dell'Oca), Republic of Siena",
          "historicalPlace": "Fontebranda (Contrada dell'Oca), Republic of Siena",
          "modernPlace": "Sanctuary of Santa Caterina & San Domenico, Siena, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.3198,
          "lng": 11.3266,
          "years": "1347–1378",
          "importance": "primary",
          "summary": "Birthplace in Contrada dell'Oca; San Domenico Basilica preserves her head relic."
        },
        {
          "id": "cat-avignon",
          "type": "ministry",
          "place": "Palais des Papes, Comtat Venaissin (Avignon Papacy)",
          "historicalPlace": "Palais des Papes, Comtat Venaissin (Avignon Papacy)",
          "modernPlace": "Palais des Papes, Avignon, France",
          "locationPrecision": "shrine",
          "modernCountry": "France",
          "lat": 43.9508,
          "lng": 4.8075,
          "years": "1376",
          "importance": "primary",
          "summary": "Papal residence where she successfully persuaded Gregory XI to return to Rome."
        },
        {
          "id": "cat-rome",
          "type": "death",
          "place": "Rione Pigna, Papal States (Rome)",
          "historicalPlace": "Rione Pigna, Papal States (Rome)",
          "modernPlace": "Basilica of Santa Maria sopra Minerva, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.8981,
          "lng": 12.4783,
          "years": "1378–1380",
          "importance": "primary",
          "summary": "Dominican church where she died nearby and lies buried beneath the high altar."
        }
      ],
      "patronages": {
        "places": [
          "Italy",
          "Europe",
          "Siena",
          "Rome"
        ],
        "professions": [
          "Nurses",
          "Firefighters",
          "Journalists"
        ],
        "causes": [
          "Church Unity",
          "Protection against Miscarriage",
          "The Sick"
        ]
      },
      "symbols": [
        "Crown of thorns",
        "Lily",
        "Crucifix",
        "Dominican habit",
        "Ring"
      ],
      "associations": [
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Order Tradition",
          "note": "Shared Dominican intellectual heritage reflected in The Dialogue."
        },
        {
          "targetId": "fra-angelico",
          "targetName": "Bl. Fra Angelico",
          "relationType": "Shared Burial Basilica",
          "note": "Both Dominicans are buried in Santa Maria sopra Minerva in Rome."
        },
        {
          "targetId": "teresa-avila",
          "targetName": "St. Teresa of Ávila",
          "relationType": "First Women Doctors (1970)",
          "note": "Jointly proclaimed Doctors of the Church by Pope St. Paul VI within days of each other in 1970."
        },
        {
          "targetId": "rose-lima",
          "targetName": "St. Rose of Lima",
          "relationType": "Lay Tertiary Model",
          "note": "Rose consciously modeled her Lima Dominican tertiary life after Catherine."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Mirabilis in Ecclesia (1970 Doctor Homily) & Spes Aedificandi (1999)",
          "authorOrBody": "Pope St. Paul VI / Pope St. John Paul II",
          "year": "1970 / 1999",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/john-paul-ii/en/motu_proprio/documents/hf_jp-ii_motu-proprio_01101999_co-patronesses-europe.html",
          "supports": [
            "1970 Doctor proclamation",
            "Co-Patroness of Europe",
            "Avignon mission"
          ],
          "whyUsed": "Establishes Catherine's magisterial authority as both Doctor of the Church and Co-Patroness of Europe."
        },
        {
          "id": "S2",
          "title": "The Letters of Catherine of Siena & The Dialogue",
          "authorOrBody": "St. Catherine of Siena (trans. Suzanne Noffke, O.P.)",
          "year": "1370–1380",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Direct correspondence with Gregory XI",
            "Schism diplomacy",
            "Theological doctrine"
          ],
          "whyUsed": "Critical scholarly edition of Catherine's own dictated letters and masterwork.",
          "url": "https://www.ccel.org/ccel/catherine/dialog.html"
        },
        {
          "id": "S3",
          "title": "Legenda Maior (Life of St. Catherine)",
          "authorOrBody": "Bl. Raymond of Capua, O.P.",
          "year": "1385–1395",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Mystical espousal",
            "Invisible stigmata",
            "Rome final weeks"
          ],
          "whyUsed": "Eyewitness biography written by her confessor and future Master of the Dominican Order.",
          "url": "https://archive.org/details/lifeofsaintcatha00raym"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "The Dialogue of Divine Providence",
          "context": "Liturgy of the Hours · Apr 29 Second Reading (St. Catherine)",
          "incipit": "You, eternal Trinity, are a deep sea, in which the more I seek, the more I find.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20101124.html"
        },
        {
          "type": "Letters / Rule",
          "title": "Letters to Pope Gregory XI & Cardinals",
          "context": "Epistolary Corpus · 1375–1380",
          "incipit": "Be courageous and return swiftly to your Bride in Rome; proclaim the truth with a thousand voices.",
          "url": "https://www.newadvent.org/cathen/03447a.htm"
        }
      ]
    },
    {
      "id": "fra-angelico",
      "name": "Bl. Fra Angelico",
      "birthName": "Guido di Pietro (Fra Giovanni da Fiesole)",
      "latinOrTraditionalTitle": "Beato Angelico / Patron of Artists",
      "status": "Blessed",
      "century": 15,
      "eraLabel": "15th c.",
      "stateInLife": "Priest, Friar & Renaissance Painter",
      "religiousOrder": {
        "code": "O.P.",
        "name": "Order of Preachers (Dominicans)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Patron of Catholic Artists"
      ],
      "dates": {
        "birth": {
          "display": "c. 1395 (Vicchio)",
          "sortYear": 1395,
          "precision": "circa"
        },
        "death": {
          "display": "Feb 18, 1455",
          "sortYear": 1455,
          "monthDay": "02-18",
          "precision": "exact"
        },
        "beatification": {
          "display": "Oct 3, 1982",
          "year": 1982,
          "byPope": "Pope St. John Paul II"
        },
        "canonization": {
          "display": "Beatified (Equipollent 1982)",
          "year": null,
          "byPope": null,
          "mode": "Pending (Blessed)"
        }
      },
      "historicalFacts": [
        {
          "text": "Entering the observant Dominican friary of Fiesole, Fra Giovanni painted the meditative cell frescoes of San Marco in Florence and the Niccoline Chapel in the Vatican before dying in Rome in 1455.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        },
        {
          "text": "Pope St. John Paul II formally confirmed his centuries-old cult as Blessed in 1982 and designated him universal patron of artists in 1984.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Giorgio Vasari recorded that Fra Angelico never took up his brush without first praying, wept whenever he painted a Crucifixion, and refused to retouch finished paintings believing God had guided his hand.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 2,
          "day": 18,
          "displayDate": "Feb 18",
          "calendar": "Roman Martyrology / Proper",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Dominican Order & Diocese of Florence / Fiesole"
        }
      ],
      "locations": [
        {
          "id": "ang-vicchio",
          "type": "birth",
          "place": "Vicchio di Mugello, Republic of Florence",
          "historicalPlace": "Vicchio di Mugello, Republic of Florence",
          "modernPlace": "Vicchio, Tuscany, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 43.9336,
          "lng": 11.4606,
          "years": "c. 1395",
          "importance": "notable",
          "summary": "Tuscan Mugello valley town where Guido di Pietro was born."
        },
        {
          "id": "ang-fiesole",
          "type": "ministry",
          "place": "Convento di San Domenico, Fiesole, Republic of Florence",
          "historicalPlace": "Convento di San Domenico, Fiesole, Republic of Florence",
          "modernPlace": "San Domenico di Fiesole, Tuscany, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.8027,
          "lng": 11.2859,
          "years": "c. 1418–1436",
          "importance": "major",
          "summary": "Observant Dominican priory where he took religious vows and later served as prior."
        },
        {
          "id": "ang-sanmarco",
          "type": "ministry",
          "place": "Observant Priory of San Marco, Republic of Florence",
          "historicalPlace": "Observant Priory of San Marco, Republic of Florence",
          "modernPlace": "Museo di San Marco, Florence, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 43.7783,
          "lng": 11.2587,
          "years": "1436–1445",
          "importance": "primary",
          "summary": "Painted the iconic Annunciation and forty-four monastic cell frescoes for his Dominican brothers."
        },
        {
          "id": "ang-rome",
          "type": "death",
          "place": "Studium Generale alla Minerva, Papal Rome",
          "historicalPlace": "Studium Generale alla Minerva, Papal Rome",
          "modernPlace": "Basilica of Santa Maria sopra Minerva, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.8981,
          "lng": 12.4783,
          "years": "1445–1455",
          "importance": "primary",
          "summary": "Painted Vatican frescoes for Popes Eugene IV and Nicholas V; tomb slab rests near St. Catherine of Siena."
        }
      ],
      "patronages": {
        "places": [
          "Florence",
          "Fiesole"
        ],
        "professions": [
          "Artists",
          "Painters",
          "Iconographers"
        ],
        "causes": [
          "Sacred Art",
          "Contemplative Beauty"
        ]
      },
      "symbols": [
        "Painter's palette & brush",
        "Dominican habit",
        "Haloed angel motif"
      ],
      "associations": [
        {
          "targetId": "catherine-siena",
          "targetName": "St. Catherine of Siena",
          "relationType": "Buried in Same Basilica",
          "note": "Both rest in the Dominican church of Santa Maria sopra Minerva in Rome."
        },
        {
          "targetId": "thomas-aquinas",
          "targetName": "St. Thomas Aquinas",
          "relationType": "Order & Theological Inspiration",
          "note": "Painted Aquinas among Dominican saints in the San Marco Chapter House Crucifixion."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Qui in montibus (1982 Beatification Motu Proprio) & 1984 Patron of Artists",
          "authorOrBody": "Pope St. John Paul II",
          "year": "1982 / 1984",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "Formal equipollent beatification",
            "Patronage of artists",
            "Feb 18 feast"
          ],
          "whyUsed": "Papal documents confirming his Beatification status and liturgical patronage.",
          "url": "https://www.vatican.va/content/john-paul-ii/la/motu_proprio/documents/hf_jp-ii_motu-proprio_19821003_qui-in-montibus.html"
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Feb 18) & Dominican Proper Calendar",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Rome death date",
            "Blessed rank liturgical entry"
          ],
          "whyUsed": "Official liturgical specification showing why Blesseds appear on Order/local calendars rather than the General Roman Calendar.",
          "url": "https://archive.org/details/MartyrologiumRomanum2004"
        },
        {
          "id": "S3",
          "title": "Lives of the Artists & Metropolitan Museum Fra Angelico Catalogue",
          "authorOrBody": "Giorgio Vasari / Laurence Kanter",
          "year": "1550 / 2005",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Prayer-before-painting tradition",
            "Dated San Marco & Vatican commissions"
          ],
          "whyUsed": "Art-historical monograph pairing Renaissance Vasari anecdotes with archival monastic documents.",
          "url": "https://www.metmuseum.org/art/metpublications/Fra_Angelico"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Qui in montibus (Beatification Motu Proprio)",
          "context": "Proper Office Reading · Feb 18 (Pope St. John Paul II)",
          "incipit": "In Fra Angelico's art, contemplation and beauty fused into a silent Gospel painted in light and color.",
          "url": "https://www.vatican.va/content/john-paul-ii/la/motu_proprio/documents/hf_jp-ii_motu-proprio_19821003_qui-in-montibus.html"
        },
        {
          "type": "Primary Writing",
          "title": "San Marco Cell Frescoes & Niccoline Chapel",
          "context": "Visual Theological Program · 1438–1450",
          "incipit": "Forty-four friary cell frescoes painted as meditative mirrors of Christ's Passion and Resurrection.",
          "url": "https://www.museosanmarco.firenze.it/"
        }
      ]
    },
    {
      "id": "ignatius-loyola",
      "name": "St. Ignatius of Loyola",
      "birthName": "Íñigo López de Loyola",
      "latinOrTraditionalTitle": "Founder of the Society of Jesus",
      "status": "Saint",
      "century": 16,
      "eraLabel": "16th c.",
      "stateInLife": "Priest & Religious Founder",
      "religiousOrder": {
        "code": "S.J.",
        "name": "Society of Jesus (Jesuits)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Founder of the Jesuits",
        "Patron of Spiritual Retreats"
      ],
      "dates": {
        "birth": {
          "display": "c. Oct 23, 1491",
          "sortYear": 1491,
          "precision": "circa"
        },
        "death": {
          "display": "Jul 31, 1556",
          "sortYear": 1556,
          "monthDay": "07-31",
          "precision": "exact"
        },
        "beatification": {
          "display": "Jul 27, 1609",
          "year": 1609,
          "byPope": "Pope Paul V"
        },
        "canonization": {
          "display": "Mar 12, 1622",
          "year": 1622,
          "byPope": "Pope Gregory XV",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Wounded by a cannonball at Pamplona in 1521, Basque nobleman Íñigo converted during convalescence, drafted the Spiritual Exercises at Manresa, and founded the Society of Jesus in Paris before papal approval in 1540.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "As first Superior General in Rome, he directed global Jesuit missions and was canonized on March 12, 1622 alongside Francis Xavier and Teresa of Ávila.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Ignatius recalled in his Autobiography that a vision along the Cardoner River near Manresa illuminated spiritual realities more clearly than all his subsequent academic studies combined.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 7,
          "day": 31,
          "displayDate": "Jul 31",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial of St. Ignatius of Loyola"
        }
      ],
      "locations": [
        {
          "id": "ign-loyola",
          "type": "birth",
          "place": "Casa-Torre de Loyola, Lordship of Gipuzkoa (Crown of Castile)",
          "historicalPlace": "Casa-Torre de Loyola, Lordship of Gipuzkoa (Crown of Castile)",
          "modernPlace": "Sanctuary of Loyola, Azpeitia, Basque Country, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 43.1744,
          "lng": -2.2831,
          "years": "1491–1522",
          "importance": "primary",
          "summary": "Ancestral tower house where he was born and experienced his post-Pamplona conversion."
        },
        {
          "id": "ign-manresa",
          "type": "ministry",
          "place": "Manresa, Principality of Catalonia (Crown of Aragon)",
          "historicalPlace": "Manresa, Principality of Catalonia (Crown of Aragon)",
          "modernPlace": "Cova de Sant Ignasi, Manresa, Catalonia, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 41.7219,
          "lng": 1.8322,
          "years": "1522–1523",
          "importance": "primary",
          "summary": "Cave retreat where he composed the core of the Spiritual Exercises."
        },
        {
          "id": "ign-paris",
          "type": "ministry",
          "place": "Collège de Montaigu & Martyrium of Montmartre, Kingdom of France",
          "historicalPlace": "Collège de Montaigu & Martyrium of Montmartre, Kingdom of France",
          "modernPlace": "Latin Quarter & Montmartre, Paris, France",
          "locationPrecision": "city",
          "modernCountry": "France",
          "lat": 48.8867,
          "lng": 2.3431,
          "years": "1528–1535",
          "importance": "primary",
          "summary": "Took founding vows of poverty and chastity with Francis Xavier and Peter Faber at Montmartre in 1534."
        },
        {
          "id": "ign-rome",
          "type": "death",
          "place": "Casa Professa, Papal Rome",
          "historicalPlace": "Casa Professa, Papal Rome",
          "modernPlace": "Church of the Gesù, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.8959,
          "lng": 12.4797,
          "years": "1537–1556",
          "importance": "primary",
          "summary": "Jesuit headquarters where he governed the global order, died, and lies enshrined."
        }
      ],
      "patronages": {
        "places": [
          "Basque Country",
          "Biscay",
          "Guipúzcoa"
        ],
        "professions": [
          "Soldiers",
          "Educators",
          "Spiritual Directors"
        ],
        "causes": [
          "Spiritual Retreats",
          "Discernment"
        ]
      },
      "symbols": [
        "IHS monogram",
        "Book of Spiritual Exercises / Constitutions",
        "Chasuble",
        "AMDG motto"
      ],
      "associations": [
        {
          "targetId": "francis-xavier",
          "targetName": "St. Francis Xavier",
          "relationType": "Co-founder & Friend",
          "note": "Paris roommate whom Ignatius won to the Gospel and dispatched to Asia."
        },
        {
          "targetId": "teresa-avila",
          "targetName": "St. Teresa of Ávila",
          "relationType": "1622 Co-Canonized Peer",
          "note": "Canonized together on March 12, 1622; Teresa relied heavily on Jesuit confessors."
        },
        {
          "targetId": "miguel-pro",
          "targetName": "Bl. Miguel Agustín Pro",
          "relationType": "Order Founder",
          "note": "Mexican Jesuit martyr formed in the Ignatian Spiritual Exercises."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Regimini militantis Ecclesiae (1540) & 1622 Canonization Bull",
          "authorOrBody": "Pope Paul III / Pope Gregory XV",
          "year": "1540 / 1622",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "Jesuit founding approval",
            "1622 joint canonization"
          ],
          "whyUsed": "Foundational papal bulls establishing the Society of Jesus and formally canonizing Ignatius.",
          "url": "https://jesuitportal.bc.edu/"
        },
        {
          "id": "S2",
          "title": "Autobiography of St. Ignatius & Spiritual Exercises",
          "authorOrBody": "St. Ignatius of Loyola (dictated to Gonçalves da Câmara)",
          "year": "1548 / 1555",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Pamplona wound",
            "Manresa Cardoner illumination",
            "Montmartre vows"
          ],
          "whyUsed": "Primary dictated reminiscence capturing Ignatius's own interior chronology.",
          "url": "https://www.ccel.org/ccel/ignatius/autobiography"
        },
        {
          "id": "S3",
          "title": "The First Jesuits",
          "authorOrBody": "John W. O'Malley, S.J.",
          "year": "1993",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Paris academic timeline",
            "Early Roman governance"
          ],
          "whyUsed": "Benchmark academic history of early Jesuit institutional development.",
          "url": "https://www.hup.harvard.edu/books/9780674303133"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Letters & Constitutions of the Society of Jesus",
          "context": "Liturgy of the Hours · Jul 31 Second Reading (St. Ignatius)",
          "incipit": "Take, Lord, and receive all my liberty, my memory, my understanding, and my entire will.",
          "url": "https://www.jesuits.org/our-work/spirituality/"
        },
        {
          "type": "Primary Writing",
          "title": "The Spiritual Exercises (Principle & Foundation)",
          "context": "Contemplative Manual · 1522–1548",
          "incipit": "Human beings are created to praise, reverence, and serve God our Lord, and by this means to save their souls.",
          "url": "https://www.newadvent.org/cathen/07639c.htm"
        }
      ]
    },
    {
      "id": "francis-xavier",
      "name": "St. Francis Xavier",
      "birthName": "Francisco de Jasso y Azpilicueta",
      "latinOrTraditionalTitle": "Apostle of the Indies & Japan",
      "status": "Saint",
      "century": 16,
      "eraLabel": "16th c.",
      "stateInLife": "Priest & Foreign Missionary",
      "religiousOrder": {
        "code": "S.J.",
        "name": "Society of Jesus (Jesuits)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Co-Patron of Foreign Missions",
        "Jesuit Co-founder"
      ],
      "dates": {
        "birth": {
          "display": "Apr 7, 1506",
          "sortYear": 1506,
          "precision": "exact"
        },
        "death": {
          "display": "Dec 3, 1552",
          "sortYear": 1552,
          "monthDay": "12-03",
          "precision": "exact"
        },
        "beatification": {
          "display": "Oct 25, 1619",
          "year": 1619,
          "byPope": "Pope Paul V"
        },
        "canonization": {
          "display": "Mar 12, 1622",
          "year": 1622,
          "byPope": "Pope Gregory XV",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Navarrese nobleman and co-founder of the Jesuits in Paris, Francis Xavier sailed for India in 1541, established Christian communities across Goa, Malacca, and the Moluccas, and landed in Japan in 1549.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "He died of fever on Shangchuan Island off the Chinese coast in December 1552 before his body was permanently enshrined at the Basilica of Bom Jesus in Goa.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Early missionary accounts claim a crab returned Xavier's lost crucifix from the sea near Maluku, while his Goa relics remain famously preserved without embalming.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 12,
          "day": 3,
          "displayDate": "Dec 3",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial (Co-Patron of Missions with St. Thérèse)"
        }
      ],
      "locations": [
        {
          "id": "fx-javier",
          "type": "birth",
          "place": "Castillo de Javier, Kingdom of Navarre",
          "historicalPlace": "Castillo de Javier, Kingdom of Navarre",
          "modernPlace": "Javier (Xavier), Navarre, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 42.5936,
          "lng": -1.2156,
          "years": "1506–1525",
          "importance": "major",
          "summary": "Pyrenean birthplace where he spent his youth before studying in Paris."
        },
        {
          "id": "fx-paris",
          "type": "ministry",
          "place": "Collège Sainte-Barbe, University of Paris, Kingdom of France",
          "historicalPlace": "Collège Sainte-Barbe, University of Paris, Kingdom of France",
          "modernPlace": "Pantheon Hill (5th Arr.), Paris, France",
          "locationPrecision": "city",
          "modernCountry": "France",
          "lat": 48.847,
          "lng": 2.3468,
          "years": "1525–1536",
          "importance": "major",
          "summary": "Shared quarters with Ignatius of Loyola and co-founded the Society of Jesus."
        },
        {
          "id": "fx-goa",
          "type": "relics",
          "place": "Cidade de Goa, Portuguese Estado da Índia",
          "historicalPlace": "Cidade de Goa, Portuguese Estado da Índia",
          "modernPlace": "Basilica of Bom Jesus, Old Goa, India",
          "locationPrecision": "shrine",
          "modernCountry": "India",
          "lat": 15.5009,
          "lng": 73.9116,
          "years": "1542–1545 / Relics",
          "importance": "primary",
          "summary": "Asian missionary base and permanent shrine housing his silver casket relics."
        },
        {
          "id": "fx-kagoshima",
          "type": "ministry",
          "place": "Kagoshima, Satsuma Domain (Sengoku Japan)",
          "historicalPlace": "Kagoshima, Satsuma Domain (Sengoku Japan)",
          "modernPlace": "St. Francis Xavier Cathedral, Kagoshima, Kyushu, Japan",
          "locationPrecision": "city",
          "modernCountry": "Japan",
          "lat": 31.5966,
          "lng": 130.5571,
          "years": "1549–1550",
          "importance": "primary",
          "summary": "Port where he introduced Catholic Christianity to Japan in August 1549."
        },
        {
          "id": "fx-shangchuan",
          "type": "death",
          "place": "Shangchuan Island (Sancian), Guangdong, Ming Empire",
          "historicalPlace": "Shangchuan Island (Sancian), Guangdong, Ming Empire",
          "modernPlace": "St. Francis Xavier Chapel, Shangchuan Island, Guangdong, China",
          "locationPrecision": "region",
          "modernCountry": "China",
          "lat": 21.6947,
          "lng": 112.7808,
          "years": "1552",
          "importance": "primary",
          "summary": "Coastal island where he died awaiting entry into mainland Ming China."
        }
      ],
      "patronages": {
        "places": [
          "Navarre",
          "Goa",
          "Japan",
          "Australia"
        ],
        "professions": [
          "Missionaries",
          "Navigators",
          "Tourism Workers"
        ],
        "causes": [
          "Foreign Missions",
          "Evangelization of Asia"
        ]
      },
      "symbols": [
        "Pilgrim's staff & shell",
        "Crucifix",
        "Flaming heart",
        "Crab holding crucifix"
      ],
      "associations": [
        {
          "targetId": "ignatius-loyola",
          "targetName": "St. Ignatius of Loyola",
          "relationType": "Mentor & Co-founder",
          "note": "Remained deeply devoted to Ignatius through lifelong letters across continents."
        },
        {
          "targetId": "therese-lisieux",
          "targetName": "St. Thérèse of Lisieux",
          "relationType": "Co-Patron of Missions",
          "note": "Paired with Francis Xavier in 1927 by Pius XI as Patron of Foreign Missions."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Rationi congruit (1623), 1927 Mission Patronage & World Mission Day Message",
          "authorOrBody": "Pope Urban VIII / Pope Pius XI",
          "year": "1623 / 1927",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "1622 Canonization bull",
            "Co-patronage of foreign missions"
          ],
          "whyUsed": "Formal papal documents verifying his canonization and missionary title alongside Thérèse.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/messages/missions/documents/hf_ben-xvi_mes_20060429_world-mission-day-2006.html"
        },
        {
          "id": "S2",
          "title": "The Letters and Instructions of Francis Xavier",
          "authorOrBody": "St. Francis Xavier (trans. M. Joseph Costelloe, S.J.)",
          "year": "1535–1552",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Goa, Malacca, and Japan itinerary",
            "Shangchuan final letters"
          ],
          "whyUsed": "Authenticated firsthand correspondence documenting his Asian missions and cross-cultural methods.",
          "url": "https://sourcebooks.fordham.edu/mod/1549xavier1.asp"
        },
        {
          "id": "S3",
          "title": "Francis Xavier: His Life, His Times (4 vols.)",
          "authorOrBody": "Georg Schurhammer, S.J.",
          "year": "1973–1982",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Relic history in Goa",
            "Evaluation of sea-crab miracle legends"
          ],
          "whyUsed": "Monumental historical biography carefully vetting sixteenth-century mission testimonies.",
          "url": "https://archive.org/details/stfrancisxaviera0000achu"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Letter to St. Ignatius from Cochin (Jan 1544)",
          "context": "Liturgy of the Hours · Dec 3 Second Reading (St. Francis Xavier)",
          "incipit": "Many in these regions fail to become Christians solely because there is no one here to bring them the Gospel.",
          "url": "https://www.newadvent.org/cathen/06233b.htm"
        },
        {
          "type": "Letters / Rule",
          "title": "Letters and Instructions to Companions in Asia",
          "context": "Missionary Epistles · 1542–1552",
          "incipit": "Let us never lose heart when storms rise; God does not ask for success without trustful obedience.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/messages/missions/documents/hf_ben-xvi_mes_20060429_world-mission-day-2006.html"
        }
      ]
    },
    {
      "id": "teresa-avila",
      "name": "St. Teresa of Ávila",
      "birthName": "Teresa Sánchez de Cepeda y Ahumada",
      "latinOrTraditionalTitle": "Doctor of Prayer (Teresa of Jesus)",
      "status": "Saint",
      "century": 16,
      "eraLabel": "16th c.",
      "stateInLife": "Carmelite Nun & Reformer",
      "religiousOrder": {
        "code": "O.C.D.",
        "name": "Discalced Carmelites"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Reformer of Carmel"
      ],
      "doctorYear": 1970,
      "dates": {
        "birth": {
          "display": "Mar 28, 1515",
          "sortYear": 1515,
          "precision": "exact"
        },
        "death": {
          "display": "Oct 4/15, 1582",
          "sortYear": 1582,
          "monthDay": "10-15",
          "precision": "exact"
        },
        "beatification": {
          "display": "Apr 24, 1614",
          "year": 1614,
          "byPope": "Pope Paul V"
        },
        "canonization": {
          "display": "Mar 12, 1622",
          "year": 1622,
          "byPope": "Pope Gregory XV",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Entering the Carmelites in Ávila in 1535, Teresa launched the Discalced Carmelite reform at St. Joseph's in 1562, founding seventeen convents and authoring Interior Castle and The Way of Perfection.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "She died during the exact night Spain switched from the Julian to the Gregorian calendar (Oct 4 becoming Oct 15, 1582) and became the first woman proclaimed Doctor of the Church in 1970.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "After an angel pierced her heart with a flaming dart (the transverberation depicted by Bernini), Spanish devotion venerates her preserved heart and arm relics at Alba de Tormes.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 10,
          "day": 15,
          "displayDate": "Oct 15",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Feast set on Oct 15 due to the 1582 Gregorian calendar shift"
        }
      ],
      "locations": [
        {
          "id": "ter-avila",
          "type": "birth",
          "place": "Monasterio de San José, Ávila, Crown of Castile",
          "historicalPlace": "Monasterio de San José, Ávila, Crown of Castile",
          "modernPlace": "Convent of St. Teresa & San José, Ávila, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 40.6567,
          "lng": -4.7003,
          "years": "1515–1574",
          "importance": "primary",
          "summary": "Birthplace and cradle of the Discalced Carmelite reform."
        },
        {
          "id": "ter-toledo",
          "type": "ministry",
          "place": "Imperial City of Toledo, New Castile (Habsburg Spain)",
          "historicalPlace": "Imperial City of Toledo, New Castile (Habsburg Spain)",
          "modernPlace": "Convent of San José, Toledo, Spain",
          "locationPrecision": "city",
          "modernCountry": "Spain",
          "lat": 39.8628,
          "lng": -4.0273,
          "years": "1569 / 1577",
          "importance": "major",
          "summary": "Foundation site where she composed major chapters of The Interior Castle."
        },
        {
          "id": "ter-alba",
          "type": "death",
          "place": "Villa Ducal de Alba de Tormes, Crown of Castile",
          "historicalPlace": "Villa Ducal de Alba de Tormes, Crown of Castile",
          "modernPlace": "Convent of the Annunciation, Alba de Tormes, Salamanca, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 40.8286,
          "lng": -5.5142,
          "years": "1582",
          "importance": "primary",
          "summary": "Final Carmelite foundation where she died and where her incorrupt heart and relics rest."
        }
      ],
      "patronages": {
        "places": [
          "Spain",
          "Ávila"
        ],
        "professions": [
          "Lacemakers",
          "Chess Players",
          "Catholic Writers"
        ],
        "causes": [
          "Headache Sufferers",
          "Mental Prayer",
          "Loss of Parents"
        ]
      },
      "symbols": [
        "Flaming arrow / transverberated heart",
        "Dove",
        "Quill & book",
        "Carmelite habit"
      ],
      "associations": [
        {
          "targetId": "john-cross",
          "targetName": "St. John of the Cross",
          "relationType": "Co-Reformer",
          "note": "Recruited young John in 1567 to extend the Discalced Carmelite reform to friars."
        },
        {
          "targetId": "catherine-siena",
          "targetName": "St. Catherine of Siena",
          "relationType": "1970 Co-Doctor",
          "note": "Declared Doctors of the Church together in Fall 1970."
        },
        {
          "targetId": "ignatius-loyola",
          "targetName": "St. Ignatius of Loyola",
          "relationType": "1622 Co-Canonized Peer",
          "note": "Canonized on the same day in 1622; Jesuit directors guided her spiritual discernment."
        },
        {
          "targetId": "therese-lisieux",
          "targetName": "St. Thérèse of Lisieux",
          "relationType": "Order Mother",
          "note": "Thérèse belonged to the Discalced Carmelite reform founded by Teresa."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Multiformis sapientia Dei (1970 Doctor Homily) & 1622 Canonization",
          "authorOrBody": "Pope St. Paul VI / Pope Gregory XV",
          "year": "1622 / 1970",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/paul-vi/la/homilies/1970/documents/hf_p-vi_hom_19700927.html",
          "supports": [
            "First female Doctor of the Church",
            "1622 Canonization"
          ],
          "whyUsed": "Historic papal homily marking the first time a woman was named Doctor of the Church."
        },
        {
          "id": "S2",
          "title": "The Book of Her Life & The Interior Castle",
          "authorOrBody": "St. Teresa of Ávila",
          "year": "1565 / 1577",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Transverberation account",
            "St. Joseph foundation",
            "Prayer theology"
          ],
          "whyUsed": "Autobiographical and mystical classics written under obedience to her confessors.",
          "url": "https://www.ccel.org/ccel/teresa/life.html"
        },
        {
          "id": "S3",
          "title": "Teresa of Ávila: The Progress of a Soul",
          "authorOrBody": "Cathleen Medwick",
          "year": "1999",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "1582 Julian-Gregorian death date detail",
            "Alba de Tormes relic verification"
          ],
          "whyUsed": "Modern biography clarifying Spanish archival records and the 1582 calendar transition.",
          "url": "https://openlibrary.org/works/OL137898W/Teresa_of_Avila"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "The Way of Perfection & Book of Her Life",
          "context": "Liturgy of the Hours · Oct 15 Second Reading (St. Teresa)",
          "incipit": "Let nothing disturb you, let nothing frighten you; all things are passing, God alone never changes.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110202.html"
        },
        {
          "type": "Primary Writing",
          "title": "The Interior Castle (Las Moradas)",
          "context": "Mystical Treatise · 1577 (Toledo / Ávila)",
          "incipit": "Mental prayer is nothing else than an intimate sharing between friends, taking time to be alone with Him.",
          "url": "https://www.newadvent.org/cathen/14515b.htm"
        }
      ]
    },
    {
      "id": "john-cross",
      "name": "St. John of the Cross",
      "birthName": "Juan de Yepes y Álvarez",
      "latinOrTraditionalTitle": "Doctor Mysticus",
      "status": "Saint",
      "century": 16,
      "eraLabel": "16th c.",
      "stateInLife": "Priest, Friar & Poet",
      "religiousOrder": {
        "code": "O.C.D.",
        "name": "Discalced Carmelites"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Mystical Doctor"
      ],
      "doctorYear": 1926,
      "dates": {
        "birth": {
          "display": "Jun 24, 1542",
          "sortYear": 1542,
          "precision": "exact"
        },
        "death": {
          "display": "Dec 14, 1591",
          "sortYear": 1591,
          "monthDay": "12-14",
          "precision": "exact"
        },
        "beatification": {
          "display": "Jan 25, 1675",
          "year": 1675,
          "byPope": "Pope Clement X"
        },
        "canonization": {
          "display": "Dec 27, 1726",
          "year": 1726,
          "byPope": "Pope Benedict XIII",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Collaborating with Teresa of Ávila from 1567, John was imprisoned in a tiny Toledo convent closet by opponents of the Carmelite reform, where he composed parts of Spiritual Canticle before escaping.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Authored Ascent of Mount Carmel and Dark Night of the Soul, was canonized in 1726, and declared Doctor Mysticus by Pius XI in 1926.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "According to early Carmelite witness, a spoken image of Christ offered John any reward for his labors, to which he answered: 'Lord, to suffer and to be despised for you.'",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 12,
          "day": 14,
          "displayDate": "Dec 14",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Memorial on his death anniversary (Dec 14)"
        }
      ],
      "locations": [
        {
          "id": "joc-fontiveros",
          "type": "birth",
          "place": "Fontiveros (La Moraña), Crown of Castile",
          "historicalPlace": "Fontiveros (La Moraña), Crown of Castile",
          "modernPlace": "Fontiveros, Province of Ávila, Spain",
          "locationPrecision": "city",
          "modernCountry": "Spain",
          "lat": 40.9289,
          "lng": -4.9669,
          "years": "1542–1551",
          "importance": "notable",
          "summary": "Castilian village where he was born to an impoverished silk-weaver family."
        },
        {
          "id": "joc-toledo",
          "type": "ministry",
          "place": "Calced Carmelite Priory of Toledo, Habsburg Spain",
          "historicalPlace": "Calced Carmelite Priory of Toledo, Habsburg Spain",
          "modernPlace": "Toledo, Castilla-La Mancha, Spain",
          "locationPrecision": "city",
          "modernCountry": "Spain",
          "lat": 39.8576,
          "lng": -4.0205,
          "years": "1577–1578",
          "importance": "primary",
          "summary": "Site of his nine-month monastic imprisonment and poetic inspiration for Spiritual Canticle."
        },
        {
          "id": "joc-ubeda",
          "type": "death",
          "place": "Oratory of El Salvador, Úbeda, Kingdom of Jaén",
          "historicalPlace": "Oratory of El Salvador, Úbeda, Kingdom of Jaén",
          "modernPlace": "San Juan de la Cruz Museum, Úbeda, Andalusia, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 38.0114,
          "lng": -3.3712,
          "years": "1591",
          "importance": "primary",
          "summary": "Andalusian town where he died at midnight reciting the Psalms."
        },
        {
          "id": "joc-segovia",
          "type": "relics",
          "place": "Discalced Carmelite Convent, Segovia, Old Castile",
          "historicalPlace": "Discalced Carmelite Convent, Segovia, Old Castile",
          "modernPlace": "Tomb of San Juan de la Cruz, Segovia, Spain",
          "locationPrecision": "shrine",
          "modernCountry": "Spain",
          "lat": 40.9553,
          "lng": -4.1277,
          "years": "1593–present",
          "importance": "primary",
          "summary": "Chapel housing the main shrine of his relics (moved secretly from Úbeda)."
        }
      ],
      "patronages": {
        "places": [
          "Andalusia",
          "Segovia"
        ],
        "professions": [
          "Poets",
          "Mystics",
          "Spanish Literature"
        ],
        "causes": [
          "Contemplative Life",
          "Interior Purification"
        ]
      },
      "symbols": [
        "Cross & mountaintop diagram",
        "Quill",
        "Lily",
        "Carmelite cloak"
      ],
      "associations": [
        {
          "targetId": "teresa-avila",
          "targetName": "St. Teresa of Ávila",
          "relationType": "Co-Reformer & Friend",
          "note": "Opened the first reformed Discalced Carmelite friary at Duruelo at Teresa's request."
        },
        {
          "targetId": "therese-lisieux",
          "targetName": "St. Thérèse of Lisieux",
          "relationType": "Spiritual Teacher",
          "note": "Thérèse drew extensively on John's 'Living Flame of Love' in her final years."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Master of the Faith (Apostolic Letter, 400th Death Anniversary) & 1926 Doctor Decree",
          "authorOrBody": "Pope St. John Paul II / Pope Pius XI",
          "year": "1926 / 1990",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1990/documents/hf_jp-ii_apl_14121990_maestro-della-fede.html",
          "supports": [
            "1926 Doctor Mysticus title",
            "Dark Night theology",
            "Dec 14 date"
          ],
          "whyUsed": "Magisterial synthesis by John Paul II, who wrote his own doctoral thesis on John of the Cross."
        },
        {
          "id": "S2",
          "title": "Collected Works of St. John of the Cross",
          "authorOrBody": "St. John of the Cross (trans. Kieran Kavanaugh, O.C.D.)",
          "year": "1578–1591",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Toledo poetry",
            "Ascent & Dark Night treatises"
          ],
          "whyUsed": "Standard critical English translation of John's authentic prose and mystical poetry.",
          "url": "https://www.ccel.org/ccel/john_cross"
        },
        {
          "id": "S3",
          "title": "St. John of the Cross — Biographical Studies & Catholic Encyclopedia",
          "authorOrBody": "Crisógono de Jesús, O.C.D.",
          "year": "1958",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Segovia-Úbeda relic transfer",
            "Segovia cross vision"
          ],
          "whyUsed": "Archival Carmelite biography tracking beatification testimonies and relic history.",
          "url": "https://www.newadvent.org/cathen/08480a.htm"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "The Ascent of Mount Carmel (Book II, Ch. 22)",
          "context": "Liturgy of the Hours · Dec 14 Second Reading (St. John of the Cross)",
          "incipit": "In giving us his Son, his only Word, God spoke everything to us at once in this sole Word and has no more to say.",
          "url": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1990/documents/hf_jp-ii_apl_14121990_maestro-della-fede.html"
        },
        {
          "type": "Primary Writing",
          "title": "The Spiritual Canticle & Dark Night of the Soul",
          "context": "Mystical Poetry & Commentary · 1578–1585",
          "incipit": "In the evening of life, we will be examined on love.",
          "url": "https://www.newadvent.org/cathen/08480a.htm"
        }
      ]
    },
    {
      "id": "rose-lima",
      "name": "St. Rose of Lima",
      "birthName": "Isabel Flores de Oliva",
      "latinOrTraditionalTitle": "First Canonized Saint of the Americas",
      "status": "Saint",
      "century": 17,
      "eraLabel": "16th–17th c.",
      "stateInLife": "Lay Tertiary & Mystic",
      "religiousOrder": {
        "code": "O.P.",
        "name": "Order of Preachers (Dominican Tertiary)"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Patroness of Latin America & the Philippines"
      ],
      "dates": {
        "birth": {
          "display": "Apr 20, 1586",
          "sortYear": 1586,
          "precision": "exact"
        },
        "death": {
          "display": "Aug 24, 1617",
          "sortYear": 1617,
          "monthDay": "08-23",
          "precision": "exact"
        },
        "beatification": {
          "display": "Apr 15, 1668",
          "year": 1668,
          "byPope": "Pope Clement IX"
        },
        "canonization": {
          "display": "Apr 12, 1671",
          "year": 1671,
          "byPope": "Pope Clement X",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Living at home in Lima as a Dominican tertiary, Rose supported her impoverished family through lace-making and gardening while caring for sick and indigenous neighbors in a small backyard room.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Canonized in 1671 by Pope Clement X, she became the first person born in the Americas to be formally canonized by the Catholic Church.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "She earned the name 'Rose' after an infant glowed like a rose, and colonial tradition credits her prayers with sparing Lima from a 1615 Dutch corsair attack.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 8,
          "day": 23,
          "displayDate": "Aug 23",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Optional Memorial (Feast in Peru & Latin America)"
        }
      ],
      "locations": [
        {
          "id": "rose-lima-birth",
          "type": "birth",
          "place": "Ciudad de los Reyes (Lima), Viceroyalty of Peru",
          "historicalPlace": "Ciudad de los Reyes (Lima), Viceroyalty of Peru",
          "modernPlace": "Sanctuary of Santa Rosa (Av. Tacna), Lima, Peru",
          "locationPrecision": "shrine",
          "modernCountry": "Peru",
          "lat": -12.0422,
          "lng": -77.0342,
          "years": "1586–1617",
          "importance": "primary",
          "summary": "Family garden and small hermitage where she lived, gardened, and served the poor."
        },
        {
          "id": "rose-lima-relics",
          "type": "relics",
          "place": "Convento del Santísimo Rosario, Viceroyalty of Peru",
          "historicalPlace": "Convento del Santísimo Rosario, Viceroyalty of Peru",
          "modernPlace": "Basilica of Santo Domingo, Lima, Peru",
          "locationPrecision": "shrine",
          "modernCountry": "Peru",
          "lat": -12.0439,
          "lng": -77.0322,
          "years": "1617–present",
          "importance": "primary",
          "summary": "Dominican basilica shrine housing her skull and major relics alongside St. Martín de Porres."
        }
      ],
      "patronages": {
        "places": [
          "Peru",
          "Latin America",
          "Philippines",
          "Santa Rosa, CA"
        ],
        "professions": [
          "Florists",
          "Gardeners",
          "Embroiderers"
        ],
        "causes": [
          "Reconciliation",
          "Against Vanity",
          "Indigenous Welfare"
        ]
      },
      "symbols": [
        "Crown of roses & thorns",
        "Anchor",
        "Needlework",
        "Christ Child"
      ],
      "associations": [
        {
          "targetId": "catherine-siena",
          "targetName": "St. Catherine of Siena",
          "relationType": "Spiritual Exemplar",
          "note": "Took Catherine as her primary model of Dominican lay mysticism."
        },
        {
          "targetId": "miguel-pro",
          "targetName": "Bl. Miguel Agustín Pro",
          "relationType": "Latin American Witness",
          "note": "Both represent landmark chapters of Catholic holiness in the Americas."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "1671 Canonization (Sacrosancta Romana Ecclesia) & Papal Addresses in Lima",
          "authorOrBody": "Pope Clement X / Congregation for Divine Worship",
          "year": "1671 / 2004",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "First canonized saint of the Americas",
            "Lima charitable service",
            "Feast dates"
          ],
          "whyUsed": "Official papal canonization record confirming her 1671 elevation and hemispheric patronage.",
          "url": "https://www.vatican.va/content/francesco/en/speeches/2018/january/documents/papa-francesco_20180121_peru-vespri.html"
        },
        {
          "id": "S2",
          "title": "Apostolic Process of Lima (1617–1618 Witness Depositions)",
          "authorOrBody": "Archdiocese of Lima Inquest",
          "year": "1617–1618",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Garden hermitage life",
            "Care for sick & enslaved neighbors",
            "Aug 24 death"
          ],
          "whyUsed": "Contemporary sworn testimonies gathered immediately after her death in Lima.",
          "url": "https://www.newadvent.org/cathen/13192c.htm"
        },
        {
          "id": "S3",
          "title": "Vida de Santa Rosa de Santa María (Leonard Hansen, O.P.)",
          "authorOrBody": "Leonard Hansen, O.P.",
          "year": "1664",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Infant rose glow",
            "1615 corsair deliverance tradition"
          ],
          "whyUsed": "Influential seventeenth-century chronicle documenting colonial Limeño devotional traditions.",
          "url": "https://archive.org/details/vitamirabilisetm00hans"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Writings on Patience & the Cross",
          "context": "Liturgy of the Hours · Aug 23 Second Reading (St. Rose of Lima)",
          "incipit": "Let all know that grace follows tribulation; without the burden of afflictions it is impossible to reach grace.",
          "url": "https://www.newadvent.org/cathen/13192c.htm"
        },
        {
          "type": "Primary Writing",
          "title": "Spiritual Notebook & Mercy Notes (Escritos)",
          "context": "Lima Archival Fragments · c. 1610–1617",
          "incipit": "Apart from the cross there is no other ladder by which we may get to heaven.",
          "url": "https://www.vatican.va/content/francesco/en/speeches/2018/january/documents/papa-francesco_20180121_peru-vespri.html"
        }
      ]
    },
    {
      "id": "therese-lisieux",
      "name": "St. Thérèse of Lisieux",
      "birthName": "Marie-Françoise-Thérèse Martin",
      "latinOrTraditionalTitle": "The Little Flower (Doctor Amoris)",
      "status": "Saint",
      "century": 19,
      "eraLabel": "19th c.",
      "stateInLife": "Carmelite Nun",
      "religiousOrder": {
        "code": "O.C.D.",
        "name": "Discalced Carmelites"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Doctor of the Church",
        "Co-Patroness of Missions"
      ],
      "doctorYear": 1997,
      "dates": {
        "birth": {
          "display": "Jan 2, 1873",
          "sortYear": 1873,
          "precision": "exact"
        },
        "death": {
          "display": "Sep 30, 1897",
          "sortYear": 1897,
          "monthDay": "09-30",
          "precision": "exact"
        },
        "beatification": {
          "display": "Apr 29, 1923",
          "year": 1923,
          "byPope": "Pope Pius XI"
        },
        "canonization": {
          "display": "May 17, 1925",
          "year": 1925,
          "byPope": "Pope Pius XI",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Entering Lisieux Carmel at age fifteen after petitioning Pope Leo XIII in Rome, Thérèse articulated the 'Little Way' of childlike trust in her manuscripts (Story of a Soul) before dying of tuberculosis at twenty-four.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Canonized in 1925, she was named Co-Patroness of Missions in 1927 and the youngest Doctor of the Church in 1997.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Her deathbed promise to 'spend my heaven doing good on earth' and let fall 'a shower of roses' sparked worldwide devotion associating answered prayers with unexpected roses.",
          "sourceRefs": [
            "S2",
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 10,
          "day": 1,
          "displayDate": "Oct 1",
          "calendar": "General Roman Calendar",
          "rank": "Obligatory Memorial",
          "color": "White",
          "note": "Universal Memorial of St. Thérèse of the Child Jesus"
        }
      ],
      "locations": [
        {
          "id": "ther-alencon",
          "type": "birth",
          "place": "Alençon (Rue Saint-Blaise), French Third Republic",
          "historicalPlace": "Alençon (Rue Saint-Blaise), French Third Republic",
          "modernPlace": "Martin Family Home, Alençon, Normandy, France",
          "locationPrecision": "city",
          "modernCountry": "France",
          "lat": 48.4317,
          "lng": 0.0897,
          "years": "1873–1877",
          "importance": "major",
          "summary": "Birthplace where her canonized parents Louis and Zélie Martin raised her early childhood."
        },
        {
          "id": "ther-rome",
          "type": "ministry",
          "place": "Apostolic Palace, Vatican (Pontificate of Leo XIII)",
          "historicalPlace": "Apostolic Palace, Vatican (Pontificate of Leo XIII)",
          "modernPlace": "Vatican City",
          "locationPrecision": "shrine",
          "modernCountry": "Vatican City",
          "lat": 41.9036,
          "lng": 12.4545,
          "years": "1887",
          "importance": "notable",
          "summary": "Boldly broke protocol at age 14 to ask Pope Leo XIII for permission to enter Carmel early."
        },
        {
          "id": "ther-lisieux",
          "type": "death",
          "place": "Carmel of Lisieux, Calvados, French Third Republic",
          "historicalPlace": "Carmel of Lisieux, Calvados, French Third Republic",
          "modernPlace": "Carmel & Basilica of Sainte-Thérèse, Lisieux, France",
          "locationPrecision": "shrine",
          "modernCountry": "France",
          "lat": 49.1394,
          "lng": 0.2367,
          "years": "1877–1897 / Relics",
          "importance": "primary",
          "summary": "Norman town of Les Buissonnets, the Carmel where she died, and her monumental pilgrimage Basilica."
        }
      ],
      "patronages": {
        "places": [
          "France",
          "Russia",
          "Alaska"
        ],
        "professions": [
          "Florists",
          "Aviators",
          "Missionaries"
        ],
        "causes": [
          "Foreign Missions",
          "Tuberculosis",
          "HIV/AIDS Sufferers"
        ]
      },
      "symbols": [
        "Roses",
        "Crucifix clasped to chest",
        "Carmelite veil",
        "Scroll"
      ],
      "associations": [
        {
          "targetId": "teresa-avila",
          "targetName": "St. Teresa of Ávila",
          "relationType": "Carmelite Reformer",
          "note": "Entered the Discalced Carmelite tradition established by Teresa."
        },
        {
          "targetId": "john-cross",
          "targetName": "St. John of the Cross",
          "relationType": "Mystical Mentor",
          "note": "Read John's writings eagerly at age 17–18 as spiritual nourishment."
        },
        {
          "targetId": "francis-xavier",
          "targetName": "St. Francis Xavier",
          "relationType": "Co-Patron of Missions",
          "note": "Jointly named universal co-patrons of missions despite Thérèse never leaving Europe."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Divini Amoris Scientia (Apostolic Letter Naming St. Thérèse Doctor of the Church)",
          "authorOrBody": "Pope St. John Paul II",
          "year": "1997",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html",
          "supports": [
            "1997 Doctor title",
            "Little Way theology",
            "1925 canonization & 1927 mission patronage"
          ],
          "whyUsed": "Magisterial declaration justifying why a 24-year-old cloistered nun merited the title Doctor of the Church."
        },
        {
          "id": "S2",
          "title": "Story of a Soul (Manuscripts A, B, C — Critical Edition)",
          "authorOrBody": "St. Thérèse of Lisieux (ed. John Clarke, O.C.D.)",
          "year": "1895–1897 / 1996",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "1887 Rome petition",
            "Little Way doctrine",
            "Shower of roses quote"
          ],
          "whyUsed": "Unedited critical manuscripts restoring Thérèse's authentic prose prior to early editorial polishing.",
          "url": "https://www.ccel.org/ccel/therese/soul.html"
        },
        {
          "id": "S3",
          "title": "Thérèse of Lisieux: A Discovery of Love (C’est la confiance 2023 Context)",
          "authorOrBody": "Pope Francis / Lisieux Carmelite Archives",
          "year": "2023",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/francesco/en/apost_exhortations/documents/20231015-santateresa-delbambinogesu.html",
          "supports": [
            "150th birth anniversary synthesis",
            "Continuing liturgical influence"
          ],
          "whyUsed": "2023 Apostolic Exhortation C'est la confiance confirming her central place in contemporary Catholic spirituality."
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Story of a Soul (Manuscript B: My Vocation Is Love)",
          "context": "Liturgy of the Hours · Oct 1 Second Reading (St. Thérèse)",
          "incipit": "In the heart of the Church, my Mother, I shall be Love! Thus I shall be everything and my dream will be realized.",
          "url": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html"
        },
        {
          "type": "Primary Writing",
          "title": "Story of a Soul (Manuscripts A, B, C) & Act of Oblation",
          "context": "Autobiographical Manuscripts · 1895–1897",
          "incipit": "I offer myself as a victim of holocaust to your merciful love, begging you to consume me ceaselessly.",
          "url": "https://www.vatican.va/content/francesco/en/apost_exhortations/documents/20231015-santateresa-delbambinogesu.html"
        }
      ]
    },
    {
      "id": "josephine-bakhita",
      "name": "St. Josephine Bakhita",
      "birthName": "Bakhita (Birth name forgotten through trauma)",
      "latinOrTraditionalTitle": "Universal Sister (Madre Moretta)",
      "status": "Saint",
      "century": 20,
      "eraLabel": "19th–20th c.",
      "stateInLife": "Religious Sister",
      "religiousOrder": {
        "code": "F.D.C.C.",
        "name": "Canossian Daughters of Charity"
      },
      "isMartyr": false,
      "ecclesialTitles": [
        "Patroness of Trafficking Survivors"
      ],
      "dates": {
        "birth": {
          "display": "c. 1869 (Olgossa, Darfur)",
          "sortYear": 1869,
          "precision": "circa"
        },
        "death": {
          "display": "Feb 8, 1947",
          "sortYear": 1947,
          "monthDay": "02-08",
          "precision": "exact"
        },
        "beatification": {
          "display": "May 17, 1992",
          "year": 1992,
          "byPope": "Pope St. John Paul II"
        },
        "canonization": {
          "display": "Oct 1, 2000",
          "year": 2000,
          "byPope": "Pope St. John Paul II",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Kidnapped into slavery in Darfur as a child and repeatedly sold, Bakhita was brought to Italy in 1885, won her legal freedom in a Venetian court in 1889, and professed vows as a Canossian Sister in 1896.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Serving quietly as doorkeeper and cook in Schio for forty-five years, she was canonized by St. John Paul II in 2000 and is remembered annually by the Church's Day of Prayer Against Human Trafficking.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Witnesses reported that when asked what she would do if she met her former kidnappers, Bakhita said she would kneel and kiss their hands because, through that suffering, she came to know Christ.",
          "sourceRefs": [
            "S2"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 2,
          "day": 8,
          "displayDate": "Feb 8",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Universal Optional Memorial (added 2001); World Day Against Human Trafficking"
        }
      ],
      "locations": [
        {
          "id": "bakh-olgossa",
          "type": "birth",
          "place": "Olgossa Village (Jebel Agul), Sultanate of Darfur",
          "historicalPlace": "Olgossa Village (Jebel Agul), Sultanate of Darfur",
          "modernPlace": "Olgossa (near Nyala), South Darfur, Sudan",
          "locationPrecision": "region",
          "modernCountry": "Sudan",
          "lat": 12.1833,
          "lng": 24.8833,
          "years": "c. 1869–1877",
          "importance": "major",
          "summary": "Daju village near Nyala where she lived before being abducted by slave traders."
        },
        {
          "id": "bakh-khartoum",
          "type": "ministry",
          "place": "Khartoum, Turco-Egyptian Sudan",
          "historicalPlace": "Khartoum, Turco-Egyptian Sudan",
          "modernPlace": "Khartoum, Sudan",
          "locationPrecision": "city",
          "modernCountry": "Sudan",
          "lat": 15.5007,
          "lng": 32.5599,
          "years": "c. 1883–1885",
          "importance": "notable",
          "summary": "Sold here to Italian vice-consul Callisto Legnani, who treated her kindly and brought her to Italy."
        },
        {
          "id": "bakh-venice",
          "type": "ministry",
          "place": "Catechumenate of the Canossian Daughters, Kingdom of Italy",
          "historicalPlace": "Catechumenate of the Canossian Daughters, Kingdom of Italy",
          "modernPlace": "Istituto dei Catecumeni (Dorsoduro), Venice, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 45.4371,
          "lng": 12.3326,
          "years": "1888–1896",
          "importance": "primary",
          "summary": "Won legal emancipation under Italian law in 1889 and was baptized Josephine Margaret Fortunata in 1890."
        },
        {
          "id": "bakh-schio",
          "type": "death",
          "place": "Canossian Motherhouse of Schio, Kingdom of Italy",
          "historicalPlace": "Canossian Motherhouse of Schio, Kingdom of Italy",
          "modernPlace": "Tempio Canossiano, Schio, Veneto, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 45.7128,
          "lng": 11.3589,
          "years": "1902–1947",
          "importance": "primary",
          "summary": "Town near Vicenza where she served for 45 years and rests in the Canossian shrine."
        }
      ],
      "patronages": {
        "places": [
          "Sudan",
          "South Sudan",
          "Schio"
        ],
        "professions": [
          "Hospitality Workers",
          "Social Advocates"
        ],
        "causes": [
          "Survivors of Human Trafficking",
          "Abolition of Slavery",
          "Forgiveness"
        ]
      },
      "symbols": [
        "Broken iron chains",
        "Canossian habit",
        "Crucifix",
        "Keys"
      ],
      "associations": [
        {
          "targetId": "john-paul-ii",
          "targetName": "St. John Paul II",
          "relationType": "Canonized by Pope",
          "note": "Beatified (1992) and canonized (2000) by St. John Paul II during the Great Jubilee."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Canonization Homily (Oct 1, 2000) & Spe Salvi (§3)",
          "authorOrBody": "Pope St. John Paul II / Pope Benedict XVI",
          "year": "2000 / 2007",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/benedict-xvi/en/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html",
          "supports": [
            "2000 Canonization",
            "Theological witness of hope in Spe Salvi"
          ],
          "whyUsed": "Benedict XVI dedicated paragraph 3 of Spe Salvi to Bakhita's liberation from slavery into Christian hope."
        },
        {
          "id": "S2",
          "title": "Storia Meravigliosa (Dictated Autobiography, 1930)",
          "authorOrBody": "Ida Zanolini (from Bakhita's dictation)",
          "year": "1931",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Darfur childhood",
            "Venetian emancipation court ruling",
            "Forgiveness statement"
          ],
          "whyUsed": "Firsthand account dictated in simple Italian by Bakhita under obedience to her superiors.",
          "url": "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20001001_bakhita_en.html"
        },
        {
          "id": "S3",
          "title": "Roman Martyrology (Feb 8) & Holy See Anti-Trafficking Observance",
          "authorOrBody": "Congregation for Divine Worship",
          "year": "2004 / 2015",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Feb 8 Optional Memorial",
            "International Day of Prayer designation"
          ],
          "whyUsed": "Official liturgical grounding for her feast and anti-trafficking patronage.",
          "url": "https://www.vatican.va/content/francesco/en/messages/pont-messages/2024/documents/francis_20240208_messaggio-giornata-contro-la-tratta.html"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Spe Salvi (§3) & Dictated Autobiography",
          "context": "Liturgy of the Hours · Feb 8 Reading (St. Josephine Bakhita / Benedict XVI)",
          "incipit": "I am definitively loved, and whatever happens to me, I am awaited by this Love.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html"
        },
        {
          "type": "Primary Writing",
          "title": "Storia Meravigliosa (Dictated Memoirs)",
          "context": "Primary Testimony · Schio (1930)",
          "incipit": "The Lord has loved me so much; we must love everyone and have compassion for all.",
          "url": "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20001001_bakhita_en.html"
        }
      ]
    },
    {
      "id": "miguel-pro",
      "name": "Bl. Miguel Agustín Pro",
      "birthName": "José Ramón Miguel Agustín Pro Juárez",
      "latinOrTraditionalTitle": "Martyr of Cristero Mexico",
      "status": "Blessed",
      "century": 20,
      "eraLabel": "20th c.",
      "stateInLife": "Priest & Friar",
      "religiousOrder": {
        "code": "S.J.",
        "name": "Society of Jesus (Jesuits)"
      },
      "isMartyr": true,
      "martyrdomNote": "Executed by firing squad without trial in Mexico City on November 23, 1927 under President Calles.",
      "ecclesialTitles": [
        "Martyr",
        "Priest"
      ],
      "dates": {
        "birth": {
          "display": "Jan 13, 1891",
          "sortYear": 1891,
          "precision": "exact"
        },
        "death": {
          "display": "Nov 23, 1927",
          "sortYear": 1927,
          "monthDay": "11-23",
          "precision": "exact"
        },
        "beatification": {
          "display": "Sep 25, 1988",
          "year": 1988,
          "byPope": "Pope St. John Paul II"
        },
        "canonization": {
          "display": "Beatified (1988)",
          "year": null,
          "byPope": null,
          "mode": "Pending (Blessed)"
        }
      },
      "historicalFacts": [
        {
          "text": "Ordained in Belgium in 1925, Jesuit priest Miguel Pro returned to Mexico during anti-clerical persecution, celebrating clandestine Masses in disguises before being arrested and shot without trial in November 1927.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "Photographed by government order extending his arms like a cross and shouting '¡Viva Cristo Rey!', he was beatified as a martyr in 1988.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Mexican popular piety delights in stories of Father Pro slipping past police checkpoints dressed as a mechanic, dapper cyclist, or beggar to bring the Eucharist to hidden families.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 11,
          "day": 23,
          "displayDate": "Nov 23",
          "calendar": "Roman Martyrology / Proper",
          "rank": "Optional Memorial",
          "color": "Red",
          "note": "Observed in Mexico, United States (Diocesan/Optional), and Society of Jesus"
        }
      ],
      "locations": [
        {
          "id": "pro-guadalupe",
          "type": "birth",
          "place": "Mineral de Guadalupe, Zacatecas, Porfirian Mexico",
          "historicalPlace": "Mineral de Guadalupe, Zacatecas, Porfirian Mexico",
          "modernPlace": "Guadalupe, Zacatecas, Mexico",
          "locationPrecision": "city",
          "modernCountry": "Mexico",
          "lat": 22.7495,
          "lng": -102.5194,
          "years": "1891–1911",
          "importance": "major",
          "summary": "Silver-mining region where he was born before entering the Jesuit novitiate."
        },
        {
          "id": "pro-enghien",
          "type": "ministry",
          "place": "Maison Saint-Augustin (Exiled Mexican Jesuit Scholasticate), Kingdom of Belgium",
          "historicalPlace": "Maison Saint-Augustin (Exiled Mexican Jesuit Scholasticate), Kingdom of Belgium",
          "modernPlace": "Enghien, Hainaut, Belgium",
          "locationPrecision": "city",
          "modernCountry": "Belgium",
          "lat": 50.6929,
          "lng": 4.0376,
          "years": "1924–1926",
          "importance": "notable",
          "summary": "Exiled Jesuit seminary in Belgium where he was ordained a priest in 1925."
        },
        {
          "id": "pro-mexicocity",
          "type": "death",
          "place": "Inspección General de Policía, Post-Revolutionary Mexico City",
          "historicalPlace": "Inspección General de Policía, Post-Revolutionary Mexico City",
          "modernPlace": "Parroquia de la Sagrada Familia (Colonia Roma), Mexico City, Mexico",
          "locationPrecision": "shrine",
          "modernCountry": "Mexico",
          "lat": 19.4195,
          "lng": -99.1605,
          "years": "1926–1927 / Relics",
          "importance": "primary",
          "summary": "Site of clandestine ministry, firing-squad execution at police headquarters, and burial shrine."
        }
      ],
      "patronages": {
        "places": [
          "Mexico",
          "Zacatecas"
        ],
        "professions": [
          "Secret Ministers",
          "Actors / Disguised Workers"
        ],
        "causes": [
          "Religious Freedom",
          "Persecuted Christians"
        ]
      },
      "symbols": [
        "Outstretched cruciform arms",
        "Rosary",
        "Chalice",
        "Mechanic's cap"
      ],
      "associations": [
        {
          "targetId": "ignatius-loyola",
          "targetName": "St. Ignatius of Loyola",
          "relationType": "Order Founder",
          "note": "Entered the Society of Jesus in 1911 and died as a faithful Jesuit priest."
        },
        {
          "targetId": "john-paul-ii",
          "targetName": "St. John Paul II",
          "relationType": "Beatified by Pope",
          "note": "Beatified at St. Peter's Basilica by St. John Paul II on September 25, 1988."
        },
        {
          "targetId": "rose-lima",
          "targetName": "St. Rose of Lima",
          "relationType": "Americas Witness",
          "note": "Represents 20th-century Latin American martyrdom alongside colonial-era American saints."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Beatification Homily for Miguel Agustín Pro & 5 Companions (Sep 25, 1988)",
          "authorOrBody": "Pope St. John Paul II",
          "year": "1988",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/john-paul-ii/es/homilies/1988/documents/hf_jp-ii_hom_19880925_beatificazione.html",
          "supports": [
            "1988 Martyr Beatification",
            "Nov 23 execution without trial",
            "Viva Cristo Rey witness"
          ],
          "whyUsed": "Official papal beatification act formally recognizing his death in odium fidei."
        },
        {
          "id": "S2",
          "title": "Roman Martyrology (Nov 23) & Dicastery for the Causes of Saints Profile",
          "authorOrBody": "Dicastery for the Causes of Saints / CDWDS",
          "year": "2004",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Liturgical status as Blessed",
            "Mexico & S.J. memorial"
          ],
          "whyUsed": "Establishes his liturgical standing on local Mexican and Jesuit calendars.",
          "url": "https://www.causesanti.va/it/santi-e-beati/miguel-agustin-pro.html"
        },
        {
          "id": "S3",
          "title": "Blessed Miguel Agustín Pro — Society of Jesus Biographical Archive",
          "authorOrBody": "Society of Jesus (Jesuits Global)",
          "year": "1997",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "1927 Execution photography",
            "Clandestine pastoral disguises"
          ],
          "whyUsed": "Draws on preserved archival photographs and eyewitness accounts of his Mexico City ministry.",
          "url": "https://www.jesuits.global/saint/blessed-miguel-agustin-pro/"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Beatification Homily (Sep 25, 1988)",
          "context": "Proper Liturgical Reading · Nov 23 (Pope St. John Paul II)",
          "incipit": "Neither suffering nor prison could extinguish the apostolic joy with which Father Pro served Christ's hidden Church.",
          "url": "https://www.vatican.va/content/john-paul-ii/es/homilies/1988/documents/hf_jp-ii_hom_19880925_beatificazione.html"
        },
        {
          "type": "Letters / Rule",
          "title": "Letters from Exile & Final Prison Correspondence",
          "context": "Jesuit Archival Letters · 1924–1927",
          "incipit": "May my sacrifice obtain peace for Mexico and strength for our persecuted brothers and sisters.",
          "url": "https://www.jesuits.org/"
        }
      ]
    },
    {
      "id": "john-paul-ii",
      "name": "St. John Paul II",
      "birthName": "Karol Józef Wojtyła",
      "latinOrTraditionalTitle": "The Pilgrim Pope",
      "status": "Saint",
      "century": 20,
      "eraLabel": "20th–21st c.",
      "stateInLife": "Pope",
      "religiousOrder": null,
      "isMartyr": false,
      "ecclesialTitles": [
        "Pope",
        "Archbishop of Kraków"
      ],
      "dates": {
        "birth": {
          "display": "May 18, 1920",
          "sortYear": 1920,
          "precision": "exact"
        },
        "death": {
          "display": "Apr 2, 2005",
          "sortYear": 2005,
          "monthDay": "10-22",
          "precision": "exact"
        },
        "beatification": {
          "display": "May 1, 2011",
          "year": 2011,
          "byPope": "Pope Benedict XVI"
        },
        "canonization": {
          "display": "Apr 27, 2014",
          "year": 2014,
          "byPope": "Pope Francis",
          "mode": "Formal"
        }
      },
      "historicalFacts": [
        {
          "text": "Ordained in Kraków during post-war communism, Karol Wojtyła was elected the first non-Italian Pope in 455 years in 1978, surviving a 1981 assassination attempt while authoring 14 encyclicals and visiting 129 countries.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "He founded World Youth Day, promulgated the Catechism of the Catholic Church, and was canonized in 2014 alongside Pope St. John XXIII.",
          "sourceRefs": [
            "S1"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "Devotion honors his personal attribution of survival on May 13, 1981 to Our Lady of Fátima—leading him to embed the assassin's bullet in the crown of Fátima's statue.",
          "sourceRefs": [
            "S3"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 10,
          "day": 22,
          "displayDate": "Oct 22",
          "calendar": "General Roman Calendar",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Commemorates his Oct 22, 1978 Papal Inauguration Mass ('Be Not Afraid')"
        }
      ],
      "locations": [
        {
          "id": "jp2-wadowice",
          "type": "birth",
          "place": "Wadowice, Second Polish Republic",
          "historicalPlace": "Wadowice, Second Polish Republic",
          "modernPlace": "Family Home Museum & Basilica, Wadowice, Poland",
          "locationPrecision": "city",
          "modernCountry": "Poland",
          "lat": 49.8833,
          "lng": 19.4936,
          "years": "1920–1938",
          "importance": "major",
          "summary": "Polish town where he was baptized, educated, and raised by his devout father."
        },
        {
          "id": "jp2-krakow",
          "type": "ministry",
          "place": "Archdiocese of Kraków (Occupied & Postwar Poland)",
          "historicalPlace": "Archdiocese of Kraków (Occupied & Postwar Poland)",
          "modernPlace": "Wawel Cathedral & Sanctuary of St. John Paul II, Kraków, Poland",
          "locationPrecision": "city",
          "modernCountry": "Poland",
          "lat": 50.0547,
          "lng": 19.9355,
          "years": "1938–1978",
          "importance": "primary",
          "summary": "Underground seminary, university professorship, and 20 years as Bishop and Cardinal Archbishop."
        },
        {
          "id": "jp2-vatican",
          "type": "death",
          "place": "Apostolic See, Vatican City",
          "historicalPlace": "Apostolic See, Vatican City",
          "modernPlace": "Chapel of St. Sebastian, St. Peter's Basilica, Vatican City",
          "locationPrecision": "shrine",
          "modernCountry": "Vatican City",
          "lat": 41.9022,
          "lng": 12.4539,
          "years": "1978–2005 / Relics",
          "importance": "primary",
          "summary": "Seat of his 26-year pontificate; entombed in the Chapel of St. Sebastian."
        }
      ],
      "patronages": {
        "places": [
          "Poland",
          "Kraków"
        ],
        "professions": [
          "Youth Ministers",
          "Philosophers",
          "Athletes"
        ],
        "causes": [
          "World Youth Day",
          "Families",
          "Human Dignity"
        ]
      },
      "symbols": [
        "Papal ferula (bent crucifix)",
        "Totus Tuus motto",
        "White cassock",
        "Keys of Peter"
      ],
      "associations": [
        {
          "targetId": "peter",
          "targetName": "St. Peter the Apostle",
          "relationType": "Predecessor in Petrine Office",
          "note": "Served as 264th Bishop of Rome and rests within St. Peter's Basilica."
        },
        {
          "targetId": "josephine-bakhita",
          "targetName": "St. Josephine Bakhita",
          "relationType": "Canonized in 2000",
          "note": "John Paul II canonized Bakhita, and also beatified Fra Angelico and Miguel Pro."
        },
        {
          "targetId": "chiara-badano",
          "targetName": "Bl. Chiara Luce Badano",
          "relationType": "Contemporary Youth Mentor",
          "note": "Chiara Badano's generation was shaped by John Paul II's World Youth Day outreach."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Canonization Homily of John XXIII and John Paul II & Oct 22 Feast Decree",
          "authorOrBody": "Pope Francis / Congregation for Divine Worship",
          "year": "2014",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/francesco/en/homilies/2014/documents/papa-francesco_20140427_omelia-canonizzazioni.html",
          "supports": [
            "Apr 27, 2014 canonization",
            "Oct 22 Optional Memorial",
            "Witness of mercy & family"
          ],
          "whyUsed": "Authoritative canonization homily and liturgical decree setting his universal memorial."
        },
        {
          "id": "S2",
          "title": "Insegnamenti di Giovanni Paolo II & Catechism Promulgation (Fidei Depositum)",
          "authorOrBody": "Holy See Press Office",
          "year": "1978–2005",
          "tier": "Magisterial",
          "isMagisterial": true,
          "supports": [
            "14 encyclicals",
            "129 international visits",
            "World Youth Day"
          ],
          "whyUsed": "Primary Vatican record of his historic pontificate and teaching corpus.",
          "url": "https://www.vatican.va/content/john-paul-ii/en/apostolic_constitutions/documents/hf_jp-ii_apc_19921011_fidei-depositum.html"
        },
        {
          "id": "S3",
          "title": "Witness to Hope: The Biography of Pope John Paul II",
          "authorOrBody": "George Weigel",
          "year": "1999 / 2005",
          "tier": "Scholarly Reference",
          "isMagisterial": false,
          "supports": [
            "Wadowice & Kraków chronology",
            "Fátima bullet placement"
          ],
          "whyUsed": "Comprehensive English-language biography utilizing extensive Polish and Vatican interviews.",
          "url": "https://archive.org/details/witnesstohopebio00weig_0"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Inauguration Homily ('Be Not Afraid', Oct 22, 1978)",
          "context": "Liturgy of the Hours · Oct 22 Second Reading (St. John Paul II)",
          "incipit": "Do not be afraid! Open wide the doors for Christ; open to his saving power the boundaries of states and cultures.",
          "url": "https://www.vatican.va/content/john-paul-ii/en/homilies/1978/documents/hf_jp-ii_hom_19781022_inizio-pontificato.html"
        },
        {
          "type": "Primary Writing",
          "title": "Redemptor Hominis & Novo Millennio Ineunte",
          "context": "Papal Magisterial Corpus · 1979 / 2001",
          "incipit": "Christ the Redeemer fully reveals man to himself and brings light to every human vocation.",
          "url": "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_04031979_redemptor-hominis.html"
        }
      ]
    },
    {
      "id": "chiara-badano",
      "name": "Bl. Chiara Luce Badano",
      "birthName": "Chiara Badano",
      "latinOrTraditionalTitle": "Luce (Light) — Focolare Youth Witness",
      "status": "Blessed",
      "century": 20,
      "eraLabel": "20th c.",
      "stateInLife": "Lay Youth",
      "religiousOrder": null,
      "isMartyr": false,
      "ecclesialTitles": [
        "Youth Witness",
        "Focolare Movement"
      ],
      "dates": {
        "birth": {
          "display": "Oct 29, 1971",
          "sortYear": 1971,
          "precision": "exact"
        },
        "death": {
          "display": "Oct 7, 1990",
          "sortYear": 1990,
          "monthDay": "10-07",
          "precision": "exact"
        },
        "beatification": {
          "display": "Sep 25, 2010",
          "year": 2010,
          "byPope": "Pope Benedict XVI"
        },
        "canonization": {
          "display": "Beatified (2010)",
          "year": null,
          "byPope": null,
          "mode": "Pending (Blessed)"
        }
      },
      "historicalFacts": [
        {
          "text": "An Italian teenager active in the Focolare Movement, Chiara endured metastatic osteogenic sarcoma from age seventeen, refusing heavy morphine so she could offer her suffering lucidly before dying at eighteen.",
          "sourceRefs": [
            "S1",
            "S2"
          ]
        },
        {
          "text": "She was beatified in Rome in September 2010 after the recognition of a miraculous healing, becoming a patronal model for modern Catholic youth.",
          "sourceRefs": [
            "S1",
            "S3"
          ]
        }
      ],
      "traditionFacts": [
        {
          "text": "She asked to be buried in a white wedding dress telling her mother, 'When you get me ready, keep repeating: Chiara Luce now sees Jesus,' while Focolare founder Chiara Lubich gave her the name 'Luce.'",
          "sourceRefs": [
            "S2"
          ]
        }
      ],
      "feastDays": [
        {
          "month": 10,
          "day": 29,
          "displayDate": "Oct 29",
          "calendar": "Roman Martyrology / Proper",
          "rank": "Optional Memorial",
          "color": "White",
          "note": "Diocese of Acqui & Focolare Movement (chosen on her birthday since Oct 7 is Our Lady of the Rosary)"
        }
      ],
      "locations": [
        {
          "id": "chiara-sassello",
          "type": "death",
          "place": "Sassello, Province of Savona, Italian Republic",
          "historicalPlace": "Sassello, Province of Savona, Italian Republic",
          "modernPlace": "Sassello Cemetery & Parish, Liguria, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 44.4789,
          "lng": 8.4903,
          "years": "1971–1990 / Tomb",
          "importance": "primary",
          "summary": "Ligurian hill village where she was born, died peacefully at home, and is buried."
        },
        {
          "id": "chiara-savona",
          "type": "ministry",
          "place": "Savona, Liguria, Italian Republic",
          "historicalPlace": "Savona, Liguria, Italian Republic",
          "modernPlace": "Savona, Liguria, Italy",
          "locationPrecision": "city",
          "modernCountry": "Italy",
          "lat": 44.3091,
          "lng": 8.4772,
          "years": "1985–1990",
          "importance": "major",
          "summary": "Coastal city where she attended secondary school, played tennis, and underwent cancer treatment."
        },
        {
          "id": "chiara-rome",
          "type": "ministry",
          "place": "Santuario della Madonna del Divino Amore, Castel di Leva",
          "historicalPlace": "Santuario della Madonna del Divino Amore, Castel di Leva",
          "modernPlace": "Shrine of Our Lady of Divine Love, Rome, Italy",
          "locationPrecision": "shrine",
          "modernCountry": "Italy",
          "lat": 41.7803,
          "lng": 12.5433,
          "years": "1984 / 2010 Beatification",
          "importance": "notable",
          "summary": "Site of her 1984 Genfest spiritual turning point and 2010 Beatification Mass."
        }
      ],
      "patronages": {
        "places": [
          "Sassello",
          "Diocese of Acqui"
        ],
        "professions": [
          "Teenagers",
          "High School Students",
          "Athletes"
        ],
        "causes": [
          "Cancer Patients",
          "Young Laypeople",
          "Joy in Suffering"
        ]
      },
      "symbols": [
        "White dress",
        "Tennis racket",
        "Pink rose / light ray"
      ],
      "associations": [
        {
          "targetId": "john-paul-ii",
          "targetName": "St. John Paul II",
          "relationType": "Youth Witness Peer",
          "note": "Featured alongside World Youth Day models in post-2010 papal youth addresses."
        },
        {
          "targetId": "therese-lisieux",
          "targetName": "St. Thérèse of Lisieux",
          "relationType": "Young Female Witness",
          "note": "Both offered brief lives marked by ordinary fidelity and intense trust during painful illness."
        }
      ],
      "sources": [
        {
          "id": "S1",
          "title": "Angelus Address Following Beatification of Chiara Badano (Sep 26, 2010)",
          "authorOrBody": "Pope Benedict XVI",
          "year": "2010",
          "tier": "Magisterial",
          "isMagisterial": true,
          "url": "https://www.vatican.va/content/benedict-xvi/en/angelus/2010/documents/hf_ben-xvi_ang_20100926.html",
          "supports": [
            "Sep 25, 2010 Beatification",
            "Luminous youth witness",
            "Lenten/illness offering"
          ],
          "whyUsed": "Direct papal affirmation highlighting the Beatification's message for contemporary youth."
        },
        {
          "id": "S2",
          "title": "Chiara Luce: A Life Lived to the Full (Parents & Focolare Letters)",
          "authorOrBody": "Franz Coriasco / Ruggero & Maria Teresa Badano",
          "year": "2010",
          "tier": "Patristic / Primary",
          "isMagisterial": false,
          "supports": [
            "Luce nickname by Chiara Lubich",
            "Final words & white dress request"
          ],
          "whyUsed": "Compiled from verified family testimonies, hospital letters, and Chiara's own diary notes.",
          "url": "https://www.chiarabadano.org/"
        },
        {
          "id": "S3",
          "title": "Dicastery for the Causes of Saints — Decree on Miracle & Oct 29 Feast",
          "authorOrBody": "Dicastery for the Causes of Saints",
          "year": "2009–2010",
          "tier": "Liturgical Official",
          "isMagisterial": true,
          "supports": [
            "Miracle recognition",
            "Oct 29 local liturgical date"
          ],
          "whyUsed": "Official canonical record documenting why her status is Blessed and why her feast falls on Oct 29.",
          "url": "https://www.causesanti.va/it/santi-e-beati/chiara-badano.html"
        }
      ],
      "primaryTexts": [
        {
          "type": "Office of Readings",
          "title": "Angelus Following Beatification (Sep 26, 2010)",
          "context": "Proper Reading · Oct 29 (Pope Benedict XVI)",
          "incipit": "In her illness Chiara testified that true youthfulness shines brightest when anchored in Christ's love.",
          "url": "https://www.vatican.va/content/benedict-xvi/en/angelus/2010/documents/hf_ben-xvi_ang_20100926.html"
        },
        {
          "type": "Letters / Rule",
          "title": "Letters & Hospital Notes ('Chiara Luce')",
          "context": "Personal Correspondence · 1988–1990",
          "incipit": "If You want it, Jesus, I want it too; I still have my heart and with that I can always love.",
          "url": "https://www.chiarabadano.org/"
        }
      ]
    }
  ]
};
