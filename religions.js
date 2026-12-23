/* Religion Atlas globe: prototype data.
   Each religion: rows = how its beginning is dated (kind: documented | conventional | theoretical | unknown);
   steps = milestones; each step's areas are [lon, lat, radius km, end year (optional)] and appear at the step's year.
   Areas are rough hand-placed sketches, not researched borders. */
window.GROUPS=[
 ['living','Founded and world religions'],
 ['ancient','Religions of the ancient world'],
 ['indigenous','Indigenous and ancestral traditions, many still practised']
];
window.RELIGIONS=[
/* ============ founded and world religions ============ */
 {id:'hin',g:'living',name:'Hinduism',color:'#E0701F',origin:[74,31],
  intro:'The family of traditions that grew from the Vedic religion of north India, joined over time by many local and regional cults. It has no single founder or founding date.',
  rows:[
   {w:'Roots: the Vedic hymns',d:'c. 1500–1200 BCE',kind:'conventional',t:'The Rigveda was passed down orally and written much later. Its date comes from the language and from a treaty of the Mitanni kingdom (c. 1380 BCE) that names the Vedic gods Indra, Varuna and Mitra.'},
   {w:'The oldest Upanishads',d:'c. 7th–5th century BCE',kind:'conventional',t:'The Brihadaranyaka and Chandogya Upanishads, dated by their language and their place before the Buddha’s time, teach that the self (ātman) is one with brahman, the ground of all.'},
   {w:'When does it become “Hinduism”?',d:'c. 300 BCE – 500 CE, or later',kind:'theoretical',t:'Temple worship of Vishnu, Shiva and the Goddess takes shape in this span. “Hindu” first meant the people beyond the Indus river; as the name of a religion it is mostly a 19th-century usage.'}],
  steps:[
   {y:-1500,t:'Vedic hymns composed in the Punjab',a:[[73.5,31.5,450]]},
   {y:-1200,t:'The Kuru realm: the hymns are gathered and the great rituals set in order',a:[[77.3,29.8,260]]},
   {y:-1000,t:'Vedic culture moves east into the Ganges plain',a:[[80.5,27,550]]},
   {y:-900,t:'Panchala, home of teachers such as Uddalaka Aruni',a:[[79.4,27.6,200]]},
   {y:-800,t:'Videha in the east, where King Janaka hosts debates on the self',a:[[86,26.4,190]]},
   {y:-500,t:'Across north and central India',a:[[78,22.5,800]]},
   {y:-200,t:'The Deccan and the far south, joining older local worship',a:[[77.5,15,650],[78.5,10.5,400]]},
   {y:400,t:'Temples and kings in Southeast Asia',a:[[104,12.5,450,1350],[110.5,-7.3,350,1500]]},
   {y:1880,t:'Communities in Fiji, Mauritius and the Caribbean',a:[[178,-17.8,200],[57.5,-20.2,120],[-61,10.5,150]]}]},
 {id:'jud',g:'living',name:'Judaism',color:'#4B57A6',origin:[35.2,31.8],
  intro:'The religion of the Jewish people, which grew from the worship of YHWH in ancient Israel and Judah.',
  rows:[
   {w:'Roots: worship of YHWH in Israel',d:'by the 9th century BCE',kind:'documented',t:'The Mesha Stele (c. 840 BCE) mentions YHWH as the god of Israel. The Merneptah Stele (c. 1208 BCE) already names a people called Israel.'},
   {w:'When does it become “Judaism”?',d:'539 BCE – 2nd century BCE',kind:'theoretical',t:'Some scholars place it in the Persian period, after the return from Babylon; others with the Hasmoneans, when “Ioudaismos” first appears as a word (2 Maccabees).'},
   {w:'The Second Temple destroyed',d:'70 CE',kind:'documented',t:'The Romans burn the Temple; worship without sacrifice, through prayer, study and the commandments, becomes the centre of Jewish life.'},
   {w:'The Mishnah',d:'c. 200 CE',kind:'conventional',t:'Edited, in tradition, by Rabbi Judah ha-Nasi in Galilee; the first great code of rabbinic law.'},
   {w:'The two Talmuds',d:'c. 400 and c. 500–600 CE',kind:'conventional',t:'The Jerusalem Talmud is completed in Galilee; the Babylonian Talmud, larger and later the more authoritative, in Babylonia. When and how the Babylonian Talmud was closed is debated.'},
   {w:'The geonim',d:'c. 600–1040 CE',kind:'conventional',t:'Heads of the academies of Sura and Pumbedita answer questions from Jews across the world in responsa; the era ends with Hai Gaon’s death in 1038.'},
   {w:'The Rhineland massacres',d:'1096',kind:'documented',t:'Crusader bands killed the Jews of Speyer, Worms and Mainz; Hebrew chronicles and liturgical poems remember those who chose death over baptism.'},
   {w:'The Talmud on trial',d:'1240–1242',kind:'documented',t:'After a disputation in Paris, cartloads of Talmud manuscripts were burned.'},
   {w:'Expulsions',d:'1290–1492',kind:'documented',t:'From England (1290), France (1306, finally 1394), many German cities, and Spain (1492); the riots of 1391 in Spain had already forced mass conversions.'},
   {w:'The Zohar',d:'late 13th century',kind:'conventional',t:'The central book of Kabbalah appears in Castile. Tradition ascribes it to Rabbi Shimon bar Yochai (2nd century); most scholars see Moses de León and his circle as its authors.'}],
  steps:[
   {y:-1000,t:'Israel and Judah in the hill country',a:[[35.2,31.9,130]]},
   {y:-586,t:'Exile to Babylon; a community stays there for 2,500 years',a:[[44.4,32.5,220]]},
   {y:-538,t:'Exiles return to a small Persian province of Yehud around Jerusalem',a:[[35.2,31.75,60]]},
   {y:-525,t:'A Jewish garrison with its own temple of YHW at Elephantine on the Nile (papyri, 5th century BCE)',a:[[32.9,24.1,50,-399]]},
   {y:-300,t:'Alexandria and Egypt',a:[[30.5,30.8,180]]},
   {y:-160,t:'A second temple at Leontopolis in Egypt, until 73 CE',a:[[31.4,30.3,40,73]]},
   {y:-140,t:'The Hasmonean kingdom: Judea, then Galilee and Idumea',a:[[35.2,31.9,170]]},
   {y:-100,t:'Antioch and Syria',a:[[36.2,36.2,150]]},
   {y:-50,t:'Cyrene in Libya, until the revolt of 115–117 CE',a:[[21.9,32.8,160,117]]},
   {y:135,t:'After the Bar Kokhba revolt, the rabbis’ centre moves to Galilee: Usha, Sepphoris, then Tiberias',a:[[35.4,32.8,60,1100]]},
   {y:220,t:'Babylonia: the sages of Sura, Nehardea and later Pumbedita',a:[[44,32.6,160]]},
   {y:880,t:'Kairouan and Fustat, links between the geonim and the West; the Cairo Geniza keeps their letters',a:[[10.1,35.7,90],[31.23,30.0,70]]},
   {y:30,t:'The royal house of Adiabene in northern Iraq converts (Josephus)',a:[[44,36.2,150,150]]},
   {y:-100,t:'Rome, Asia Minor and the Mediterranean ports',a:[[12.5,41.9,160],[29,38.5,280]]},
   {y:300,t:'Iberia (Sefarad), until the expulsion of 1492',a:[[-4,40,320,1492]]},
   {y:300,t:'Yemen',a:[[44.5,15.3,200]]},
   {y:1000,t:'The Rhineland (Ashkenaz)',a:[[7.5,50,250]]},
   {y:1070,t:'England, until the expulsion of 1290',a:[[-1.5,52.3,200,1290]]},
   {y:1100,t:'Northern France (Rashi’s Troyes) and Provence, until the expulsions of 1306–1394',a:[[3,48.3,250,1394],[4.6,43.7,120,1501]]},
   {y:1350,t:'Poland and Lithuania, the great Ashkenazi centre',a:[[23.5,52,480]]},
   {y:1500,t:'Sefardi exiles settle in the Ottoman Empire',a:[[28.9,41,200],[23,40.6,150]]},
   {y:1880,t:'Mass migration to the Americas',a:[[-74,40.7,350],[-58.4,-34.6,150]]}]},
 {id:'sam',g:'living',name:'Samaritanism',color:'#3F7F7A',origin:[35.27,32.2],
  intro:'The religion of the Samaritans, Israelites who hold Mount Gerizim, not Jerusalem, as the chosen place, and keep their own version of the Torah. About 900 remain today, at Mount Gerizim and in Holon.',
  rows:[
   {w:'Temple on Mount Gerizim',d:'5th century BCE',kind:'documented',t:'Excavations date the first sanctuary on Gerizim to the Persian period.'},
   {w:'Separate from Judaism',d:'5th – 2nd century BCE',kind:'theoretical',t:'Samaritans say they are the original Israelites; Jewish sources say they came later. Many scholars place the split between the Persian period and the destruction of the Gerizim temple by John Hyrcanus (c. 110 BCE).'}],
  steps:[
   {y:-450,t:'Samaria and Mount Gerizim',a:[[35.25,32.2,70]]},
   {y:400,t:'At its height under the Romans and Byzantines, with communities as far as Egypt and Damascus',a:[[35.2,32.2,120,640]]}]},
 {id:'zor',g:'living',name:'Zoroastrianism',color:'#B5452B',origin:[64,37],
  intro:'The religion founded on the teaching of Zarathustra, centred on Ahura Mazda, the Wise Lord.',
  rows:[
   {w:'Roots: Zarathustra',d:'c. 1500 – c. 500 BCE',kind:'theoretical',t:'Proposed dates span a thousand years. The Gathas, his hymns, are in a language close to that of the Rigveda, which leads many scholars to c. 1200–1000 BCE.'},
   {w:'Royal worship of Ahura Mazda',d:'c. 520 BCE',kind:'documented',t:'Darius I credits Ahura Mazda in the Behistun inscription. Whether the Achaemenid kings were Zoroastrian in the later sense is debated.'},
   {w:'Offerings at Persepolis',d:'509–494 BCE',kind:'documented',t:'The Persepolis Fortification Tablets record royal supplies for Ahura Mazda alongside Elamite and other gods, a mixed royal religion.'},
   {w:'Kartir’s inscriptions',d:'late 3rd century CE',kind:'documented',t:'The Sasanian high priest records founding fire temples and persecuting Jews, Christians, Buddhists, Hindus, Manichaeans and others.'},
   {w:'The Avesta written down',d:'5th–6th century CE',kind:'conventional',t:'A special alphabet was invented to write the long-memorised Avestan texts. The oldest surviving manuscript dates from 1323.'}],
  steps:[
   {y:-1000,t:'Eastern Iran and Central Asia',a:[[64,37,420,700]]},
   {y:-550,t:'The Persian Empire: Iran and beyond',a:[[53,32,850,700]]},
   {y:224,t:'State religion of the Sasanian Empire',a:[[47,35,500,700]]},
   {y:700,t:'After the Arab conquest, a shrinking minority around Yazd and Kerman',a:[[55,31,260]]},
   {y:936,t:'The Parsis settle in Gujarat (traditional date)',a:[[72.8,20.5,180]]}],
  thick:{
   beings:[
    ['Ahura Mazda','The Wise Lord, creator of all that is good.'],
    ['The Amesha Spentas','Six (with Ahura Mazda, seven) holy immortals: Good Mind, Best Truth, Desirable Dominion, Holy Devotion, Wholeness and Immortality.'],
    ['Mithra and Anahita','Yazatas, beings worthy of worship: Mithra of the covenant and the sun, Anahita of the waters.'],
    ['Angra Mainyu (Ahriman)','The Hostile Spirit, source of evil, to be defeated at the end of time.']],
   practice:[
    ['The sacred fire','Kept burning in fire temples as the sign of Ahura Mazda’s light and truth.'],
    ['Good thoughts, good words, good deeds','The core of the ethic.'],
    ['Sudreh and kusti','The sacred shirt and cord given at initiation, retied in daily prayer.'],
    ['Purity laws','Keeping earth, water and fire from the pollution of death; the dead were exposed to birds.']],
   places:[
    ['Naqsh-e Rustam',52.87,29.99,'Rock tombs of Darius and his successors, Sasanian reliefs and the Ka’ba-ye Zartosht tower with Kartir’s inscription.'],
    ['Takht-e Soleyman',47.24,36.6,'Site of Adur Gushnasp, one of the three great fires of the Sasanian empire.'],
    ['Yazd',54.36,31.9,'Centre of Iran’s Zoroastrians, with the Atash Behram fire.'],
    ['Udvada',72.87,20.48,'Home of the Iranshah fire of the Parsis in Gujarat.']],
   texts:[
    ['The Avesta','Gathas of Zarathustra and later hymns and liturgies, in Avestan.'],
    ['Middle Persian books','The Denkard, Bundahishn and others, written down in the 9th–10th centuries.']]}},
 {id:'jai',g:'living',name:'Jainism',color:'#C0567A',origin:[85.4,25.4],
  intro:'The religion of the Jinas, teachers who conquered attachment, with a strict ethic of non-harm. Mahavira is the 24th Jina of the present age.',
  rows:[
   {w:'Mahavira',d:'6th – 5th century BCE',kind:'conventional',t:'Jain tradition dates his death to 527 BCE; many scholars place it about a century later, alongside the Buddha. Buddhist texts mention him as a rival teacher.'},
   {w:'Parshvanatha, the 23rd Jina',d:'c. 8th century BCE',kind:'theoretical',t:'Many scholars accept him as a real teacher before Mahavira; the earlier Jinas belong to tradition.'}],
  steps:[
   {y:-500,t:'Bihar, where Mahavira taught',a:[[85.4,25.4,250]]},
   {y:-300,t:'Monks move south to Karnataka (traditional account)',a:[[76.5,12.9,250]]},
   {y:1000,t:'Gujarat and Rajasthan, its strongholds ever since',a:[[73,23.5,350]]}]},
 {id:'vai',g:'living',parent:'hin',name:'Vaishnava tradition',color:'#2F6FA8',origin:[77.8,23.5],
  intro:'The stream of Hinduism devoted to Vishnu, who descends to the world in his avatars, above all Rama and Krishna, together with his consort Lakshmi. Its many schools (sampradāyas) teach bhakti, loving devotion, as the way to God.',
  rows:[
   {w:'First dated evidence',d:'c. 110 BCE',kind:'documented',t:'The Heliodorus pillar at Besnagar (Vidisha) records a Greek envoy who calls himself a bhāgavata, a devotee of Vāsudeva, god of gods.'},
   {w:'Devotion in the Tamil south',d:'c. 6th–9th century CE',kind:'conventional',t:'The twelve Āḻvār poet-saints sing to Vishnu in Tamil; their hymns are gathered in the Nālāyira Divya Prabandham around the 10th century.'},
   {w:'The Jñāneśvarī',d:'1290 CE',kind:'conventional',t:'Jñāneśvar’s Marathi commentary on the Bhagavad Gita, dated by its own closing verses; it starts the Vārkarī poet-saints’ line.'},
   {w:'Devotion in the north',d:'15th–17th century',kind:'conventional',t:'Poets sing to Rama and Krishna in the spoken languages: Kabir and Ravidas to God without form (nirguṇa), Surdas, Mirabai and Tulsidas to God with form (saguṇa). Many poems under their names were added later.'},
   {w:'Vallabha’s Path of Grace',d:'c. 1490s',kind:'conventional',t:'Vallabha teaches the Puṣṭimārga, service to the child Krishna as Śrīnāthjī, which spread among the merchants of Gujarat and Rajasthan.'}],
  thick:{
   beings:[
    ['Vishnu (Nārāyaṇa)','The preserver, who sleeps on the serpent Ananta on the cosmic ocean and descends in avatars when order (dharma) declines.'],
    ['Lakshmi (Śrī)','Goddess of fortune and grace, Vishnu’s inseparable consort; in Śrīvaiṣṇava teaching she intercedes for the devotee.'],
    ['Krishna','Avatar and, for many Vaishnavas, the supreme God himself: teacher of the Bhagavad Gita and the cowherd lover of Vrindavan.'],
    ['Rama','Avatar and ideal king of Ayodhya, whose name is itself chanted as a prayer.'],
    ['Radha','Krishna’s beloved among the cowherd women, in Gauḍīya teaching his own divine energy.']],
   practice:[
    ['Bhakti','Loving devotion: singing, chanting the divine names, and surrender (prapatti) to Vishnu’s grace.'],
    ['Temple worship (pūjā)','The deity is present in the consecrated image, which is woken, bathed, fed and dressed each day.'],
    ['Kīrtan and festivals','Congregational singing, and festivals such as Janmashtami, Rama Navami and the chariot festival at Puri.']],
   places:[
    ['Srirangam',78.69,10.86,'Temple of Ranganātha (Vishnu reclining), the first of the 108 Divya Desams and the seat of Ramanuja’s school.'],
    ['Tirumala (Tirupati)',79.35,13.68,'Hill temple of Venkateśvara, among the most visited shrines in the world.'],
    ['Vrindavan',77.7,27.58,'The forest of Krishna’s youth, rediscovered as a pilgrimage land by Chaitanya’s followers in the 16th century.'],
    ['Puri',85.82,19.8,'Temple of Jagannātha, whose great chariot festival (Ratha Yatra) draws pilgrims each summer.'],
    ['Pandharpur',75.33,17.68,'Shrine of Viṭhobā, goal of the Vārkarī pilgrimage of Maharashtra.'],
    ['Alandi and Dehu',73.85,18.7,'The samādhi of Jñāneśvar at Alandi and Tukaram’s village of Dehu, from which the palanquins set out each year on the walk to Pandharpur.'],
    ['Nathdwara',73.82,24.93,'Temple of Śrīnāthjī, the Krishna image of Vallabha’s followers, brought here from Govardhan in 1672.'],
    ['Majuli',94.2,26.95,'River island in the Brahmaputra with the satras, monasteries of Sankardev’s devotion, where his dance-dramas are still performed.']],
   texts:[
    ['Bhagavad Gita','Krishna’s teaching to Arjuna, part of the Mahābhārata.'],
    ['Bhāgavata Purāṇa','The life of Krishna and the lore of devotion, usually dated to about the 9th–10th century CE.'],
    ['Nālāyira Divya Prabandham','The 4,000 Tamil hymns of the Āḻvārs.'],
    ['Rāmcaritmānas','Tulsidas’s Hindi retelling of the Ramayana (16th century).']]},
  steps:[
   {y:-150,t:'Devotees of Vāsudeva at Vidisha and Mathura',a:[[77.8,23.5,180],[77.7,27.5,150]]},
   {y:600,t:'The Āḻvārs in the Tamil country',a:[[79,11,250]]},
   {y:1100,t:'Ramanuja’s Śrīvaiṣṇava school at Srirangam; Madhva’s in Karnataka',a:[[78.7,10.9,200],[74.8,13.3,130]]},
   {y:1290,t:'Vārkarī devotion in Maharashtra',a:[[75.3,18,200]]},
   {y:1450,t:'Ramananda’s followers and the sants of Varanasi',a:[[83,25.3,150]]},
   {y:1500,t:'Sankardev’s devotion in Assam',a:[[92.5,26.4,180]]},
   {y:1500,t:'Chaitanya in Bengal and Puri; Vrindavan and the Hindi bhakti poets',a:[[88,23.4,220],[85.8,19.8,120],[78.5,27,320]]},
   {y:1966,t:'ISKCON carries Gauḍīya Vaishnavism to the West and the world',a:[[-74,40.7,90],[-0.1,51.5,70],[-118.3,34,70]]}]},
 {id:'sha',g:'living',parent:'hin',name:'Shaiva tradition',color:'#6B5B95',origin:[79.5,13.6],
  intro:'The stream of Hinduism devoted to Shiva, the ascetic lord of yoga and the dancer who destroys and renews the world, worshipped above all in the linga. It includes the Shaiva Siddhānta of the Tamil south, the non-dual Shaivism of Kashmir, and the Lingāyats of Karnataka.',
  rows:[
   {w:'Shiva as the supreme God in a text',d:'c. 4th–2nd century BCE',kind:'theoretical',t:'The Śvetāśvatara Upanishad praises Rudra-Śiva as the one God; its date is estimated from its language and content.'},
   {w:'Early cult images',d:'c. 2nd–1st century BCE',kind:'conventional',t:'The Gudimallam linga in Andhra Pradesh, with a standing figure of Shiva carved on it, is dated by style and excavation.'},
   {w:'The Nāyaṉmār',d:'c. 6th–9th century CE',kind:'conventional',t:'Sixty-three Tamil saints of Shiva; the hymns of three of them form the Tēvāram.'}],
  thick:{
   beings:[
    ['Shiva','Mahādeva, the great god: ascetic on Mount Kailash, lord of the dance (Naṭarāja), destroyer and gracious giver of release.'],
    ['Parvati','Daughter of the mountain and Shiva’s consort, who won him by her own austerities.'],
    ['Ganesha','Elephant-headed son of Shiva and Parvati, remover of obstacles, honoured first in every rite.'],
    ['Murugan (Skanda)','Shiva’s son, the youthful warrior god, beloved above all in the Tamil country.'],
    ['Nandi','The bull, Shiva’s mount and gatekeeper, who faces the linga in his temples.']],
   practice:[
    ['Linga worship','The linga, Shiva’s aniconic form, is bathed with water, milk and leaves of the bilva tree.'],
    ['Mahāśivarātri','The great night of Shiva, kept with fasting and a night-long vigil.'],
    ['Initiation (dīkṣā)','In Shaiva Siddhānta and Kashmir Shaivism a guru’s initiation is held to free the soul from its bonds.'],
    ['Asceticism','Shaiva renunciants, ash-smeared sādhus, gather in great numbers at the Kumbh Melā.']],
   places:[
    ['Varanasi (Kashi)',83.01,25.31,'Shiva’s own city on the Ganges, where to die is held to bring release; temple of Kāśī Viśvanātha.'],
    ['Chidambaram',79.69,11.4,'Temple of Naṭarāja, Shiva as cosmic dancer, in the Tamil country.'],
    ['Kedarnath',79.07,30.73,'Himalayan shrine, one of the twelve jyotirlingas.'],
    ['Mount Kailash',81.31,31.07,'Shiva’s abode in Tibet, circled by Hindu, Buddhist, Jain and Bon pilgrims.'],
    ['Pashupatinath',85.35,27.71,'Shiva as lord of creatures, on the Bagmati in Kathmandu, Nepal.']],
   texts:[
    ['Śaiva Āgamas','Scriptures of ritual, temple building and doctrine.'],
    ['Tēvāram and Tiruvācakam','Tamil hymns of the Nāyaṉmār and of Māṇikkavācakar.'],
    ['Vacanas','Free-verse sayings of Basava and the Lingāyat saints, in Kannada.'],
    ['Tantrāloka','Abhinavagupta’s great work of Kashmir Shaivism.']]},
  steps:[
   {y:-150,t:'Early linga worship in the south and north',a:[[79.5,13.6,150],[83,25.3,200]]},
   {y:600,t:'The Nāyaṉmār sing at the temples of the Tamil country',a:[[79.3,10.9,240]]},
   {y:150,t:'The Pāśupata ascetics in Gujarat, linked in tradition to Lakulīśa',a:[[73.2,22.1,200]]},
   {y:600,t:'The Nāyaṉmār in the Tamil country; Shaiva kings in the south',a:[[79.3,11,260]]},
   {y:850,t:'Non-dual Shaivism in Kashmir',a:[[74.8,34.1,150]]},
   {y:1160,t:'Basava and the Lingāyats in Karnataka',a:[[75.6,16.2,220]]},
   {y:1200,t:'Shaivism in Nepal and Sri Lanka’s Tamil north',a:[[85.3,27.7,120],[80.1,9.7,90]]}]},
 {id:'sak',g:'living',parent:'hin',name:'Shakta tradition',color:'#B0303A',origin:[91.7,26.17],
  intro:'The stream of Hinduism that worships the Goddess, Mahādevī, as the supreme power (śakti) of the universe: fierce as Durga and Kali, gracious as the mother of the world. Much of its practice grew within Tantra.',
  rows:[
   {w:'The Goddess as supreme',d:'c. 5th–6th century CE',kind:'conventional',t:'The Devī Māhātmya, part of the Mārkaṇḍeya Purāṇa, tells of the Goddess slaying the buffalo demon; its date comes from its language and setting.'},
   {w:'Goddess temples and Tantra',d:'c. 7th–12th century CE',kind:'conventional',t:'Yoginī temples, Tantric texts and the network of Śakti Pīṭhas take shape, especially in the east and in the Himalaya.'}],
  thick:{
   beings:[
    ['Mahādevī','The great Goddess, source of all gods, worshipped as the world’s mother and its power.'],
    ['Durga','Warrior goddess riding a lion, who defeats the buffalo demon Mahiṣa.'],
    ['Kali','The dark, fierce goddess of time and death, and a loving mother to her devotees.'],
    ['Lalitā Tripurasundarī','The beautiful goddess of the Śrī Vidyā tradition, worshipped in the śrī yantra.'],
    ['The Mahāvidyās','Ten wisdom goddesses, from Kali to Kamalā, in Tantric worship.']],
   practice:[
    ['Durga Puja and Navarātri','Nine nights of the Goddess in autumn, with great image festivals in Bengal.'],
    ['Pilgrimage to the Śakti Pīṭhas','Shrines where, in the story, parts of the goddess Satī’s body fell to earth.'],
    ['Tantric worship','Initiation, mantra, and worship of the Goddess in a diagram (yantra).']],
   places:[
    ['Kamakhya',91.71,26.17,'Hill temple near Guwahati, Assam, a chief seat of Tantric goddess worship; the Ambubachi festival marks her yearly menstruation.'],
    ['Kalighat',88.34,22.52,'Temple of Kali in Kolkata.'],
    ['Vaishno Devi',74.95,33.03,'Cave shrine of the Mother in the hills of Jammu.'],
    ['Madurai',78.12,9.92,'Temple of Mīnākṣī, the goddess as queen, with Shiva as her consort.']],
   texts:[
    ['Devī Māhātmya','“The Glory of the Goddess”, recited in Durga worship.'],
    ['Devī Bhāgavata Purāṇa','A Purana in which the Goddess is supreme.'],
    ['Lalitā Sahasranāma','The thousand names of Lalitā.'],
    ['Songs of Ramprasad Sen','18th-century Bengali songs to Kali, still sung today.']]},
  steps:[
   {y:500,t:'The Goddess as supreme in the Devī Māhātmya',a:[[80,24,350]]},
   {y:800,t:'Kamakhya and Tantric goddess worship in the east',a:[[91.7,26.2,180],[88,23,200]]},
   {y:1000,t:'Goddess shrines across the Himalaya and the south',a:[[75,33,120],[78.1,9.9,120]]},
   {y:1750,t:'Kali devotion and Durga Puja in Bengal',a:[[88.3,22.8,220]]}]},
 {id:'bli',g:'living',parent:'hin',name:'Balinese Hinduism (Agama Hindu Dharma)',color:'#D06A2A',origin:[115.45,-8.37],
  intro:'The religion of most people on Bali, joining Indian Shaiva and Buddhist traditions brought through Java with the island’s own worship of ancestors, mountains and water. Every village has its temples, every house its shrine; daily offerings of flowers and rice (canang) are laid for gods and for demons alike. Life follows a 210-day ritual calendar and the balance of Tri Hita Karana: harmony with God, with people and with nature.',
  rows:[
   {w:'Indian religions in Bali',d:'by the 9th–10th century',kind:'documented',t:'The earliest Balinese royal inscriptions and Buddhist clay tablets show Shaiva and Buddhist worship.'},
   {w:'Majapahit refugees',d:'15th–16th century',kind:'conventional',t:'As Islam spread in Java, Hindu-Javanese priests, nobles and artists moved to Bali, in Balinese memory.'},
   {w:'Recognised by Indonesia',d:'1959–1962',kind:'documented',t:'Balinese reformers organised the religion around one God, Sang Hyang Widhi, to meet the state’s requirement of belief in one God; it was recognised as an official religion.'}],
  thick:{
   beings:[
    ['Sang Hyang Widhi Wasa','The one supreme God, with Brahma, Vishnu and Shiva as his aspects.'],
    ['Dewi Sri','Goddess of rice and fertility.'],
    ['Dewi Danu','Goddess of the crater lakes and their water.'],
    ['Barong and Rangda','Protector lion and witch-queen, whose endless struggle is danced in the temples.'],
    ['Ancestors and bhuta kala','The deified dead, and the unruly forces that must also be fed.']],
   practice:[
    ['Canang sari','Daily palm-leaf offerings of flowers, rice and incense.'],
    ['Galungan and Kuningan','Every 210 days, when the ancestors visit their families.'],
    ['Nyepi','The new year of the Saka calendar, a day of silence when the whole island stops.'],
    ['Cremation (ngaben)','Freeing the soul for its next birth.'],
    ['The subak','Farmers’ water temples that share irrigation among rice terraces.']],
   places:[
    ['Besakih',115.45,-8.37,'The “mother temple” on the slope of Gunung Agung.'],
    ['Pura Ulun Danu Batur',115.36,-8.25,'Temple of the lake goddess at the head of the island’s water.'],
    ['Tanah Lot',115.09,-8.62,'Sea temple on a rock off the west coast.'],
    ['Uluwatu',115.08,-8.83,'Clifftop sea temple.']],
   texts:[
    ['Lontar manuscripts','Palm-leaf books in Old Javanese and Balinese.'],
    ['Mantras of the pedanda','The high priests’ Sanskrit prayers.']]},
  steps:[
   {y:900,t:'Shaiva and Buddhist Bali',a:[[115.2,-8.4,90]]},
   {y:1520,t:'Bali after Majapahit, with Balinese communities on Lombok',a:[[115.5,-8.4,130]]}]},
 {id:'bud',g:'living',name:'Buddhism',color:'#D4B020',origin:[84.9,24.7],
  intro:'The tradition founded on the teaching of Siddhartha Gautama, the Buddha, in northeast India.',
  rows:[
   {w:'Founder: the Buddha’s death',d:'c. 480 – 400 BCE',kind:'conventional',t:'Older reckonings gave 544 or 483 BCE. Most scholars now place it around 400 BCE, working back from the reign of Ashoka.'},
   {w:'The first split',d:'c. 4th–3rd century BCE',kind:'theoretical',t:'Tradition tells of a Second Council at Vaishali about a century after the Buddha, after which the Sthaviras (Elders) and the Mahasanghikas (Great Community) parted. The accounts differ on the cause and the date.'},
   {w:'Relics of the great disciples',d:'c. 2nd century BCE',kind:'conventional',t:'Stone caskets inscribed with the names of Sariputta and Moggallana were found in stupas near Sanchi in 1851; they show the disciples honoured by then.'},
   {w:'First dated evidence',d:'c. 260 BCE',kind:'documented',t:'Ashoka’s edicts, carved in stone across India, speak of the Buddha, his teaching and the monastic community.'},
   {w:'The Mahayana sutras',d:'1st century BCE – 2nd century CE',kind:'conventional',t:'New scriptures of the bodhisattva path appear; the oldest manuscripts, on birch bark from Gandhara, date to about the 1st century CE, and Lokakṣema translates some into Chinese at Luoyang around 179.'},
   {w:'Nalanda',d:'5th century – c. 1200',kind:'documented',t:'The great monastic university in Bihar, described by Chinese pilgrims, with thousands of monks; it was sacked around 1200.'},
   {w:'The Diamond Sutra printed',d:'868',kind:'documented',t:'A Chinese scroll from the Dunhuang caves, the oldest dated printed book in the world.'}],
  steps:[
   {y:-450,t:'The Ganges plain, where the Buddha taught',a:[[84,25.5,300,1250]]},
   {y:-400,t:'After the Buddha’s death: the First Council at Rajagriha, in tradition',a:[[85.42,25.03,120,1250]]},
   {y:-350,t:'The Second Council at Vaishali; the first split of the sangha follows',a:[[85.13,25.99,120,1250]]},
   {y:-300,t:'West to Mathura and Avanti',a:[[77.7,27.5,150,1200],[75.8,23.2,160,1200]]},
   {y:-250,t:'Ashoka spreads it across India and to Sri Lanka',a:[[78,21,950,1200],[80.7,7.8,200]]},
   {y:-200,t:'Great stupas at Sanchi, Bharhut and Amaravati',a:[[80.36,16.57,150,1300]]},
   {y:0,t:'Gandhara and the Silk Road',a:[[70,35.5,480,1000],[75,40,420,1000]]},
   {y:100,t:'China',a:[[113,33,750]]},
   {y:200,t:'Khotan and Kucha, Buddhist oasis kingdoms of the Silk Road',a:[[79.9,37.1,150,1006],[82.9,41.7,150,1000]]},
   {y:366,t:'The Mogao caves at Dunhuang, carved over a thousand years',a:[[94.8,40.04,90]]},
   {y:400,t:'Korea',a:[[127.5,37,280]]},
   {y:550,t:'Japan',a:[[137,36,480]]},
   {y:700,t:'Tibet',a:[[90,31,600]]},
   {y:1050,t:'Theravada in Burma, then Thailand, Laos and Cambodia',a:[[97,20,420],[102,15,500]]},
   {y:1200,t:'Nearly gone from India after the fall of its monasteries',a:[]},
   {y:1578,t:'Mongolia',a:[[104,47,650]]}]},
 {id:'bon',g:'living',name:'Bon (Yungdrung Bon)',color:'#5D4E8C',origin:[81.3,31.07],
  intro:'The religion of Tibet that traces itself not to the Buddha Shakyamuni but to Tonpa Shenrab Miwoche, the teacher of Olmo Lungring, and to the ancient kingdom of Zhangzhung around Mount Kailash. Yungdrung (“eternal”) Bon shares much with Tibetan Buddhism, monasteries, a canon, Dzogchen meditation, yet holds its own lineages, deities and history. Bonpos circle sacred places anticlockwise.',
  rows:[
   {w:'Before Buddhism',d:'before the 7th century',kind:'theoretical',t:'Early Tibetan rites for kings and the dead were later called “bon”. How much of later Bon goes back to them is debated by scholars; Bonpos hold their teaching is far older than Buddhism in Tibet.'},
   {w:'Zhangzhung conquered',d:'c. 644',kind:'conventional',t:'The Tibetan empire absorbed the western kingdom; Bon tradition remembers persecution under later kings.'},
   {w:'Scriptures recovered',d:'1017',kind:'conventional',t:'Tradition dates the finding of hidden texts by Shenchen Luga, start of organised Yungdrung Bon with its own canon (Kangyur and Katen).'},
   {w:'Menri monastery',d:'1405; refounded 1967',kind:'documented',t:'Founded in Tsang by Nyammé Sherab Gyaltsen; after 1959 its abbot’s seat was refounded in exile at Dolanji, India.'}],
  thick:{
   beings:[
    ['Kuntu Zangpo','The primordial buddha, the ground of all.'],
    ['Satrig Ersang','Great mother of wisdom.'],
    ['Shenlha Okar','The god of compassion, white light.'],
    ['Tonpa Shenrab','The teacher who brought Bon to the world.'],
    ['Local spirits','Mountain gods, nagas (klu) and other beings of the land, honoured and pacified.']],
   practice:[
    ['Dzogchen','“Great Perfection” meditation, taught in the Zhangzhung Nyengyu lineage.'],
    ['Anticlockwise circling','Of temples, stupas and sacred mountains.'],
    ['Monastic study','Debate and a geshe degree, as in Buddhist monasteries.'],
    ['Rituals for the land','Offerings, smoke (sang) and prayer flags to please the spirits of place.']],
   places:[
    ['Mount Kailash (Yungdrung Gutsek)',81.31,31.07,'“Nine-storey swastika mountain”, axis of the world for Bonpos.'],
    ['Lake Manasarovar',81.45,30.67,'Sacred lake below Kailash.'],
    ['Menri, Dolanji',77.1,30.88,'The main Bon monastery in exile, in Himachal Pradesh.'],
    ['Dolpo',82.9,29.1,'Region of Nepal with old Bon villages and monasteries.']],
   texts:[
    ['The Bon Kangyur and Katen','The canon of words of Tonpa Shenrab and of later masters.'],
    ['Zijid','The great biography of Tonpa Shenrab.']]},
  steps:[
   {y:600,t:'Zhangzhung in western Tibet, around Kailash',a:[[81.5,31.5,350]]},
   {y:1050,t:'Across Tibet, strongest in the west and in Kham and Amdo',a:[[89,31,650],[100,32,300]]},
   {y:1960,t:'Exile communities in India and Nepal',a:[[77.1,30.9,50],[82.9,29.1,90]]}]},
 {id:'chf',g:'living',name:'Chinese religion',color:'#A8553A',origin:[114.3,36.1],
  intro:'The worship of ancestors, Heaven, gods of place and craft, and many local deities that runs through Chinese history beside Confucianism, Daoism and Buddhism. Today it is often called Chinese folk religion.',
  rows:[
   {w:'First written evidence',d:'c. 1250 BCE',kind:'documented',t:'Shang oracle bones from Anyang record questions to royal ancestors and to the high god Di.'},
   {w:'Roots',d:'Neolithic, before records',kind:'unknown',t:'Burials and ritual jades from Neolithic China suggest ancestor rites much older than writing, but their meaning is inferred.'}],
  steps:[
   {y:-3500,t:'Neolithic cultures of the Yellow and Yangzi rivers',a:[[113,33,650]]},
   {y:-1250,t:'Shang kings consult their ancestors on oracle bones',a:[[114.3,36,350]]},
   {y:-200,t:'Across the Han empire',a:[[111,30,1000]]},
   {y:1700,t:'Taiwan and the Chinese communities of Southeast Asia',a:[[121,23.7,130],[103.8,1.4,120]]}],
  thick:{
   beings:[
    ['The ancestors','Honoured at the family altar and in lineage halls, fed and told of family news, and asked for blessing.'],
    ['The Jade Emperor (Yuhuang)','Ruler of heaven at the head of a divine bureaucracy that mirrors the imperial court; honoured by the Song emperors from 1015.'],
    ['Tudigong','The earth god of each village, street or field, a humble local official of the unseen world.'],
    ['The City Gods (Chenghuang)','Each walled city had its god, who judged the dead of his district as the magistrate judged the living.'],
    ['The Kitchen God (Zao Jun)','Watches the household from the stove and reports on it to Heaven each New Year; his lips are sweetened before he goes.'],
    ['Guan Di and Mazu','Two once-human figures who became among the most widely worshipped gods (see their cards and Mazu worship).']],
   practice:[
    ['Ancestor rites','Incense, food and paper offerings at home and at graves, above all at New Year and Qingming, the tomb-sweeping festival.'],
    ['Temple festivals','Gods’ birthdays with opera, feasts and processions in which the god tours the neighbourhood.'],
    ['Asking the gods','Throwing crescent blocks or drawing numbered sticks to receive a god’s answer.'],
    ['Spirit mediums','In Taiwan, Fujian and Southeast Asia, mediums (tâng-ki) speak for gods in trance.']],
   places:[
    ['Mount Tai',117.1,36.25,'The eastern sacred mountain, where emperors made the feng and shan sacrifices to Heaven and Earth, and whose god rules the dead.'],
    ['Xiezhou Guandi Temple',110.97,34.93,'The great temple to Guan Yu in his home district in Shanxi.'],
    ['Meizhou island',119.12,25.07,'Fujian island of Mazu’s birth and her ancestral temple.'],
    ['Dajia Jenn Lann Temple',120.62,24.35,'Taiwanese Mazu temple whose yearly nine-day pilgrimage draws hundreds of thousands.']],
   texts:[
    ['No single scripture','The gods are known through temple lore, festival practice and stories.'],
    ['Morality books (shanshu)','Popular tracts such as the Treatise of the Most High on Action and Response (Song dynasty), on how deeds are rewarded.'],
    ['Precious scrolls (baojuan)','Sung scriptures of popular sects and gods from the 15th century on.']]}},
 {id:'maz',g:'living',parent:'chf',name:'Mazu worship',color:'#D1495B',origin:[119.12,25.07],
  intro:'The worship of Mazu, goddess of the sea, who in tradition was a Fujian girl named Lin Moniang. Sailors and fishermen carried her cult along the coasts of China and across the seas; she is honoured in thousands of temples from Taiwan to Southeast Asia, and emperors gave her ever higher titles, up to Empress of Heaven (Tianhou).',
  rows:[
   {w:'First temple',d:'Late 10th century (traditional)',kind:'conventional',t:'Tradition places her death in 987 and her first shrine on Meizhou island; Song-era inscriptions record her cult from the 12th century.'},
   {w:'Imperial honours',d:'1123 onward',kind:'documented',t:'The Song court granted her temple a name plaque in 1123; the Qing named her Empress of Heaven in 1684, after taking Taiwan.'},
   {w:'World heritage',d:'2009',kind:'documented',t:'UNESCO inscribed Mazu belief and customs as Intangible Cultural Heritage of Humanity.'}],
  steps:[
   {y:990,t:'A shrine on Meizhou island',a:[[119.12,25.07,50]]},
   {y:1150,t:'Along the Fujian coast and its trade ports',a:[[118.8,25.3,220]]},
   {y:1400,t:'Along China’s coasts; honoured on Zheng He’s voyages',a:[[121.3,30.5,220],[113.5,22.6,180]]},
   {y:1684,t:'Taiwan, where she becomes the island’s great goddess',a:[[120.9,23.7,140]]},
   {y:1800,t:'Chinese communities of Southeast Asia, from Bangkok to Singapore',a:[[103.85,1.29,80],[101.7,3.1,80],[100.5,13.75,80],[106.7,10.8,70]]}]},
 {id:'con',g:'living',name:'Confucianism',color:'#7A6A2E',origin:[117,35.6],
  intro:'The tradition of Confucius and his followers: ritual, family duty and the cultivation of virtue, with state rites to Heaven and to Confucius himself.',
  rows:[
   {w:'Confucius',d:'551–479 BCE',kind:'conventional',t:'The traditional dates. The Analects were compiled by his followers after his death.'},
   {w:'State orthodoxy',d:'136 BCE',kind:'documented',t:'Emperor Wu of Han makes the Confucian classics the basis of state learning.'},
   {w:'Is it a religion?',d:'Debated',kind:'theoretical',t:'Some call it a philosophy or a way of life; others point to its temples, sacrifices and ancestor rites.'}],
  steps:[
   {y:-500,t:'Lu, the home state of Confucius',a:[[117,35.6,200]]},
   {y:-136,t:'Throughout the Han empire',a:[[112,32,950]]},
   {y:600,t:'Korea, Japan and Vietnam',a:[[127.5,37,250],[137,36,300],[106,20.5,250]]}]},
 {id:'dao',g:'living',name:'Daoism',color:'#5E6A7D',origin:[104,30.6],
  intro:'The Chinese tradition of the Dao, the Way, with roots in the Daodejing and the Zhuangzi.',
  rows:[
   {w:'Roots: Laozi and the Daodejing',d:'text by c. 300 BCE',kind:'documented',t:'Laozi himself is a figure of tradition, placed in the 6th century BCE. Bamboo slips from Guodian (c. 300 BCE) show the Daodejing taking shape.'},
   {w:'As an organised religion',d:'142 CE',kind:'conventional',t:'The Way of the Celestial Masters dates its founding to a revelation from Laozi to Zhang Daoling in 142. The date comes from the movement’s own tradition.'},
   {w:'The Yellow Turbans',d:'184 CE',kind:'documented',t:'A separate movement, the Way of Great Peace, rose in revolt across eastern China; it was crushed, but helped bring down the Han.'},
   {w:'Shangqing (Highest Clarity)',d:'364–370 CE',kind:'documented',t:'Perfected beings revealed scriptures at night to the medium Yang Xi; Tao Hongjing later collected the original manuscripts.'},
   {w:'Lingbao (Numinous Treasure)',d:'c. 400 CE',kind:'conventional',t:'Scriptures of universal salvation, drawing on Buddhism, put in circulation by Ge Chaofu.'},
   {w:'The first canon',d:'471 CE',kind:'documented',t:'Lu Xiujing presented a catalogue of Daoist scriptures in three “caverns”, the frame of every later Daoist canon.'}],
  steps:[
   {y:142,t:'The Celestial Masters in Sichuan',a:[[104,30.6,280]]},
   {y:190,t:'Zhang Lu’s Celestial Master state in Hanzhong',a:[[107,33.1,180]]},
   {y:317,t:'Southern China: northern refugees bring the Celestial Masters to the lower Yangzi',a:[[119,31.5,300]]},
   {y:364,t:'Revelations of Shangqing on Mount Mao',a:[[119.3,31.7,60]]},
   {y:400,t:'Across China, with temples and scriptures',a:[[112,31,800]]},
   {y:424,t:'Northern Wei: Kou Qianzhi’s Daoist state church, until 450',a:[[113,39,350,450]]},
   {y:1700,t:'Taiwan',a:[[121,23.7,130]]}],
  thick:{
   beings:[
    ['The Dao','The Way, nameless source of all things.'],
    ['The Three Pure Ones','The highest deities, emanations of the Dao; Laozi deified as the Lord on High.'],
    ['Perfected beings (zhenren)','Immortals of the heavens who reveal scriptures and guide adepts.'],
    ['The officers of Heaven, Earth and Water','To whom early Celestial Masters wrote confessions of sin.']],
   practice:[
    ['Registers and petitions','Initiates receive registers of spirit generals and send written petitions to the heavenly bureaux.'],
    ['Jiao and zhai','Great rites of offering and of fasting and repentance, performed by priests.'],
    ['Inner cultivation','Meditation, visualisation of the body’s gods, breathing and diet to nourish life.'],
    ['Alchemy','Elixirs of immortality, outer (from minerals) and later inner (within the body).']],
   places:[
    ['Mount Heming',103.5,30.7,'In Sichuan, where Laozi appeared to Zhang Daoling in 142 in tradition.'],
    ['Mount Mao (Maoshan)',119.3,31.7,'Centre of Shangqing Daoism.'],
    ['Mount Longhu',116.97,28.1,'Seat of the Celestial Masters from the Song dynasty, held by Zhang Daoling’s line.'],
    ['Louguan',108.2,34.05,'Where Laozi is said to have given the Daodejing; a great northern Daoist centre.']],
   texts:[
    ['The Daodejing and the Zhuangzi','The classics of the Way.'],
    ['Shangqing and Lingbao scriptures','The revealed scriptures of the 4th–5th centuries.'],
    ['The Daozang','The Daoist canon; the surviving edition was printed in 1445.']]}},
 {id:'shi',g:'living',name:'Shinto',color:'#C23B3B',origin:[135.8,34.5],
  intro:'The worship of the kami, the gods and spirits of Japan, at shrines across the islands.',
  rows:[
   {w:'First written myths',d:'712 and 720 CE',kind:'documented',t:'The Kojiki and the Nihon Shoki record the myths of the kami and the imperial line.'},
   {w:'Roots',d:'Before records',kind:'unknown',t:'Ritual objects from the Yayoi period (from c. 300 BCE) and older Jōmon figurines suggest early kami worship, but this is inferred from archaeology.'},
   {w:'Kami and buddhas separated',d:'1868',kind:'documented',t:'The Meiji government ordered shrines and temples apart (shinbutsu bunri), and built State Shinto around the emperor.'},
   {w:'The Shinto Directive',d:'1945',kind:'documented',t:'The Allied occupation ended state support for shrines; Shinto shrines became private religious bodies.'},
   {w:'When is “Shinto” a separate system?',d:'7th – 19th century',kind:'theoretical',t:'For most of history kami and buddhas were worshipped together. Some historians date a distinct Shinto to the Middle Ages; the state separated them by law in 1868.'}],
  steps:[
   {y:-3500,t:'Jōmon Japan: figurines and stone circles, beliefs unknown',a:[[138,37,550]]},
   {y:-300,t:'Yayoi rice farmers and their rituals',a:[[134,34.5,400]]},
   {y:700,t:'Shrines across the islands, under the imperial court',a:[[137.5,36.5,600]]},
   {y:1870,t:'Shrines in Hokkaido as Japanese settlement spreads',a:[[143,43.5,250]]},
   {y:1900,t:'State shrines in Taiwan and Korea under Japanese rule, until 1945',a:[[121,23.7,150,1945],[127,37.5,250,1945]]}],
  thick:{
   beings:[
    ['Amaterasu Ōmikami','The sun goddess, ancestor of the imperial line, enshrined at Ise.'],
    ['Ōkuninushi','Lord of the land, who gave up rule of Japan to Amaterasu’s line; enshrined at Izumo.'],
    ['Inari','Kami of rice and prosperity, whose messengers are foxes; the most widely enshrined kami.'],
    ['Hachiman','Kami of archers and warriors, identified with the emperor Ōjin and honoured also as a bodhisattva.'],
    ['Susanoo','Storm god, Amaterasu’s unruly brother, who slew the eight-headed serpent.'],
    ['Local kami','Spirits of mountains, rocks, trees, ancestors and great people; “eight million kami”.']],
   practice:[
    ['Purification (harae, misogi)','Washing hands and mouth at the shrine, and rites that remove pollution.'],
    ['Matsuri','Festivals in which the kami ride through the streets in a portable shrine (mikoshi).'],
    ['Torii and shimenawa','Gates and rice-straw ropes that mark sacred space.'],
    ['Shikinen sengū','At Ise the main shrines are rebuilt every twenty years; the 62nd rebuilding was in 2013.']],
   places:[
    ['Ise Jingū',136.73,34.46,'The shrines of Amaterasu (Naikū) and of Toyouke, kami of food (Gekū).'],
    ['Izumo Taisha',132.69,35.4,'Shrine of Ōkuninushi, where the kami gather in the tenth month.'],
    ['Fushimi Inari Taisha',135.77,34.97,'Head Inari shrine, with thousands of red torii up Mount Inari; founded in 711 in tradition.'],
    ['Usa Jingū',131.37,33.53,'Head shrine of Hachiman in Kyushu.'],
    ['Kumano Sanzan',135.77,33.84,'Three great shrines in the mountains of the Kii peninsula, reached by the Kumano Kodō pilgrimage.'],
    ['Itsukushima',132.32,34.3,'Shrine on the sea, with a torii standing in the water.']],
   texts:[
    ['Kojiki (712) and Nihon Shoki (720)','The myths of the kami and the early emperors.'],
    ['Engishiki (927)','Court rules that list some 2,800 shrines and the norito prayers.']]}},
 {id:'chr',g:'living',name:'Christianity',color:'#8E3B76',origin:[35.2,31.8],
  intro:'The religion centred on Jesus of Nazareth, which began as a movement within Second Temple Judaism.',
  rows:[
   {w:'Jesus’ crucifixion',d:'c. 30–33 CE',kind:'conventional',t:'Worked out from the Gospels, Roman office-holders they name, and a brief notice in Tacitus.'},
   {w:'First Christian writings',d:'c. 50–60 CE',kind:'documented',t:'Paul’s letters to communities in Greece, Asia Minor and Rome.'},
   {w:'Toleration',d:'313',kind:'documented',t:'Constantine and Licinius agreed at Milan to tolerate Christians, ending the Great Persecution that had begun in 303.'},
   {w:'First council of the whole Church',d:'325',kind:'documented',t:'Constantine called the bishops to Nicaea, which declared the Son “of one substance” with the Father and set the date of Easter.'},
   {w:'When is it a separate religion?',d:'1st – 4th century',kind:'theoretical',t:'Scholars call it “the parting of the ways” and disagree on when it happened, and whether it happened at one time or place by place.'},
   {w:'Council of Constantinople',d:'381',kind:'documented',t:'Affirmed the Holy Spirit as fully God, giving the Nicene Creed the form most churches still say. A year earlier Theodosius I had made Nicene Christianity the religion of the empire.'},
   {w:'Council of Chalcedon',d:'451',kind:'documented',t:'Defined Christ as one person in two natures. The Coptic, Syriac, Armenian and Ethiopian churches rejected it and became the Oriental Orthodox churches; the Church of the East in Persia had gone its own way after Ephesus (431).'},
   {w:'Clovis baptised',d:'c. 496–508',kind:'conventional',t:'The Frankish king takes Catholic baptism at Reims, joining the Franks to the Roman church rather than to the Arian Christianity of other Germanic kings.'},
   {w:'Charlemagne crowned emperor',d:'800',kind:'documented',t:'Pope Leo III crowns him in Rome on Christmas Day; Carolingian scholars copy and correct the Bible and the liturgy.'},
   {w:'Iconoclasm',d:'c. 726–787 and 815–843',kind:'documented',t:'Byzantine emperors ban the veneration of icons; the Second Council of Nicaea (787) restores it, and after a second ban the empress Theodora restores icons for good in 843, still kept as the Triumph of Orthodoxy.'},
   {w:'Mount Athos',d:'963',kind:'documented',t:'Athanasios founds the Great Lavra; the peninsula becomes the centre of Orthodox monastic life, with twenty monasteries today.'},
   {w:'East and West part',d:'1054',kind:'conventional',t:'Papal legates and the patriarch of Constantinople excommunicate each other, a symbolic date for a split that grew over centuries.'},
   {w:'The sack of Constantinople',d:'1204',kind:'documented',t:'The Fourth Crusade takes and plunders the city; for many Orthodox this, more than 1054, made the split final.'},
   {w:'Hesychasm upheld',d:'1341–1351',kind:'documented',t:'Councils in Constantinople back Gregory Palamas: the monks’ prayer of the heart can lead to a vision of God’s uncreated light.'},
   {w:'The fall of Constantinople',d:'1453',kind:'documented',t:'The Ottomans take the city and Hagia Sophia becomes a mosque; the patriarch goes on under the sultan, and Moscow, whose church had chosen its own head in 1448, comes to see itself as the protector of Orthodoxy.'},
   {w:'The Council of Trent',d:'1545–1563',kind:'documented',t:'The Catholic Church answers the Reformation: it reaffirms its teaching and reforms the training of priests and bishops.'}],
  steps:[
   {y:30,t:'Jerusalem and Galilee',a:[[35.3,32.3,120]]},
   {y:40,t:'Antioch, where, Acts says, the followers were first called Christians',a:[[36.16,36.2,110]]},
   {y:60,t:'Paul’s churches: Syria, Asia Minor, Greece, Rome',a:[[33,37.5,480],[22.5,39,250],[12.5,41.9,150]]},
   {y:175,t:'Gaul (the martyrs of Lyon, 177) and Edessa, cradle of Syriac Christianity',a:[[4.83,45.76,140],[38.8,37.15,160]]},
   {y:200,t:'Egypt and North Africa',a:[[31,27,380],[9.5,35.5,380,750]]},
   {y:301,t:'Armenia, the first Christian kingdom (traditional date)',a:[[44.5,40,200]]},
   {y:337,t:'Georgia (Iberia), converted, in tradition, by St Nino',a:[[44.5,42,150]]},
   {y:410,t:'The Church of the East organised in Sasanian Persia (synod of Seleucia-Ctesiphon)',a:[[47,33.5,550]]},
   {y:635,t:'Tang China: the Church of the East reaches Chang’an (Xi’an stele, 781)',a:[[108.9,34.3,250,845]]},
   {y:330,t:'Aksum (Ethiopia)',a:[[39,12.5,380]]},
   {y:380,t:'State religion of Rome: Gaul and Iberia',a:[[2,46,500],[-4,40,320]]},
   {y:550,t:'Nubia, until about 1500',a:[[31.5,19,280,1500]]},
   {y:600,t:'Britain and Ireland',a:[[-3,53.5,380]]},
   {y:800,t:'Germany',a:[[10,51,420]]},
   {y:864,t:'Moravia and Bulgaria, with the Slavonic liturgy of Cyril and Methodius’ disciples',a:[[17.5,49.2,200],[25,42.7,250]]},
   {y:963,t:'Mount Athos, the holy mountain of the monks',a:[[24.25,40.2,40]]},
   {y:1219,t:'The Serbian Church under its first archbishop, Sava',a:[[20.7,43.6,180]]},
   {y:1000,t:'Iceland adopts Christianity at the Althing',a:[[-19,64.9,220]]},
   {y:1000,t:'Scandinavia, Poland, Hungary and Rus',a:[[14,61,550],[30,54,650],[19,47.5,250]]},
   {y:1387,t:'Lithuania, the last pagan state in Europe, is baptised',a:[[24,55,250]]},
   {y:1530,t:'The Spanish and Portuguese Americas',a:[[-100,20,800],[-75,-8,850],[-45,-15,700]]},
   {y:1570,t:'The Philippines',a:[[122,12,450]]},
   {y:1650,t:'Eastern North America',a:[[-78,40,800]]},
   {y:1800,t:'Siberia and the rest of the Americas',a:[[90,58,1400],[-95,45,1500],[-62,-30,900]]},
   {y:1830,t:'Australia, New Zealand and the Pacific islands',a:[[145,-32,1100],[173,-41,400],[-160,-17,900]]},
   {y:1900,t:'Sub-Saharan Africa',a:[[25,-5,1500],[7,7,600],[30,-22,800]]}]},
 {id:'pro',g:'living',parent:'chr',name:'Protestant Christianity',color:'#6E5A8A',origin:[12.65,51.87],
  intro:'The churches that came out of the 16th-century Reformation in Western Europe: Lutheran, Reformed (Calvinist), Anglican and Anabaptist, and later Baptists, Methodists, Pentecostals and many more. They share the authority of Scripture over tradition, salvation by grace through faith, worship in the people’s own language, and the priesthood of all believers, while differing widely on sacraments and church order.',
  rows:[
   {w:'Luther’s Ninety-five Theses',d:'1517',kind:'documented',t:'Luther’s challenge to the sale of indulgences, spread by the printing press; the traditional start of the Reformation.'},
   {w:'The Augsburg Confession',d:'1530',kind:'documented',t:'The Lutheran statement of faith presented to Emperor Charles V.'},
   {w:'Geneva and the Reformed churches',d:'1536–1564',kind:'documented',t:'Calvin’s Institutes and his work in Geneva shape the Reformed churches of Switzerland, France, the Netherlands, Scotland and Hungary.'},
   {w:'The Peace of Augsburg',d:'1555',kind:'documented',t:'Each German prince may choose Lutheran or Catholic faith for his land; Reformed and Anabaptists are left out.'},
   {w:'The Peace of Westphalia',d:'1648',kind:'documented',t:'Ends the Thirty Years’ War and adds the Reformed to the recognised churches of the Empire.'}],
  thick:{
   beings:[
    ['God the Trinity','As in all mainstream Christianity.'],
    ['Christ alone','The one mediator; Protestants generally reject the invocation of saints.']],
   practice:[
    ['Preaching','The sermon on Scripture at the centre of worship.'],
    ['Two sacraments','Baptism and the Lord’s Supper, understood very differently by Lutherans, Reformed and Anabaptists.'],
    ['Congregational singing','Luther’s chorales, the Reformed metrical psalms, later hymns.'],
    ['Bible in the vernacular','Luther’s German Bible (1534), Tyndale’s English, the King James Bible (1611).']],
   places:[
    ['Wittenberg',12.65,51.87,'Where Luther taught and the Reformation began.'],
    ['Zurich',8.54,47.37,'Where Zwingli began the Swiss Reformation in 1519.'],
    ['Geneva',6.14,46.2,'Calvin’s city, “the Protestant Rome”.'],
    ['Canterbury',1.08,51.28,'Seat of the Church of England after the break with Rome in 1534.']],
   texts:[
    ['The Bible','Old and New Testaments, without the Apocrypha as Scripture.'],
    ['Confessions','The Augsburg Confession, the Heidelberg Catechism, the Thirty-Nine Articles, the Schleitheim Confession.']]},
  steps:[
   {y:1520,t:'Saxony, Switzerland and the free cities',a:[[12,51.5,220],[8,47.2,120]]},
   {y:1540,t:'Scandinavia, northern Germany and England',a:[[14,59,700],[10,53,300],[-1.5,52.5,300]]},
   {y:1560,t:'Scotland, the Netherlands, and Reformed communities in France and Hungary',a:[[-4,56.5,200],[5.3,52.2,150],[2.5,46,250,1685],[21.6,47.5,200]]},
   {y:1620,t:'English and Dutch colonies in North America',a:[[-72,42,350]]}]},
 {id:'eth',g:'living',parent:'chr',name:'Ethiopian Orthodox Tewahedo',color:'#B8862F',origin:[38.72,14.13],
  intro:'The church of Ethiopia, one of the Oriental Orthodox churches, Christian since the kingdom of Aksum in the 4th century. Its liturgy is in Ge’ez; it keeps a wider Bible, including Enoch and Jubilees, fasts some two hundred days a year, keeps the Sabbath alongside Sunday, and every church holds a tabot, a consecrated tablet of the Ark. Tewahedo, “made one”, names its belief in the single united nature of Christ.',
  rows:[
   {w:'Aksum becomes Christian',d:'c. 340',kind:'documented',t:'King Ezana’s coins change from crescent and disc to the cross, and his inscriptions turn to “the Lord of Heaven”; Rufinus tells of Frumentius, made bishop by Athanasius.'},
   {w:'The rock churches of Lalibela',d:'12th–13th century',kind:'conventional',t:'Eleven churches cut down into the rock, credited by tradition to King Lalibela as a new Jerusalem.'},
   {w:'The Kebra Nagast',d:'early 14th century',kind:'documented',t:'The “Glory of the Kings” tells how Menelik, son of Solomon and the Queen of Sheba, brought the Ark of the Covenant to Ethiopia.'},
   {w:'Its own patriarch',d:'1959',kind:'documented',t:'After sixteen centuries under bishops sent from Alexandria, the church gained its own patriarch.'}],
  thick:{
   beings:[
    ['The Holy Trinity','One God in three persons.'],
    ['Mary (Maryam)','Honoured above all saints, with many feasts.'],
    ['The archangels Michael and Gabriel','Each honoured with a monthly feast.'],
    ['Saints','The Nine Saints, Tekle Haymanot, Yared and many more.']],
   practice:[
    ['The tabot','A consecrated tablet in every church, carried in procession; only priests may see it.'],
    ['Timkat','Epiphany (19 January), when the tabots go to water and the people renew their baptism.'],
    ['Fasting','Over 180 days a year for the faithful, more for clergy.'],
    ['Qene and zema','Sacred poetry and chant, said to come from Yared.']],
   places:[
    ['Aksum',38.72,14.13,'Church of St Mary of Zion, where tradition says the Ark is kept.'],
    ['Lalibela',39.04,12.03,'The rock-hewn churches.'],
    ['Debre Libanos',38.85,9.71,'Monastery of Tekle Haymanot.'],
    ['Lake Tana',37.35,11.95,'Island monasteries with old manuscripts.']],
   texts:[
    ['The Ge’ez Bible','With 81 books, including Enoch and Jubilees, kept complete only in Ethiopia.'],
    ['Kebra Nagast','The national epic of Solomon, Sheba and the Ark.'],
    ['The Garima Gospels','Illuminated gospel books whose radiocarbon dates fall between about 330 and 650.']]},
  steps:[
   {y:340,t:'The kingdom of Aksum',a:[[38.8,14,280]]},
   {y:1200,t:'The central highlands, from Lalibela south',a:[[39,11.5,420]]},
   {y:1900,t:'Across the highlands of Ethiopia and Eritrea',a:[[39,10.5,550]]}]},
 {id:'man',g:'ancient',name:'Manichaeism',color:'#6F8F3A',origin:[44.5,33],
  intro:'The religion founded by the prophet Mani in Sasanian Iraq, teaching a cosmic struggle of light and darkness. Once spread from North Africa to China, it is no longer practised.',
  rows:[
   {w:'Mani’s mission',d:'240 CE',kind:'documented',t:'Mani’s own writings and the Cologne Mani Codex date his calling. He was executed in 274 or 277.'}],
  steps:[
   {y:240,t:'Mesopotamia and Iran',a:[[46,33,350,900]]},
   {y:300,t:'Egypt and Roman North Africa, where Augustine was a follower',a:[[31,28,200,600],[9,36,200,500]]},
   {y:600,t:'Central Asia and the Silk Road',a:[[66,40,400,1000]]},
   {y:762,t:'State religion of the Uyghur khaganate',a:[[102,47,400,840],[89,43,300,1100]]},
   {y:900,t:'Southern China, where it survives into the Ming',a:[[118.5,25,200,1600]]}]},
 {id:'isl',g:'living',name:'Islam',color:'#2F8A4F',origin:[39.8,21.4],
  intro:'The religion centred on the Qur’an and the Prophet Muhammad, which began in Mecca and Medina.',
  rows:[
   {w:'First revelation to Muhammad',d:'610 CE',kind:'conventional',t:'The year comes from Islamic tradition, written down about a century and a half later.'},
   {w:'The Hijra to Medina',d:'622 CE',kind:'documented',t:'The Islamic calendar counts from it, and papyri and inscriptions are already dated by that era in the 640s.'},
   {w:'Death of Muhammad; the caliphate begins',d:'632 CE',kind:'conventional',t:'Abu Bakr is chosen as caliph (successor). The year is the tradition’s and fits early non-Muslim sources.'},
   {w:'A standard text of the Qur’an',d:'c. 650 CE',kind:'conventional',t:'Tradition credits the caliph Uthman with sending out an official copy. Radiocarbon dates of the oldest Qur’an manuscripts fall in the 7th century; how the text took final shape is debated among scholars.'},
   {w:'The first civil war (fitna)',d:'656–661 CE',kind:'documented',t:'From Uthman’s killing to Ali’s death: the battles of the Camel and Siffin, the split that later divides Sunni and Shia, and the rise of the Umayyads.'},
   {w:'Karbala',d:'680 CE',kind:'documented',t:'Husayn, the Prophet’s grandson, and his small company are killed by Umayyad troops; mourning for him on Ashura becomes central to Shia Islam.'},
   {w:'The Dome of the Rock',d:'691–692 CE',kind:'documented',t:'Built in Jerusalem by the caliph Abd al-Malik; its mosaic inscription, dated AH 72, holds the oldest dated Qur’anic verses.'},
   {w:'The Abbasid revolution',d:'750 CE',kind:'documented',t:'The Abbasids overthrow the Umayyads and found Baghdad in 762; an Umayyad prince escapes to rule al-Andalus.'},
   {w:'Law, hadith and the schools',d:'8th–9th century',kind:'conventional',t:'The founders of the four Sunni schools of law and the great hadith collections; the Shia imams teach in Medina. The mihna (833–848) tries to impose the doctrine that the Qur’an was created.'},
   {w:'The Occultation',d:'874 CE',kind:'conventional',t:'Twelver Shia hold that the twelfth Imam went into hiding, from which he will return.'},
   {w:'Ghana’s Muslim town',d:'1068 CE',kind:'documented',t:'Al-Bakri describes the capital of Ghana as two towns: one of Muslim merchants with twelve mosques, and the king’s, where he and most of his people kept their own religion.'},
   {w:'Royal epitaphs at Gao',d:'from 1100 CE',kind:'documented',t:'Marble gravestones carved in al-Andalus and carried across the Sahara mark the tombs of Muslim kings at Gao-Saney.'},
   {w:'Mansa Musa’s pilgrimage',d:'1324–1325 CE',kind:'documented',t:'The king of Mali passes through Cairo on the hajj with so much gold that, al-Umari wrote a dozen years later, its value there fell.'},
   {w:'The Timbuktu chronicles',d:'17th century',kind:'documented',t:'The Tarikh al-Sudan and Tarikh al-Fattash, written in Arabic in Timbuktu, tell the history of Mali and Songhay from inside.'}],
  steps:[
   {y:622,t:'Mecca and Medina',a:[[39.7,23,220]]},
   {y:630,t:'Mecca taken; the Prophet’s authority over the Hejaz',a:[[40.5,23,380]]},
   {y:632,t:'Arabia, after the Prophet’s death and the Ridda wars under Abu Bakr',a:[[45,23,900]]},
   {y:636,t:'Syria and Palestine, after the battle of Yarmuk',a:[[37,33.5,380]]},
   {y:637,t:'Iraq, after al-Qadisiyya and the taking of Ctesiphon',a:[[44.5,32.5,330]]},
   {y:641,t:'Egypt',a:[[31,28,420]]},
   {y:651,t:'Iran, with the death of the last Sasanian king',a:[[54,32,850]]},
   {y:700,t:'North Africa',a:[[3,32,900]]},
   {y:711,t:'Iberia (al-Andalus), until 1492',a:[[-4,38.5,380,1492]]},
   {y:711,t:'Sindh, in the lower Indus valley',a:[[68.5,25.5,250]]},
   {y:827,t:'Sicily, until the Norman conquest (1091)',a:[[14,37.5,150,1091]]},
   {y:750,t:'Central Asia',a:[[66,40,650]]},
   {y:900,t:'East African coast; Volga Bulgars (922)',a:[[40,-4,300],[49,55,280]]},
   {y:1050,t:'The Sahel and West Africa',a:[[-3,14.5,900]]},
   {y:1060,t:'The Almoravids, from the western Sahara to Marrakesh and al-Andalus',a:[[-8,30,400,1147]]},
   {y:1085,t:'Kanem, by Lake Chad, under its first Muslim king (in its own king list)',a:[[14.5,14,250]]},
   {y:1330,t:'Mali at its height; Timbuktu and Djenné become seats of learning',a:[[-4,15,350]]},
   {y:1350,t:'Kilwa and the Swahili coast',a:[[39.5,-9,150]]},
   {y:1450,t:'Hausa cities: Kano and Katsina',a:[[8.5,12,220]]},
   {y:1530,t:'Harar and the sultanate of Adal',a:[[42.1,9.3,150]]},
   {y:1100,t:'Anatolia',a:[[33,39,520]]},
   {y:1200,t:'North India and Bengal',a:[[76,28,550],[89.5,24,280]]},
   {y:1400,t:'Malaysia and Indonesia',a:[[106,-2,900]]},
   {y:1400,t:'The Balkans, under the Ottomans',a:[[21,42.5,330]]}]},
 {id:'suf',g:'living',parent:'isl',name:'Sufism',color:'#3E9E6E',origin:[44.4,33.3],
  intro:'The inward path of Islam: seeking closeness to God through remembrance (dhikr), discipline of the self and love. Early ascetics of Basra and Baghdad became the teachers of a tradition that, from the 12th century, gathered into orders (tariqas) with chains of masters reaching back to the Prophet, and spread Islam through lodges and saints’ shrines from Morocco to Indonesia.',
  rows:[
   {w:'The word “Sufi”',d:'8th–9th century',kind:'conventional',t:'Probably from suf, wool, the rough garment of ascetics. The Baghdad circle around al-Junayd gives the tradition its classic form.'},
   {w:'The execution of al-Hallaj',d:'922',kind:'documented',t:'The mystic who cried “I am the Truth” was put to death in Baghdad; later Sufis argued over him for centuries.'},
   {w:'Handbooks of the path',d:'10th–11th century',kind:'documented',t:'Al-Sarraj, al-Kalabadhi and al-Qushayri (Risala, 1045) set out Sufi teaching within Sunni law and theology; al-Ghazali’s Revival of the Religious Sciences joins them.'},
   {w:'The orders',d:'12th–13th century',kind:'conventional',t:'The Qadiri, Suhrawardi, Chishti, Shadhili, Mevlevi and other orders form around founding masters, usually after their deaths.'}],
  thick:{
   beings:[
    ['God (Allah)','The one Beloved, whose nearness is the goal of the path.'],
    ['The Prophet','Source of every chain of initiation.'],
    ['The friends of God (awliya)','Saints whose blessing (baraka) lives on at their tombs.']],
   practice:[
    ['Dhikr','Remembrance of God by repeating His names, aloud or silently.'],
    ['Sama','Listening to music and poetry; the Mevlevi turn in it.'],
    ['Master and disciple','The shaykh guides the murid along the stations of the path.'],
    ['Ziyara','Visiting saints’ shrines and their festivals (urs).']],
   places:[
    ['Baghdad',44.4,33.3,'Home of al-Junayd, al-Hallaj and Abd al-Qadir al-Jilani.'],
    ['Ajmer',74.63,26.46,'Shrine of Mu’in al-Din Chishti, among the most visited in South Asia.'],
    ['Konya',32.5,37.87,'Tomb of Rumi and centre of the Mevlevi order.'],
    ['Damascus',36.3,33.51,'Tomb of Ibn Arabi.']],
   texts:[
    ['The Risala of al-Qushayri','Classic handbook of the path.'],
    ['The Revival of the Religious Sciences','Al-Ghazali’s great work.'],
    ['The Meccan Revelations and Bezels of Wisdom','Ibn Arabi’s works.'],
    ['The Masnavi','Rumi’s poem, “the Qur’an in Persian”.']]},
  steps:[
   {y:850,t:'Baghdad and Basra, and Khurasan',a:[[44.4,33,200],[58.8,36.2,250]]},
   {y:1150,t:'Lodges and orders spread through the Islamic world',a:[[45,33,900],[-5,33,450]]},
   {y:1230,t:'Into India with the Chishtis, and Anatolia',a:[[76,27,450],[32.5,38,300]]}]},
 {id:'sik',g:'living',name:'Sikhism',color:'#1F8FB0',origin:[75,31.5],
  intro:'The religion founded on the teaching of Guru Nanak and the nine Gurus who followed him, in the Punjab.',
  rows:[
   {w:'Guru Nanak (1469–1539)',d:'c. 1499 CE',kind:'conventional',t:'His life is documented; the year of his call, after three days in the river at Sultanpur, comes from the later janamsakhi accounts.'},
   {w:'The Adi Granth',d:'1604 CE',kind:'documented',t:'Guru Arjan gathers the hymns of the Gurus, with those of Kabir, Ravidas, Namdev, Farid and others, and installs the book in the Harmandir at Amritsar.'},
   {w:'Two Gurus executed',d:'1606 and 1675 CE',kind:'documented',t:'Guru Arjan dies in Mughal custody at Lahore (the emperor Jahangir writes of ordering it in his memoirs), and Guru Tegh Bahadur is beheaded in Delhi under Aurangzeb.'},
   {w:'The Khalsa founded',d:'1699 CE',kind:'documented',t:'Guru Gobind Singh creates the Khalsa at Anandpur.'},
   {w:'The book becomes the Guru',d:'1708 CE',kind:'conventional',t:'Before his death at Nanded, Guru Gobind Singh names the scripture, the Guru Granth Sahib, as Guru for all time; Sikh sources of the 18th century record it.'}],
  steps:[
   {y:1499,t:'Guru Nanak teaches in the Punjab, later settling at Kartarpur',a:[[75,31.5,140]]},
   {y:1550,t:'Guru Angad at Khadur and Guru Amar Das at Goindwal',a:[[75.13,31.4,60,1700]]},
   {y:1580,t:'Ramdaspur, later Amritsar, founded around its pool',a:[[74.88,31.62,50]]},
   {y:1665,t:'Guru Tegh Bahadur founds Anandpur in the hills',a:[[76.5,31.24,50]]},
   {y:1700,t:'Across the Punjab',a:[[75.5,31,300]]},
   {y:1708,t:'Nanded on the Godavari, where Guru Gobind Singh died',a:[[77.32,19.15,40]]},
   {y:1900,t:'Communities in Britain, Canada and East Africa',a:[[-1.5,52.5,140],[-123,49.2,120],[37,-1,150]]}],
 thick:{beings:[['Ik Oankar, Waheguru','The One, beyond form and birth, whose name is truth; the opening words of the Guru Granth Sahib. Sikhs call God Waheguru, “Wondrous Lord”.'],['The Guru','The ten Gurus, from Nanak to Gobind Singh, are held to carry one light; since 1708 the Guru is the scripture and the community of the Khalsa.']],
 practice:[['Langar','The free kitchen where all sit in rows and eat the same food, whatever their caste; Sikh tradition credits Guru Amar Das with making it the rule before meeting the Guru.'],['Kirtan and Ardas','Singing the hymns of the scripture to set ragas, and the standing prayer that remembers the Gurus and the martyrs.'],['Amrit and the five Ks','Initiation into the Khalsa with sweetened water stirred by a double-edged sword; the initiated keep uncut hair, a comb, a steel bangle, a short sword and cotton undershorts.'],['Remembering the Name','Naam simran, keeping God’s name in mind, while living as a householder and sharing what one earns.']],
 places:[['Kartarpur',75.02,32.09,'The village by the Ravi where Guru Nanak settled and died; now in Pakistan, reached by a corridor opened in 2019.'],['Goindwal',75.15,31.37,'Seat of Guru Amar Das, with a stepwell of eighty-four steps.'],['Harmandir Sahib, Amritsar',74.88,31.62,'The Golden Temple, built under Guru Arjan in the pool of Ramdaspur, with the Akal Takht of Guru Hargobind facing it.'],['Anandpur Sahib',76.5,31.24,'Founded by Guru Tegh Bahadur; here Guru Gobind Singh created the Khalsa in 1699.'],['Gurdwara Sis Ganj, Delhi',77.23,28.66,'Where Guru Tegh Bahadur was beheaded in 1675.'],['Hazur Sahib, Nanded',77.32,19.15,'Where Guru Gobind Singh died in 1708; one of the five takhts.']],
 texts:[['Guru Granth Sahib','The scripture and living Guru: 1,430 pages in the standard printing, hymns of six Gurus and fifteen bhagats of other traditions, in Gurmukhi script.'],['The Kartarpur pothi','The manuscript Sikh tradition holds to be Guru Arjan’s Adi Granth of 1604, kept by the Sodhi family of Kartarpur near Jalandhar.'],['Dasam Granth','Writings attributed to Guru Gobind Singh, compiled in the 18th century; how much is his is debated among Sikhs.'],['The janamsakhis','Life stories of Guru Nanak from the 17th century on, mixing memory and legend.']]}},
 {id:'bah',g:'living',name:'Bábí and Baháʼí Faith',color:'#C9A227',origin:[52.53,29.61],
  intro:'The faith that grew from the Báb’s message in Shiraz in 1844 and from Baháʼu’lláh, whom Baháʼís hold to be the messenger of God for this age, teaching the oneness of God, of religion and of humanity.',
  rows:[
   {w:'The Báb’s declaration',d:'1844',kind:'documented',t:'In Shiraz, Sayyid Ali Muhammad declares himself the Báb, “the Gate”; his movement spreads across Iran and is crushed, and he is shot in Tabriz in 1850.'},
   {w:'Baháʼu’lláh’s declaration',d:'1863',kind:'documented',t:'In the Ridván garden at Baghdad, on the eve of his exile, Baháʼu’lláh tells his companions he is the one the Báb foretold; most Bábís follow him.'},
   {w:'Exile to Acre',d:'1868',kind:'documented',t:'The Ottomans send him to the prison city of Acre; he writes the Kitáb-i-Aqdas there (c. 1873) and dies at Bahjí in 1892.'},
   {w:'The Universal House of Justice',d:'1963',kind:'documented',t:'The elected world governing body is first chosen; its seat is on Mount Carmel in Haifa.'}],
  steps:[
   {y:1844,t:'Iran',a:[[53,32.5,500]]},
   {y:1853,t:'Exile to Baghdad, then Edirne',a:[[44.37,33.3,60,1863],[26.56,41.68,40,1868]]},
   {y:1868,t:'Acre and Haifa',a:[[35.07,32.92,30]]},
   {y:1912,t:'ʻAbduʼl-Bahá’s journeys: North America and Europe',a:[[-80,41,500],[2,48,300]]},
   {y:1960,t:'Communities in India, Africa, the Pacific and the Americas',a:[[78,22,500],[28,-2,600],[-60,-15,600]]}],
 thick:{places:[['Shrine of the Báb, Haifa',34.99,32.81,'His remains were buried on Mount Carmel in 1909; the terraced gardens open below it.'],['Bahjí, near Acre',35.09,32.94,'Shrine of Baháʼu’lláh, the holiest place for Baháʼís and the direction of their prayer.'],['Lotus Temple, Delhi',77.26,28.55,'House of worship opened in 1986, open to people of every faith.']],
 texts:[['Kitáb-i-Íqán','The Book of Certitude (1861–62), on how God’s messengers succeed one another.'],['Kitáb-i-Aqdas','The Most Holy Book, the book of laws (c. 1873).'],['The Bayán','The Báb’s own book of laws (1847–48).']]}},
 {id:'lds',g:'living',parent:'chr',name:'Latter Day Saint movement',color:'#4A6FA5',origin:[-77.2,43.05],
  intro:'The churches that look to Joseph Smith as a prophet and to the Book of Mormon as scripture beside the Bible; the largest is the Church of Jesus Christ of Latter-day Saints, based in Salt Lake City.',
  rows:[
   {w:'The church organised',d:'6 April 1830',kind:'documented',t:'In Fayette, New York, weeks after the Book of Mormon was printed.'},
   {w:'Joseph Smith killed',d:'1844',kind:'documented',t:'A mob shoots him in the jail at Carthage, Illinois; the movement splits, and most follow Brigham Young west.'},
   {w:'Salt Lake Valley',d:'1847',kind:'documented',t:'The first pioneer company arrives in July; Utah becomes the movement’s heartland.'},
   {w:'Plural marriage ended',d:'1890',kind:'documented',t:'The church’s Manifesto ends the practice; some small groups kept it.'}],
  steps:[
   {y:1830,t:'Western New York, then Kirtland, Ohio, and Missouri',a:[[-77.2,43.05,80,1838],[-81.36,41.63,50,1838]]},
   {y:1839,t:'Nauvoo, Illinois',a:[[-91.39,40.55,60,1846]]},
   {y:1847,t:'Utah and the Intermountain West',a:[[-111.9,40.7,350]]},
   {y:1950,t:'Missions worldwide: Latin America, the Pacific, Europe',a:[[-80,-5,900],[-172,-14,300],[-99,19.4,250]]}],
 thick:{texts:[['The Book of Mormon','Published 1830; Latter-day Saints hold it to be a translation of an ancient American record.'],['Doctrine and Covenants','Revelations to Joseph Smith and his successors.'],['The Pearl of Great Price','Including the Book of Abraham and Joseph Smith’s account of his first vision.']]}},
 {id:'ten',g:'living',name:'Tenrikyo',color:'#B5452F',origin:[135.84,34.6],
  intro:'The teaching of Nakayama Miki, in whom, followers believe, God the Parent, Tenri-Ō-no-Mikoto, revealed the path to the Joyous Life.',
  rows:[
   {w:'The revelation',d:'26 October 1838',kind:'documented',t:'During a healing rite at her home in Shoyashiki village, Nakayama Miki becomes, followers believe, the Shrine of God.'},
   {w:'The Ofudesaki',d:'1869–1882',kind:'documented',t:'Her 1,711 verses, the Tip of the Writing Brush, set out the teaching.'},
   {w:'Recognised',d:'1908; on its own 1970',kind:'documented',t:'The state recognised it as a sect of Shinto; in 1970 it declared itself a religion in its own right.'}],
  steps:[
   {y:1838,t:'Shoyashiki village, now Tenri city: the Jiba, place of human origin',a:[[135.84,34.6,50]]},
   {y:1900,t:'Across Japan',a:[[137,36,450]]},
   {y:1930,t:'Japanese emigrants carry it to Korea, Taiwan, Brazil and Hawaii',a:[[127,37,150],[-47,-23,200],[-157.9,21.3,60]]}]},
 {id:'ras',g:'living',name:'Rastafari',color:'#3D8B4F',origin:[-76.8,18.0],
  intro:'The movement born in Jamaica after the crowning of Haile Selassie I of Ethiopia in 1930, honouring him as the returned Messiah, Jah, and looking to Africa, Zion, as home.',
  rows:[
   {w:'The coronation',d:'2 November 1930',kind:'documented',t:'Ras Tafari Makonnen is crowned Emperor Haile Selassie I in Addis Ababa; Jamaican preachers see in it the fulfilment of prophecy.'},
   {w:'The first preachers',d:'1932–1940',kind:'documented',t:'Leonard Howell, Joseph Hibbert and Archibald Dunkley preach in Jamaica; Howell founds the Pinnacle community in 1940 and is jailed more than once.'},
   {w:'The emperor in Jamaica',d:'21 April 1966',kind:'documented',t:'Crowds meet Haile Selassie’s plane at Kingston; the day is still kept as Grounation Day.'},
   {w:'Across the world',d:'1970s',kind:'documented',t:'Reggae, above all Bob Marley, carries Rastafari to Britain, Africa and beyond.'}],
  steps:[
   {y:1930,t:'Jamaica',a:[[-77.3,18.1,120]]},
   {y:1948,t:'Shashamane in Ethiopia, land granted by the emperor',a:[[38.6,7.2,40]]},
   {y:1970,t:'Britain, North America and Africa',a:[[-0.1,51.5,80],[-74,40.7,60],[31,-20,200]]}],
 thick:{practice:[['Reasoning and Nyabinghi','Gatherings to talk and to drum, chant and pray; the Nyabinghi drums set the rhythm.'],['Ital living','Natural, often vegan, food; dreadlocks as a vow (after Numbers 6); the sacramental use of ganja.']]}},
 {id:'kmb',g:'living',parent:'chr',name:'Kimbanguist Church',color:'#5A8FA3',origin:[14.73,-5.25],
  intro:'The Church of Jesus Christ on Earth through His Special Envoy Simon Kimbangu, the largest of the African-founded churches.',
  rows:[
   {w:'The healing ministry',d:'April – September 1921',kind:'documented',t:'Simon Kimbangu heals and preaches at Nkamba; the Belgians arrest him, and he dies in prison in Élisabethville in 1951.'},
   {w:'Underground',d:'1921–1959',kind:'documented',t:'His followers are deported across the colony, spreading the faith as they go.'},
   {w:'Recognised',d:'24 December 1959',kind:'documented',t:'The colonial state recognises the church; it joins the World Council of Churches in 1969.'}],
  steps:[
   {y:1921,t:'Nkamba and the lower Congo',a:[[14.73,-5.25,100]]},
   {y:1940,t:'Spread by deportees across the Belgian Congo',a:[[22,-3,700]]},
   {y:1960,t:'Congo, Angola, Congo-Brazzaville',a:[[18,-6,600]]}]},
 {id:'ahm',g:'living',parent:'isl',name:'Ahmadiyya',color:'#2F7A5F',origin:[75.4,31.82],
  intro:'The movement founded by Mirza Ghulam Ahmad of Qadian, whom Ahmadis hold to be the promised Messiah and Mahdi. Ahmadis see themselves as Muslims; most other Muslims do not accept them as such, and in Pakistan they are barred by law from calling themselves Muslim.',
  rows:[
   {w:'The pledge',d:'1889',kind:'documented',t:'Mirza Ghulam Ahmad takes the first pledges of allegiance at Ludhiana.'},
   {w:'The split',d:'1914',kind:'documented',t:'The Lahore Ahmadiyya movement, which sees him as a reformer rather than a prophet, separates from the Qadian community.'},
   {w:'Pakistan declares them non-Muslim',d:'1974',kind:'documented',t:'A constitutional amendment; laws of 1984 forbid them to call themselves Muslims, and the head of the community moves to London.'}],
  steps:[
   {y:1889,t:'Qadian, in the Punjab',a:[[75.4,31.82,80]]},
   {y:1920,t:'Missions in West Africa, Britain and Indonesia',a:[[-1,7.5,300],[-0.1,51.5,60],[107,-6.5,150]]},
   {y:1948,t:'Rabwah, Pakistan, after Partition',a:[[72.92,31.75,70]]}]},
 {id:'sia',g:'living',parent:'isl',name:'Shia Islam',color:'#3B6E8F',origin:[44.31,32.0],
  intro:'The Muslims who hold that leadership after the Prophet belonged to Ali and to Imams of his line, the descendants of Ali and Fatima: today the Twelvers of Iran, Iraq, Lebanon, Bahrain and South Asia, the Ismailis and the Zaydis of Yemen.',
  rows:[
   {w:'The party of Ali',d:'7th century',kind:'conventional',t:'Shiʿat ʿAli, “the party of Ali”, grows from those who backed his claim; Karbala (680) gives it its martyr and its mourning.'},
   {w:'Zaydis',d:'740; Yemen from 897',kind:'documented',t:'Zayd ibn Ali dies in revolt at Kufa; Zaydi imams rule in Yemen from 897, with breaks, until 1962.'},
   {w:'The Fatimids',d:'909–1171',kind:'documented',t:'An Ismaili caliphate rises in Tunisia, founds Cairo in 969 and al-Azhar soon after, and rules Egypt for two centuries.'},
   {w:'The Greater Occultation',d:'941',kind:'conventional',t:'Twelvers date from this year the end of the Hidden Imam’s deputies; from then on scholars guide the community in his absence.'},
   {w:'Iran becomes Twelver Shia',d:'1501',kind:'documented',t:'Shah Ismail I makes Twelver Shiism the religion of the Safavid state, and Iran, mostly Sunni before, slowly follows.'},
   {w:'The Iranian revolution',d:'1979',kind:'documented',t:'Ayatollah Khomeini founds an Islamic Republic ruled by a senior jurist, a doctrine many Shia scholars reject.'}],
  steps:[
   {y:680,t:'Kufa and Karbala',a:[[44.2,32.3,150]]},
   {y:897,t:'Zaydi imams in northern Yemen',a:[[43.76,16.94,170]]},
   {y:909,t:'The Fatimids in Ifriqiya, then Egypt, Syria and the Hijaz',a:[[10,35.5,280,972],[31,28,420,1171],[36.5,33,250,1070]]},
   {y:945,t:'The Buyids, Shia rulers of Iraq and western Iran',a:[[48,33,500,1055]]},
   {y:1090,t:'The Nizari Ismailis of Alamut',a:[[50.59,36.44,90,1256]]},
   {y:1300,t:'Jabal Amil in Lebanon, and Bahrain',a:[[35.4,33.3,50],[50.55,26.1,50]]},
   {y:1501,t:'Safavid Iran',a:[[53,32.5,800]]},
   {y:1520,t:'Shia kingdoms of the Deccan, until 1687',a:[[78.4,17.4,250,1687]]},
   {y:1900,t:'Ismaili communities of the Aga Khan in South Asia, East Africa and later the West',a:[[69,23,250],[39.6,-4,150]]}],
 thick:{beings:[['The Imams','Twelve for the Twelvers, from Ali to Muhammad al-Mahdi, held to be sinless and divinely guided; the Ismailis follow a different line to a living Imam, the Aga Khan for the Nizaris.'],['The Hidden Imam','The twelfth Imam, in Twelver belief alive in hiding since the 9th century, who will return as the Mahdi with Jesus to fill the earth with justice.']],
 practice:[['Muharram and Ashura','Ten days of mourning for Husayn: gatherings (majalis), processions and passion plays (taʿziyeh).'],['Pilgrimage to the shrines','Ziyara to the tombs of the Imams and their kin; the Arbaʿeen walk to Karbala draws millions.'],['Following a marjaʿ','Twelvers choose a senior living jurist whose rulings they follow.']],
 places:[['Najaf',44.31,31.99,'The shrine of Imam Ali and the oldest great seminary.'],['Karbala',44.03,32.62,'The shrines of Husayn and his brother Abbas.'],['Mashhad',59.61,36.29,'Shrine of the eighth Imam, Ali al-Rida, the only Imam buried in Iran.'],['Qom',50.88,34.64,'Shrine of Fatima al-Maʿsuma, sister of the eighth Imam, and Iran’s seminary city.'],['Samarra',43.87,34.2,'Shrine of the tenth and eleventh Imams, where the twelfth was last seen; bombed in 2006 and rebuilt.'],['Al-Azhar, Cairo',31.26,30.05,'Founded by the Fatimids in 970–72; Sunni since Saladin.']],
 texts:[['Nahj al-Balagha','Sermons and letters of Ali, gathered by al-Sharif al-Radi (c. 1000).'],['Al-Kafi','Al-Kulayni’s collection of the sayings of the Imams, 10th century.'],['Al-Sahifa al-Sajjadiyya','Prayers of the fourth Imam, Ali Zayn al-Abidin.']]}},

/* ============ ancient world ============ */
 {id:'egy',g:'ancient',name:'Egyptian religion',color:'#C98B2B',origin:[31.2,26.5],
  intro:'The worship of Ra, Osiris, Isis, Amun, Ptah and many other gods along the Nile, kept up for more than three thousand years.',
  rows:[
   {w:'Roots',d:'Before c. 3100 BCE',kind:'unknown',t:'Predynastic graves and shrines show rites before writing; what they meant is inferred.'},
   {w:'First religious texts',d:'c. 2350 BCE',kind:'documented',t:'The Pyramid Texts in the tomb of King Unas are the oldest known body of religious writing.'},
   {w:'The Book of the Dead',d:'from c. 1550 BCE',kind:'documented',t:'Spells for the dead written on papyrus and buried with them, growing out of the Coffin Texts of the Middle Kingdom.'},
   {w:'Akhenaten and the Aten',d:'c. 1350–1335 BCE',kind:'conventional',t:'The king closes the temples of Amun and worships the sun disc alone; after his death the old gods return and his name is erased.'},
   {w:'Serapis',d:'c. 300 BCE',kind:'conventional',t:'The Ptolemies promote Serapis, a god joining Osiris and the Apis bull in Greek form, with his great temple at Alexandria.'},
   {w:'Last temple',d:'537 CE',kind:'documented',t:'The last hieroglyphic inscription is dated 394 CE; the temple of Isis at Philae was closed around 537.'}],
  steps:[
   {y:-3500,t:'The Nile valley and delta',a:[[31.2,27,450,400],[31,30.5,200,400]]},
   {y:-2700,t:'Heliopolis, city of Ra and the nine gods (the Ennead)',a:[[31.31,30.13,40]]},
   {y:-2650,t:'Memphis and Saqqara, city of Ptah; the Step Pyramid of Djoser',a:[[31.25,29.85,40]]},
   {y:-2000,t:'Abydos, the burial place of Osiris, where pilgrims followed his mysteries',a:[[31.92,26.18,40]]},
   {y:-1550,t:'Thebes: Karnak and Luxor, house of Amun-Ra',a:[[32.66,25.72,50]]},
   {y:-1345,t:'Amarna, Akhenaten’s city of the Aten, left soon after his death',a:[[30.9,27.65,30,-1330]]},
   {y:-380,t:'Philae, island temple of Isis',a:[[32.88,24.01,25]]},
   {y:-1500,t:'New Kingdom temples in Nubia',a:[[31.5,21.5,250,-1000]]},
   {y:-300,t:'Isis worship spreads across the Greek and Roman world',a:[[20,38,500,400]]},
   {y:400,t:'Only Philae, at the southern border, keeps its temple open',a:[[32.9,24,80,537]]}],
 thick:{beings:[['Ra','The sun god who sails the sky by day and the underworld by night, joined with others as Amun-Ra and Ra-Horakhty.'],['Osiris and Isis','The king killed by his brother Seth, made whole by his wife Isis, and ruler of the dead; Isis, the great mother and magician, became a goddess of the whole Roman world.'],['Horus','Son of Isis and Osiris who defeats Seth; every living king was the Horus on earth.'],['Amun','“The hidden one”, god of Thebes, who became king of the gods in the New Kingdom.'],['Ptah','Creator god of Memphis, who made the world by thought and word in the Memphite Theology.'],['Maat','Truth, justice and the right order of the world, which the king and the gods uphold.']],
 practice:[['The daily temple rite','Priests opened the shrine at dawn, washed, clothed and fed the god’s statue, and sealed it again; ordinary people stayed in the outer courts.'],['Mummification and the judgment','The dead were preserved and given spells; their heart was weighed against Maat’s feather before Osiris.'],['Festivals','At the Opet feast Amun’s statue sailed from Karnak to Luxor; in the Beautiful Feast of the Valley it crossed to the tombs of the west.'],['Sacred animals','The Apis bull of Memphis was buried in the Serapeum; in the late period millions of mummified ibises, cats and falcons were offered.']],
 places:[['Heliopolis (Iunu)',31.31,30.13,'City of Ra, where the world first rose from the waters; its one standing obelisk is of Senusret I.'],['Saqqara',31.22,29.87,'Burial ground of Memphis, with Djoser’s Step Pyramid and the tomb of Unas.'],['Abydos',31.92,26.18,'The holy city of Osiris, with the temple of Seti I and its king list.'],['Karnak',32.66,25.72,'The largest temple complex of Egypt, built and rebuilt for Amun over two thousand years.'],['Amarna (Akhetaten)',30.9,27.65,'Akhenaten’s new capital for the Aten, built and abandoned within about twenty years.'],['Philae',32.88,24.01,'The temple of Isis, the last to close; moved to a nearby island in the 1970s to save it from Lake Nasser.']],
 texts:[['The Pyramid Texts','Spells carved in the burial chambers of kings from Unas (c. 2350 BCE).'],['The Coffin Texts','Spells painted in the coffins of officials of the Middle Kingdom.'],['The Book of the Dead','Spells on papyrus for the journey through the underworld, from the New Kingdom on.'],['The Great Hymn to the Aten','Akhenaten’s hymn, carved in the tomb of Ay at Amarna.'],['The Shabaka Stone','A text of c. 710 BCE on Ptah’s creation by word, claiming to copy an old worm-eaten book; the claim is debated.']]}},
 {id:'mes',g:'ancient',name:'Mesopotamian religion',color:'#9C6B3E',origin:[46,31],
  intro:'The religion of Sumer, Akkad, Babylon and Assyria: Anu, Enlil, Enki, Inanna/Ishtar, and later Marduk and Ashur, each god at home in a city temple.',
  rows:[
   {w:'First temples',d:'c. 5000 BCE',kind:'conventional',t:'Excavated temples at Eridu, rebuilt on the same spot for millennia, are dated by archaeology.'},
   {w:'First texts',d:'c. 3200 BCE',kind:'documented',t:'Archaic tablets from Uruk include lists of gods and offerings.'},
   {w:'Marduk becomes king of the gods',d:'c. 1100 BCE',kind:'conventional',t:'The Enuma Elish, recited at the Babylonian new year, tells how Marduk defeated Tiamat and was made king; many scholars date it to the reign of Nebuchadnezzar I, who brought Marduk’s statue home from Elam.'},
   {w:'The akitu festival',d:'1st millennium BCE',kind:'documented',t:'The twelve-day new year rite in Babylon, when the king took Marduk’s hand and the gods’ statues came in procession.'},
   {w:'Babylon falls to Cyrus',d:'539 BCE',kind:'documented',t:'Nabonidus’s devotion to the moon god Sin had angered Marduk’s priests; Cyrus presents himself as Marduk’s choice.'}],
  steps:[
   {y:-3500,t:'Sumer, the cities of the southern plain',a:[[46,31.3,300,100]]},
   {y:-2300,t:'Akkad and the middle Euphrates',a:[[43.5,33.8,350,100]]},
   {y:-1800,t:'Assyria in the north',a:[[43.2,36.2,250,-600]]},
   {y:100,t:'Last cuneiform tablets (c. 75 CE); the moon god of Harran is worshipped until the 11th century',a:[[39,36.9,100,1050]]}],
  thick:{
   beings:[
    ['Anu (An)','The sky, father of the gods, at home in Uruk.'],
    ['Enlil','Lord Wind, king of the gods for the Sumerians, at Nippur.'],
    ['Enki (Ea)','God of the sweet waters, wisdom and craft, at Eridu.'],
    ['Inanna (Ishtar)','Goddess of love and war, the morning and evening star, at Uruk.'],
    ['Nanna (Sin), Utu (Shamash)','Moon at Ur and Harran; Sun and justice at Larsa and Sippar.'],
    ['Marduk and Ashur','City gods of Babylon and Assur who rose to rule the gods.']],
   practice:[
    ['The temple as the god’s house','Statues were fed, washed and clothed each day by priests.'],
    ['Divination','Reading the livers of sheep, the stars and omens of every kind.'],
    ['Lament and incantation','Priests sang to calm angry gods and drove out demons with spells.'],
    ['Ziggurats','Stepped temple towers rising from the city.']],
   places:[
    ['Nippur',45.23,32.13,'City of Enlil, the religious centre of Sumer.'],
    ['Uruk',45.64,31.32,'City of Anu and Inanna, with the Eanna temple.'],
    ['Ur',46.1,30.96,'City of Nanna, with its great ziggurat.'],
    ['Eridu',45.99,30.82,'City of Enki, the first city in Sumerian myth.'],
    ['Babylon',44.42,32.54,'City of Marduk, with the Esagila temple and the Etemenanki ziggurat.'],
    ['Assur',43.26,35.46,'City of the god Ashur.']],
   texts:[
    ['The Epic of Gilgamesh','From Sumerian poems to the standard Babylonian version.'],
    ['Enuma Elish','The Babylonian creation epic.'],
    ['Atrahasis','The story of the flood.'],
    ['Hymns of Enheduanna','To Inanna, the earliest authored literature known.']]}},
 {id:'ela',g:'ancient',name:'Elamite religion',color:'#8A7A55',origin:[48.3,32.2],
  intro:'The religion of Elam in southwest Iran, with gods such as Inshushinak and Humban.',
  rows:[{w:'First texts',d:'c. 3000 BCE',kind:'documented',t:'Proto-Elamite tablets begin then, though most religious detail comes from later inscriptions.'}],
  steps:[{y:-3200,t:'Susa and the Iranian highlands',a:[[50,31.5,300,-500]]}]},
 {id:'ind',g:'ancient',name:'Indus Valley religion',color:'#B06A4F',origin:[68.1,27.3],
  intro:'The religion of the Harappan cities. Their script is undeciphered, so their beliefs are known only from objects: seals, figurines and great baths.',
  rows:[{w:'Beginning and beliefs',d:'Unknown',kind:'unknown',t:'The cities flourished c. 2600–1900 BCE. Links to later Hindu gods and yoga have been proposed but remain theories.'}],
  steps:[
   {y:-3300,t:'Early towns of the Indus',a:[[70,28,450,-1800]]},
   {y:-2600,t:'Harappa and Mohenjo-daro at their height',a:[[72,26,650,-1800]]}]},
 {id:'sin',g:'indigenous',name:'South Indian traditions',color:'#B9783E',origin:[78.5,11],
  intro:'The worship of local gods and goddesses in Tamil and other southern lands, much of which later became part of Hinduism.',
  rows:[
   {w:'First texts',d:'c. 1st – 3rd century CE',kind:'conventional',t:'The Tamil Sangam poems name gods such as Murugan and the war goddess Korravai.'},
   {w:'Roots',d:'Before records',kind:'unknown',t:'Neolithic and megalithic burials across the south suggest older rites.'}],
  steps:[
   {y:-3500,t:'Neolithic and later megalithic peoples of the south',a:[[78,14,750,600]]},
   {y:600,t:'Village goddesses are still worshipped today alongside temple Hinduism',a:[[78.5,11.5,350]]}]},
 {id:'min',g:'ancient',name:'Minoan religion',color:'#5E9AA8',origin:[25.1,35.3],
  intro:'The religion of Bronze Age Crete, with peak sanctuaries, sacred caves and goddess figures. Its script, Linear A, is undeciphered.',
  rows:[{w:'Palace period',d:'c. 2000–1450 BCE',kind:'conventional',t:'Dated by archaeology. Who the Minoans worshipped is inferred from images, since the texts cannot be read.'}],
  steps:[{y:-3000,t:'Crete and the southern Aegean',a:[[25,35.2,180,-1400]]}]},
 {id:'can',g:'ancient',name:'Canaanite and Phoenician religion',color:'#A0522D',origin:[35.8,35.6],
  intro:'The worship of El, Baal, Asherah, Astarte and Melqart in the Levant, carried across the Mediterranean by Phoenician sailors.',
  rows:[
   {w:'First texts',d:'c. 1400–1200 BCE',kind:'documented',t:'The tablets of Ugarit tell the myths of Baal and El.'},
   {w:'Roots',d:'Before records',kind:'unknown',t:'Temples in the Levant go back to the Bronze Age, but the gods worshipped there before Ugarit are mostly inferred.'},
   {w:'Ugarit destroyed',d:'c. 1185 BCE',kind:'conventional',t:'The city falls in the collapse at the end of the Bronze Age; its tablets, baked in the fire, survive.'},
   {w:'YHWH and Asherah',d:'c. 800 BCE',kind:'documented',t:'Inscriptions at Kuntillet Ajrud in Sinai bless “by YHWH and his Asherah”, showing Israelite and Canaanite worship overlapping.'},
   {w:'The tophet of Carthage',d:'8th–2nd century BCE',kind:'theoretical',t:'Urns of infant and animal bones beneath stelae to Baal Hammon and Tanit. Whether they show child sacrifice, as Greek, Roman and biblical writers claimed, or a cemetery for children who died young is debated.'}],
  steps:[
   {y:-3000,t:'The Levant coast and inland',a:[[36,33.8,260,300]]},
   {y:-800,t:'Phoenician colonies: Carthage, Cyprus, Sicily, Spain',a:[[10.3,36.8,220,300],[33,35,120,200],[-6,36.5,150,0]]}],
  thick:{
   beings:[
    ['El','Father of the gods, the aged king, “creator of creatures”.'],
    ['Baal (Hadad)','The storm god, who defeats Sea (Yam) and Death (Mot) and brings the rain.'],
    ['Asherah (Athirat)','Mother of the gods, El’s consort.'],
    ['Anat and Astarte','Warrior goddesses; Anat rescues Baal from Death.'],
    ['Melqart, Eshmun, Tanit','City gods of Tyre and Sidon, and Carthage’s great goddess.']],
   practice:[
    ['Sacrifice and feasts','Offerings listed in the Ugarit ritual texts.'],
    ['The marzeah','A religious banqueting club, also known from the Bible.'],
    ['High places and standing stones','Open-air shrines with stone pillars (massebot).'],
    ['Royal ancestor cult','The dead kings, the rapi’uma, invoked at Ugarit.']],
   places:[
    ['Ugarit (Ras Shamra)',35.78,35.6,'City whose tablets preserve the myths; temples of Baal and of Dagan.'],
    ['Byblos',35.65,34.12,'Ancient temple city of the Lady of Byblos.'],
    ['Tyre',35.2,33.27,'City of Melqart, mother city of Carthage.'],
    ['Carthage',10.32,36.85,'Phoenician city in Africa, with the tophet of Baal Hammon and Tanit.']],
   texts:[
    ['The Baal Cycle, Kirta and Aqhat','Epic poems on clay tablets in Ugaritic alphabetic cuneiform.'],
    ['Phoenician inscriptions','Dedications and royal texts across the Mediterranean.'],
    ['Philo of Byblos','A Greek retelling of a Phoenician history of the gods, kept in quotations by Eusebius.']]}},
 {id:'ana',g:'ancient',name:'Anatolian religions',color:'#93774F',origin:[34.6,40],
  intro:'The religions of the Hittites, Hurrians and Phrygians in Anatolia, famous for the “thousand gods of Hatti” and later for the Mother Goddess Cybele.',
  rows:[{w:'First texts',d:'c. 1650 BCE',kind:'documented',t:'The Hittite archives at Hattusa include rituals, prayers and treaties sworn by the gods.'}],
  steps:[
   {y:-2000,t:'Central Anatolia',a:[[34,39.5,450,300]]},
   {y:-200,t:'Cybele, the Great Mother, is brought to Rome (204 BCE)',a:[]}]},
 {id:'gre',g:'ancient',name:'Greek religion',color:'#3E7CB1',origin:[22.5,38.5],
  intro:'The worship of Zeus, Hera, Athena, Apollo and the other Olympians, together with heroes and mystery cults, in the Greek cities.',
  rows:[
   {w:'First names of the gods',d:'c. 1400 BCE',kind:'documented',t:'Linear B tablets from Mycenaean palaces list offerings to Zeus, Hera and Poseidon.'},
   {w:'The first Olympiad',d:'776 BCE',kind:'conventional',t:'The traditional start of the games for Zeus at Olympia, the base of later Greek dating; archaeology shows worship there earlier.'},
   {w:'The oracle at Delphi',d:'8th century BCE – 4th century CE',kind:'conventional',t:'Apollo’s priestess, the Pythia, answered cities and individuals for over a thousand years.'},
   {w:'The Derveni papyrus',d:'c. 340 BCE',kind:'documented',t:'A charred scroll from a tomb near Thessaloniki, commenting on an Orphic poem; the oldest surviving book in Europe.'},
   {w:'End of public worship',d:'391–392 CE',kind:'documented',t:'The emperor Theodosius bans sacrifice; some rites continue in private for generations.'}],
  steps:[
   {y:-2000,t:'Mainland Greece and the Aegean',a:[[23,38.5,350,450]]},
   {y:-750,t:'Colonies in Sicily, southern Italy and the Black Sea',a:[[15,38,250,450],[33,45,250,450],[29,40.5,200,450]]},
   {y:-330,t:'Greek cults spread east with Alexander',a:[[36,35,350,450]]}],
  thick:{
   beings:[
    ['The Olympians','Zeus, Hera, Poseidon, Demeter, Athena, Apollo, Artemis, Ares, Aphrodite, Hermes, Hephaestus, Dionysus (or Hestia).'],
    ['Demeter and Persephone','Mother and daughter of the grain and the underworld, at the heart of the Eleusinian Mysteries.'],
    ['Heroes','Great dead, such as Heracles, Theseus and Asclepius, worshipped at their tombs.'],
    ['Nymphs and local gods','Spirits of springs, trees and mountains, and the gods of each city.']],
   practice:[
    ['Sacrifice','Animal offerings at an altar before the temple, shared as a feast.'],
    ['Oracles','Questions put to the gods at Delphi, Dodona, Didyma and elsewhere.'],
    ['Mysteries','Secret initiations, at Eleusis and of Dionysus and Orpheus, promising a better lot after death.'],
    ['Festivals and games','The Panathenaia for Athena; the Olympic, Pythian, Isthmian and Nemean games for the gods.']],
   places:[
    ['Delphi',22.5,38.48,'Sanctuary of Apollo and his oracle, “the navel of the world”.'],
    ['Olympia',21.63,37.64,'Sanctuary of Zeus and home of the Olympic games.'],
    ['Eleusis',23.54,38.04,'Site of the Mysteries of Demeter and Persephone.'],
    ['Dodona',20.79,39.55,'Oldest oracle of Zeus, read from the rustling of an oak.'],
    ['Epidaurus',23.08,37.6,'Sanctuary of Asclepius, where the sick slept to be healed in dreams.'],
    ['The Acropolis of Athens',23.73,37.97,'Temples of Athena, including the Parthenon.']],
   texts:[
    ['Homer and Hesiod','The Iliad, the Odyssey, the Theogony: the gods as the Greeks told of them.'],
    ['The Homeric Hymns','Hymns to the gods, including Demeter and the founding of Eleusis.'],
    ['Inscriptions','Sacred laws, calendars and dedications found at sanctuaries.']]}},
 {id:'rom',g:'ancient',name:'Roman religion',color:'#8B3A3A',origin:[12.5,41.9],
  intro:'The public cults of Rome: Jupiter, Juno, Minerva, Mars and the household gods, joined over time by gods from across the empire.',
  rows:[
   {w:'Roots',d:'Before c. 700 BCE',kind:'theoretical',t:'Latin and Etruscan cults are older than any Roman text. Rome’s own founding date, 753 BCE, is tradition.'},
   {w:'End of public worship',d:'391–392 CE',kind:'documented',t:'Theodosius bans sacrifice and closes the temples.'}],
  steps:[
   {y:-700,t:'Rome and Latium',a:[[12.5,42,200,400]]},
   {y:-200,t:'All of Italy',a:[[13,42.5,450,400]]},
   {y:-50,t:'Temples across the empire, beside local gods',a:[[2,46,450,400],[-4,40,400,400],[9,35,400,400],[30,38,400,400]]}]},
 {id:'cel',g:'ancient',name:'Celtic religion',color:'#4E8A6E',origin:[13.6,47.6],
  intro:'The religion of the Celtic-speaking peoples, with druids, sacred groves and gods such as Lugus, Taranis and Brigid.',
  rows:[
   {w:'First descriptions',d:'c. 50 BCE',kind:'documented',t:'Julius Caesar describes the druids of Gaul. The Celts themselves left few written words about their gods.'},
   {w:'Roots',d:'Before records',kind:'unknown',t:'Hallstatt and La Tène finds (from c. 800 BCE) show offerings in lakes and rivers.'},
   {w:'Three gods named',d:'c. 60 CE',kind:'documented',t:'The Roman poet Lucan names Teutates, Esus and Taranis as gods of Gaul honoured with blood; later Roman commentators disagree on which Roman god each matched.'},
   {w:'Druids suppressed',d:'1st century CE',kind:'documented',t:'Pliny and Suetonius say Tiberius and Claudius banned the druids; Tacitus describes the Roman attack on the druid stronghold of Anglesey in 60 CE.'},
   {w:'Irish and Welsh myths written',d:'c. 8th – 14th century',kind:'conventional',t:'Christian monks and scribes wrote down the tales of Lug, the Morrígan and Cú Chulainn, and later the Welsh Mabinogi. How much of the older religion they keep is debated.'}],
  steps:[
   {y:-800,t:'Central Europe',a:[[10,48,500,0]]},
   {y:-400,t:'Gaul, Britain, Ireland and Iberia',a:[[2,47,500,200],[-2,53,350,600],[-8,53,220,600],[-6,42,250,100]]},
   {y:-50,t:'Caesar takes Alesia; Gaul’s gods are honoured from now on in Roman forms and Latin inscriptions',a:[[4.5,47.54,80,400]]},
   {y:60,t:'Rome attacks the druids on Anglesey',a:[[-4.35,53.25,40,65]]}],
 thick:{beings:[['Lugus, Irish Lug','Named in inscriptions from Spain to Switzerland and in place names such as Lugdunum (Lyon); in Irish tales Lug of many skills leads the gods to victory. Caesar’s “Mercury”, the most honoured god of Gaul, is often taken to be him (a theory).'],['Taranis','The thunderer named by Lucan; a few Roman-era altars name him, and the wheel god of Gaulish art may be him.'],['Epona','Goddess of horses, honoured across the Roman Empire by Gaulish and Roman cavalry alike, with a feast day on 18 December in one Italian calendar.'],['Brigid, Brigantia','Cormac’s Glossary (c. 900) calls Brigit a goddess of poets, with sisters of healing and of smithcraft; Brigantia was honoured in northern Britain.'],['The Morrígan','Irish war goddess, often one of three, who foretells and shapes battle in the Táin and the tale of Mag Tuired.'],['Cernunnos','The antlered god, named once, on the Pillar of the Boatmen in Paris (14–37 CE); the antlered figure on the Gundestrup cauldron is usually identified with him.']],
 practice:[['The druids','Caesar says they judged disputes, taught that souls pass to new bodies, trained for up to twenty years without writing, and met yearly in the land of the Carnutes.'],['Offerings in water','Swords, shields and cauldrons were thrown into lakes, rivers and bogs, as at La Tène and Llyn Cerrig Bach.'],['The four feasts','Irish texts name Samain, Imbolc, Beltaine and Lughnasa; the Coligny calendar marks a month called Samon-.'],['Mistletoe and oak','Pliny tells of druids in white cutting mistletoe from an oak with a golden sickle on the sixth day of the moon.']],
 places:[['Alesia',4.5,47.54,'The Gaulish hill fort where Caesar defeated Vercingetorix in 52 BCE; later a Gallo-Roman town with a sanctuary of the god Ucuetis.'],['Coligny',5.35,46.38,'Where the bronze Coligny calendar was found in 1897: a Gaulish lunar and solar calendar of the 2nd century CE, written in Latin letters.'],['Sources of the Seine',4.72,47.49,'Healing sanctuary of the goddess Sequana, where hundreds of wooden offerings shaped as body parts were found.'],['Anglesey (Ynys Môn)',-4.35,53.25,'The druid stronghold attacked by Rome in 60 CE; the lake of Llyn Cerrig Bach held weapons and chains given as offerings.'],['Emain Macha (Navan Fort)',-6.7,54.35,'Royal site of Ulster in the tales; a great round timber building was raised here around 95 BCE (dated by tree rings) and then burned on purpose.'],['Newgrange (Brú na Bóinne)',-6.48,53.69,'A tomb built c. 3200 BCE, long before Celtic speech came to Ireland; the medieval tales made it the home of the Dagda and of Óengus.']],
 texts:[['Caesar, The Gallic War, book 6','The fullest outside account of druids and the gods of Gaul (c. 50 BCE), written by their conqueror.'],['The Coligny calendar','Bronze plates naming months and good and bad days, 2nd century CE.'],['The Larzac tablet','A lead tablet of c. 100 CE in Gaulish, a spell naming a group of women; found in 1983.'],['The Irish tales','Lebor na hUidre (c. 1100) and other manuscripts hold the Táin and the Mythological Cycle.']]}},
 {id:'pre',g:'ancient',name:'Prehistoric Europe',color:'#7F8C6A',origin:[-1.8,51.2],
  intro:'The farming peoples who built Stonehenge, Newgrange and the great stone rows of Brittany. Their beliefs are known only from the monuments they left.',
  rows:[{w:'Beliefs',d:'Unknown',kind:'unknown',t:'The monuments are dated by archaeology (Stonehenge c. 3000–1500 BCE). Ideas about sun worship or ancestors are theories.'}],
  steps:[{y:-3500,t:'Atlantic and central Europe',a:[[3,49,900,-1000],[18,50,800,-1300],[-3,53,400,-800]]}]},
 {id:'ger',g:'ancient',name:'Germanic and Norse religion',color:'#5B7D9A',origin:[10,56],
  intro:'The religion of the Germanic peoples, with Odin, Thor, Freyja and the other gods later recorded in the Norse Eddas.',
  rows:[
   {w:'First descriptions',d:'98 CE',kind:'documented',t:'Tacitus describes the Germanic tribes in his Germania. The Norse myths were written down in Iceland in the 13th century, after conversion.'}],
  steps:[
   {y:-1000,t:'Scandinavia and northern Germany (from about 750, see Norse religion)',a:[[11,56,450,750]]},
   {y:0,t:'Across Germania',a:[[12,52,500,800]]},
   {y:450,t:'Anglo-Saxon England, until the 7th century',a:[[-1,52.5,250,700]]}]},
 {id:'nor',g:'ancient',parent:'ger',name:'Norse religion',color:'#34558B',origin:[17.63,59.9],
  intro:'The religion of the Scandinavians of the Viking Age and before. The gods of the Æsir, Odin and Thor among them, and of the Vanir, Freyr and Freyja, were honoured at feasts and sacrifices in halls, groves and at great cult sites such as Uppsala. What we know of their myths was written down in Christian Iceland, two centuries after the conversion.',
  rows:[
   {w:'Runestones and court poetry',d:'9th–11th century',kind:'documented',t:'Runic inscriptions and the verses of skalds, many composed for pagan kings, are the closest sources to the old religion.'},
   {w:'Iceland accepts Christianity',d:'999 or 1000',kind:'documented',t:'The Althing chose to become Christian, while allowing private sacrifice for a time; Ari Þorgilsson told the story about 120 years later.'},
   {w:'The myths written down',d:'c. 1220–1270',kind:'documented',t:'Snorri Sturluson’s Prose Edda and the Codex Regius of the Poetic Edda, in Christian Iceland. How far they reflect pagan belief is debated.'},
   {w:'Revived',d:'1973',kind:'documented',t:'Iceland recognised the Ásatrú Fellowship as a religion; other heathen groups have formed since.'}],
  thick:{
   beings:[
    ['Odin','Chief of the Æsir, god of wisdom, poetry, magic and the warrior dead, who hung nine nights on the world tree to win the runes.'],
    ['Thor','God of thunder and protector of gods and people, with his hammer Mjöllnir; widely worshipped, to judge from place names and hammer pendants.'],
    ['Freyja','Goddess of the Vanir, of love and seiðr magic, who receives half of those who die in battle.'],
    ['Freyr','God of the Vanir, of fertility, peace and good harvests, honoured with Thor and Odin at Uppsala.'],
    ['Frigg','Odin’s wife, who knows the fates of all; she failed to save her son Baldr from death.'],
    ['The Æsir and the Vanir','Two families of gods, who fought a war and made peace by exchanging hostages.']],
   practice:[
    ['Blót','Sacrifice and feast: animals were killed, their blood sprinkled, and the meat eaten together with toasts to the gods.'],
    ['Seiðr','Trance magic to learn the future or change it, practised by seeresses (völur).'],
    ['Burial','The dead were buried or burned with goods for the next life; kings and queens in ships, as at Oseberg (834).'],
    ['Sacred places','Rites were held in halls, at outdoor altars (hörgr), in groves and by springs.']],
   places:[
    ['Gamla Uppsala',17.63,59.9,'Royal mounds and, in Adam of Bremen’s account (c. 1075), a temple of Thor, Odin and Freyr with a great sacrifice every nine years.'],
    ['Lejre',11.97,55.6,'Royal seat on Zealand where, Thietmar of Merseburg wrote (c. 1015), men and animals were sacrificed every nine years.'],
    ['Uppåkra',13.17,55.67,'In Skåne, a small wooden cult house, rebuilt several times over centuries, found with gold-foil figures and offerings.'],
    ['Þingvellir',-21.13,64.26,'The assembly plain of Iceland, where the Althing accepted Christianity.']],
   texts:[
    ['Poetic Edda','Poems of the gods and heroes, such as the Völuspá, the seeress’s prophecy of the world’s beginning and end; in a manuscript of about 1270.'],
    ['Prose Edda','Snorri Sturluson’s handbook of the myths for poets, written about 1220.'],
    ['Skaldic verse','Court poems full of references to the myths.'],
    ['Runestones','Such as the Rök stone (c. 800) with its riddling lore.']]},
  steps:[
   {y:750,t:'Scandinavia in the Viking Age',a:[[13,60,560,1100]]},
   {y:865,t:'Norse settlers in England, Ireland and the Isles, soon Christian',a:[[-1.5,53.8,200,950],[-6.3,53.3,90,950]]},
   {y:870,t:'Iceland, until the Althing accepts Christianity',a:[[-19,65,200,1000]]},
   {y:985,t:'Greenland, settled under Erik the Red',a:[[-45.5,61.2,140,1000]]},
   {y:1100,t:'Sweden is the last to convert',a:[[16,60,350,1150]]},
   {y:1973,t:'Heathen revival, beginning with Iceland’s Ásatrú Fellowship',a:[[-21.9,64.1,70]]}]},
 {id:'sla',g:'ancient',name:'Slavic religion',color:'#7B6BA8',origin:[25,52],
  intro:'The religion of the Slavic peoples, with gods such as Perun and Veles.',
  rows:[{w:'First descriptions',d:'6th century CE',kind:'documented',t:'Procopius writes that the Slavs worship one god, maker of lightning. Most later accounts are by Christian writers.'},
   {w:'Oaths by Perun and Veles',d:'907–971 CE',kind:'documented',t:'The Rus treaties with Byzantium, copied into the Primary Chronicle (c. 1113), have the pagan Rus swear by Perun and by Volos, “god of cattle”.'},
   {w:'Vladimir’s pantheon',d:'980 CE',kind:'documented',t:'The Primary Chronicle says Vladimir raised idols on the hill at Kyiv: Perun of wood with a silver head and golden moustache, Khors, Dazhbog, Stribog, Simargl and Mokosh.'},
   {w:'The baptism of Rus',d:'988 CE',kind:'conventional',t:'Vladimir is baptised and has Perun’s idol dragged down and thrown into the Dnieper; the Chronicle gives 988, other sources 987–989.'},
   {w:'Arkona destroyed',d:'1168 CE',kind:'documented',t:'The Danes take Arkona on Rügen and burn the temple of Svantevit, the last great Slavic sanctuary; Saxo Grammaticus describes it.'},
   {w:'Reconstructions',d:'19th – 20th century',kind:'theoretical',t:'Scholars rebuilt a Slavic myth of the thunder god Perun fighting the serpent-like Veles from folklore and comparison (Ivanov and Toporov); it is a theory, not a recorded text.'}],
  steps:[
   {y:400,t:'Eastern and central Europe',a:[[25,51,600,1000]]},
   {y:700,t:'East into the lands of the Rus',a:[[33,55,600,988]]},
   {y:980,t:'Vladimir’s gods on the hill at Kyiv',a:[[30.52,50.45,60,988]]},
   {y:988,t:'Kievan Rus converts; the Baltic Slavs hold out until 1168',a:[[13,54,180,1168]]},
   {y:1120,t:'Pomerania baptised by Otto of Bamberg; Rügen holds out until 1168',a:[[13.43,54.68,50,1168]]}],
 thick:{beings:[['Perun','The thunder god, chief in Vladimir’s pantheon, sworn by in treaties; his name lives on in place names such as Peryn near Novgorod.'],['Veles (Volos)','“God of cattle” in the treaties; later Christian sources tie him to the herds and to wealth.'],['Mokosh','The only goddess in Vladimir’s pantheon; Russian church writings of the following centuries still warn against offerings to her, linked with spinning and women’s work.'],['Svarog and Dazhbog','A Rus gloss of 1114 on a Greek chronicle names Svarog as the smith god (Hephaestus) and Dazhbog, the Sun, as his son.'],['Svantevit','Four-headed god of Arkona on Rügen, with a white horse that gave oracles, as Saxo describes him.'],['Triglav','Three-headed god of Szczecin and Brandenburg, whose image Otto of Bamberg had broken in the 1120s.']],
 practice:[['Hill and grove sanctuaries','Idols stood on hills and in fenced groves; temples with priests are described only among the Baltic Slavs, at Arkona, Rethra and Szczecin.'],['Horse oracles','At Arkona and Rethra a sacred horse was led over spears laid on the ground: the foot it stepped with foretold war or peace.'],['Feasts of the year','Folk customs at midsummer (Kupala) and for the dead (dziady) are often traced to the old religion; how far back they go is debated.']],
 places:[['Kyiv, the pagan hill',30.52,50.45,'Where Vladimir set up his idols in 980 and threw them down in 988.'],['Peryn',31.27,58.47,'A hill by Lake Ilmen near Novgorod, excavated in 1951–52 as a sanctuary held to be Perun’s; the reading is debated.'],['Arkona',13.43,54.68,'The temple fortress of Svantevit on Rügen, taken by the Danes in 1168.'],['Szczecin',14.55,53.43,'Seat of the god Triglav, whose temples are described in the Lives of Otto of Bamberg.'],['The Zbruch idol',26.2,49.07,'A four-sided stone pillar with carved faces found in the Zbruch river in 1848, now in Kraków; its date (9th–10th century) and meaning are debated.']],
 texts:[['The Primary Chronicle','The Rus Tale of Bygone Years, c. 1113: the treaties, Vladimir’s pantheon and the baptism.'],['Thietmar of Merseburg','His Chronicle (c. 1015) describes the temple of Riedegost (Radegast) at Rethra among the Liutici.'],['Helmold, Chronicle of the Slavs','c. 1170: the grove of Prove at Oldenburg and the “black god”.'],['Saxo Grammaticus, Gesta Danorum','c. 1200: the fullest account of Arkona and Svantevit.']]}},
 {id:'bal',g:'ancient',name:'Baltic religion',color:'#6E7F2F',origin:[24,55.5],
  intro:'The religion of the Lithuanians, Latvians and Prussians, with the thunder god Perkūnas and sacred groves.',
  rows:[{w:'End of state worship',d:'1387 CE',kind:'documented',t:'Lithuania, the last pagan state in Europe, is baptised. Folk practice continued long after.'}],
  steps:[{y:-500,t:'The Baltic lands',a:[[23.5,55.5,350,1400]]}]},
 {id:'ara',g:'ancient',name:'Pre-Islamic Arabian religion',color:'#B98D5A',origin:[45,16],
  intro:'The worship of gods such as Almaqah in South Arabia, Dushara among the Nabataeans, and Hubal, al-Lat, al-Uzza and Manat in the Hijaz.',
  rows:[{w:'First inscriptions',d:'c. 800 BCE',kind:'documented',t:'South Arabian inscriptions name Almaqah, god of Saba.'}],
  steps:[
   {y:-1000,t:'South Arabia and the oasis towns',a:[[45.5,16,450,640],[39,25,450,640]]},
   {y:-300,t:'The Nabataeans of Petra',a:[[35.4,30.3,200,400]]}]},
 {id:'kus',g:'ancient',name:'Kushite religion',color:'#A86B2E',origin:[31.8,18.5],
  intro:'The religion of Kerma and Kush in Nubia, with Amun of Napata and the lion god Apedemak.',
  rows:[{w:'Kingdom of Kush',d:'c. 2500 BCE – 350 CE',kind:'conventional',t:'Dated by archaeology and by Egyptian and Kushite inscriptions.'}],
  steps:[{y:-2500,t:'Kerma, then Napata and Meroë',a:[[32,18.5,400,550]]}]},
 {id:'mso',g:'ancient',name:'Mesoamerican religion',color:'#C0392B',origin:[-94.5,18],
  intro:'The religions of the Olmec, Maya, Zapotec, Teotihuacan and Aztecs, with gods of rain, maize and the feathered serpent, and a sacred calendar.',
  rows:[
   {w:'Olmec ritual centres',d:'c. 1500 BCE',kind:'conventional',t:'San Lorenzo and La Venta are dated by archaeology.'},
   {w:'First readable texts',d:'c. 300 BCE onward',kind:'documented',t:'Maya inscriptions name gods and rituals. Most of what we know of Aztec religion was written down after the Spanish conquest of 1521.'}],
  steps:[
   {y:-1500,t:'The Olmec heartland on the Gulf coast',a:[[-94.5,18,300]]},
   {y:-500,t:'Oaxaca, home of the Zapotec; the Maya lowlands (see Maya religion)',a:[[-96.7,17,220,1550]]},
   {y:100,t:'Teotihuacan',a:[[-98.8,19.7,300,1550]]},
   {y:1325,t:'The Aztecs in the Valley of Mexico (see Aztec religion)',a:[]},
   {y:1550,t:'After the conquest, Maya and Nahua communities keep many rites',a:[]}]},
 {id:'may',g:'ancient',parent:'mso',name:'Maya religion',color:'#2A9D8F',origin:[-89.62,17.22],
  intro:'The religion of the Maya of southern Mexico and Central America. Classic Maya kings ruled as sacred lords who spoke with the gods and their ancestors, and carved the dates of their rites in stone. Time turned in great interlocking cycles. The Maya never vanished: highland daykeepers still count the sacred calendar today.',
  rows:[
   {w:'Earliest ceremonial centres',d:'c. 1000 BCE',kind:'conventional',t:'The ritual platform at Ceibal, Guatemala, is dated by radiocarbon.'},
   {w:'The maize god painted',d:'c. 100 BCE',kind:'conventional',t:'The murals of San Bartolo, Guatemala, show the maize god and the creation of the world, two centuries before the Classic kings.'},
   {w:'Writing deciphered',d:'1950s–1980s',kind:'documented',t:'Yuri Knorozov, Tatiana Proskouriakoff and others showed that the glyphs record language and real kings, so that Classic Maya rites can now be read in their own words.'}],
  thick:{
   beings:[
    ['The maize god','The young lord of maize, who dies and is reborn from the earth as the crops are; kings dressed as him.'],
    ['Chaak','God of rain and storms, who strikes the clouds with his axe of lightning.'],
    ['K’awiil','God of lightning and abundance with a serpent for a foot, whose image kings held as a sceptre of power.'],
    ['Itzamnaaj','The aged creator and first priest, inventor of writing, often shown as a celestial bird.'],
    ['K’inich Ajaw','The sun god, the “sun-faced lord”, whose title kings took as their own.'],
    ['The Hero Twins','Hunahpu and Xbalanque of the Popol Vuh, who defeat the lords of the underworld at the ballgame and rise as sun and moon.']],
   practice:[
    ['The calendars','The 260-day sacred count (tzolk’in) and the 365-day year, with the Long Count of days from a creation date in 3114 BCE.'],
    ['Period endings','Kings set up stones and made offerings at the end of each k’atun (about 20 years); the 13th bak’tun ended in 2012.'],
    ['Bloodletting and visions','Rulers and their wives drew their own blood as an offering, and in the smoke a vision serpent brought ancestors to speak.'],
    ['The ballgame','A ritual game on stone courts that re-enacts the Hero Twins’ contest with the underworld.'],
    ['Daykeepers','Today K’iche’ and other highland Maya daykeepers (ajq’ij) keep the 260-day count and pray at mountain shrines.']],
   places:[
    ['Tikal',-89.6237,17.2221,'Great city of the Petén forest, with temple-pyramids built over royal tombs.'],
    ['Palenque',-92.046,17.4838,'Where K’inich Janaab Pakal’s tomb was found in the Temple of the Inscriptions in 1952.'],
    ['Copán',-89.1411,14.8401,'City of sixteen kings in Honduras, whose stairway of glyphs tells their history.'],
    ['Yaxchilan',-90.9658,16.8995,'On the Usumacinta river; its carved lintels show royal bloodletting.'],
    ['Chichén Itzá',-88.5686,20.6843,'Northern city of Kukulkan, the feathered serpent, with the Sacred Cenote where offerings were thrown.'],
    ['Momostenango',-91.408,15.044,'Highland town where daykeepers still celebrate the day 8 Batz’ of the sacred calendar.']],
   texts:[
    ['Inscriptions','Thousands of carved and painted texts naming kings, gods, rites and dates.'],
    ['The codices','Four painted books survive, among them the Dresden Codex, with tables of Venus and eclipses.'],
    ['Popol Vuh','The K’iche’ book of creation and the Hero Twins, written in the Latin alphabet about 1550 and copied by a friar about 1701.'],
    ['Books of Chilam Balam','Yucatec Maya books of prophecy, history and ritual from colonial times.']]},
  steps:[
   {y:-1000,t:'The first ceremonial centres, such as Ceibal',a:[[-90.1,16.5,150,950]]},
   {y:-300,t:'Great Preclassic cities such as El Mirador',a:[[-89.9,17.7,220,950]]},
   {y:250,t:'The Classic kingdoms of the lowlands',a:[[-89.6,16.8,430,950]]},
   {y:900,t:'The southern cities are abandoned; Chichén Itzá rises in the north',a:[[-88.8,20.4,230]]},
   {y:1550,t:'Under Spanish rule, highland and Yucatec Maya keep the sacred calendar',a:[[-91.3,15.1,170]]}]},
 {id:'azt',g:'ancient',parent:'mso',name:'Aztec (Mexica) religion',color:'#7D3C98',origin:[-99.13,19.43],
  intro:'The religion of the Mexica of Tenochtitlan and the other Nahua peoples of central Mexico. The gods held the world in a balance that people kept with offerings, including their own blood and, at the great festivals, human lives. Time ran in sacred cycles, and the present world was the Fifth Sun.',
  rows:[
   {w:'Tenochtitlan founded',d:'1325 (traditional)',kind:'conventional',t:'Mexica tradition dates the founding to when the wanderers saw an eagle on a cactus on an island in Lake Texcoco; archaeology fits the early 14th century.'},
   {w:'Spanish conquest',d:'1521',kind:'documented',t:'Tenochtitlan fell to Cortés and his Indigenous allies; the temples were destroyed and public worship banned.'},
   {w:'The Templo Mayor rediscovered',d:'1978',kind:'documented',t:'Electricity workers found the great Coyolxauhqui stone in Mexico City, and the temple’s foundations were excavated.'}],
  thick:{
   beings:[
    ['Huitzilopochtli','The Mexica’s own god of the sun and war, who led them to their island; born armed from Coatlicue to defeat his sister Coyolxauhqui.'],
    ['Tlaloc','God of rain and of the mountains’ waters, whose shrine shared the summit of the Templo Mayor.'],
    ['Quetzalcoatl','The feathered serpent, god of wind, learning and the priesthood, who in myth brought maize and remade humankind.'],
    ['Tezcatlipoca','“Smoking mirror”, the powerful, unseen lord of night and fate, rival of Quetzalcoatl.'],
    ['Coatlicue','“Serpent skirt”, the earth mother, whose great statue was dug up in Mexico City in 1790.'],
    ['Xipe Totec','“Our lord the flayed one”, god of spring renewal and of goldsmiths.']],
   practice:[
    ['The calendars','A 260-day sacred count (tōnalpōhualli) and a 365-day year meshed into a 52-year cycle.'],
    ['The New Fire','At the end of each 52-year cycle all fires were put out until priests kindled a new one on the Hill of the Star; the last was in 1507.'],
    ['Offerings and sacrifice','Incense, flowers, food and the offerer’s own blood; at major festivals, war captives were sacrificed, as Spanish accounts and excavations both show.'],
    ['The eighteen feasts','Each 20-day month of the year had its festival for particular gods.']],
   places:[
    ['Templo Mayor',-99.1318,19.4352,'The twin-temple pyramid of Huitzilopochtli and Tlaloc at the heart of Tenochtitlan.'],
    ['Teotihuacan',-98.8435,19.6925,'Already a ruin, revered as the place where the gods made the Fifth Sun.'],
    ['Cholula',-98.3019,19.0576,'The great pyramid and pilgrimage city of Quetzalcoatl.'],
    ['Mount Tlaloc',-98.716,19.411,'Summit shrine where rulers came each year to pray for rain.'],
    ['Malinalco',-99.494,18.952,'Temple carved into the living rock, for the eagle and jaguar warriors.']],
   texts:[
    ['Painted books','Screenfold books of the calendar and the gods; most were burned, and a few from central Mexico survive.'],
    ['The Florentine Codex','Nahua scholars’ account of their own culture, in Nahuatl and Spanish, compiled with Bernardino de Sahagún and finished about 1577.'],
    ['Legend of the Suns','A Nahuatl text of 1558 telling of the four worlds before this one.']]},
  steps:[
   {y:1325,t:'Tenochtitlan on its island in Lake Texcoco',a:[[-99.13,19.43,60,1550]]},
   {y:1428,t:'The Triple Alliance of Tenochtitlan, Texcoco and Tlacopan',a:[[-99,19.5,180,1550]]},
   {y:1500,t:'An empire from coast to coast, paying tribute to the gods of Tenochtitlan',a:[[-97.8,18.8,420,1550]]},
   {y:1550,t:'Temples destroyed; Nahua communities keep many rites under Catholic forms',a:[]}]},
 {id:'and',g:'ancient',name:'Andean religion',color:'#B5651D',origin:[-77.5,-10.9],
  intro:'The religions of the Andes, from Caral and Chavín to the Inca, with sacred places called huacas, the sun god Inti and Pachamama, the earth.',
  rows:[
   {w:'Caral, first ritual centre',d:'c. 2600 BCE',kind:'conventional',t:'Platform mounds dated by archaeology.'},
   {w:'First written accounts',d:'16th–17th century',kind:'documented',t:'Spanish chroniclers and the Quechua Huarochirí Manuscript (c. 1600) record Andean gods and rites.'}],
  steps:[
   {y:-2600,t:'Caral on the coast of Peru',a:[[-77.5,-10.5,300]]},
   {y:-900,t:'Chavín de Huántar',a:[[-77,-9.5,400]]},
   {y:500,t:'Tiwanaku by Lake Titicaca',a:[[-69,-16.5,400]]},
   {y:1572,t:'Andean practice, offerings to Pachamama and the huacas, lives on in villages alongside Catholicism',a:[[-71.5,-15,800]]}]},
 {id:'inc',g:'ancient',parent:'and',name:'Inca state religion',color:'#9E3B2E',origin:[-71.98,-13.52],
  intro:'The religion of Tawantinsuyu, the Inca empire, centred on Cusco. The Sapa Inca was the son of Inti, the Sun; Viracocha was honoured as creator; Pachamama, the earth, and the mountain spirits (apus) received offerings everywhere. Conquered peoples kept their own huacas, sacred places and beings, which were brought into the empire’s web of worship.',
  rows:[
   {w:'The Coricancha rebuilt',d:'mid-15th century',kind:'conventional',t:'Chroniclers credit Pachacuti with rebuilding the sun temple in Cusco; its fitted stone walls stand under the convent of Santo Domingo.'},
   {w:'Capacocha offerings',d:'c. 1500',kind:'conventional',t:'Children were offered on high peaks in the empire’s greatest rite. The frozen remains found on Llullaillaco in 1999 date to about this time.'},
   {w:'Pizarro’s men at Pachacamac',d:'1533',kind:'documented',t:'Hernando Pizarro entered the great coastal oracle shrine, which had been active for centuries before the Inca took it into their worship.'},
   {w:'Taki Onqoy',d:'1560s',kind:'documented',t:'A movement in Huamanga taught that the huacas would rise and drive out the Spanish and their God; church inquiries put it down around 1570.'},
   {w:'The ceque list',d:'recorded 1653',kind:'documented',t:'Bernabé Cobo’s list of some 328 huacas on 41 lines (ceques) radiating from the Coricancha, copied from an earlier survey.'}],
  thick:{
   beings:[
    ['Inti','The Sun, divine ancestor of the Inca rulers, honoured with gold.'],
    ['Viracocha','The creator, who rose from Lake Titicaca and made the sun, moon and people.'],
    ['Pachamama','The earth mother, still given offerings across the Andes.'],
    ['Mama Killa','The Moon, wife of Inti, honoured with silver.'],
    ['Illapa','The thunder and weather god.'],
    ['Huacas and apus','Sacred places, stones, springs, mummified ancestors and mountain lords.']],
   practice:[
    ['Inti Raymi','The festival of the Sun at the June solstice, revived at Cusco since 1944.'],
    ['Capacocha','Offerings of children, textiles and gold on mountain summits, at great moments of state.'],
    ['Royal mummies','Dead rulers were kept, fed and consulted as living presences.'],
    ['Divination','Priests read the lungs of llamas and the fall of coca leaves.']],
   places:[
    ['Coricancha',-71.975,-13.52,'The temple of the Sun in Cusco, centre of the ceque system.'],
    ['Pachacamac',-76.9,-12.26,'Oracle temple on the coast, south of Lima.'],
    ['Island of the Sun',-69.17,-16.02,'On Lake Titicaca, where the sun was born in Inca tradition.'],
    ['Llullaillaco',-68.54,-24.72,'Volcano on the Chile–Argentina border with a capacocha shrine at 6,700 m.']],
   texts:[
    ['Khipu','Knotted cords that kept records; whether they also held narrative is unknown.'],
    ['Huarochirí Manuscript','A Quechua account of the gods and huacas of one province, c. 1600.']]},
  steps:[
   {y:1438,t:'Cusco and the Inca heartland',a:[[-72,-13.6,300]]},
   {y:1471,t:'The empire across the Andes, from Ecuador to Chile',a:[[-72,-14,1300,1572]]}]},

/* ============ indigenous and ancestral traditions ============ */
 {id:'naa',g:'indigenous',name:'Native North American traditions',color:'#8C5A3C',origin:[-100,40],
  intro:'The many traditions of the peoples of North America: ceremonies of the land and seasons, vision and medicine traditions, and the Sun Dance, the potlatch and the kachina dances, among others.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Practised since long before any written record. Mounds and rock art are dated by archaeology; most written accounts start with European contact.'}],
  steps:[
   {y:-3500,t:'Across the continent',a:[[-100,42,1500],[-120,45,800],[-80,37,800],[-110,57,1300]]},
   {y:1050,t:'Cahokia, the Mississippian ceremonial city',a:[[-90,38.6,250,1400]]},
   {y:1600,t:'Missions and colonisation; later laws banning ceremonies. Many traditions continue today',a:[]}]},
 {id:'din',g:'indigenous',parent:'naa',name:'Diné (Navajo) religion',color:'#A86B3C',origin:[-109.5,36.2],
  intro:'The religion of the Diné, the Navajo people, between their four sacred mountains. The Holy People (Diyin Dineʼé) shaped this world after the people emerged from the worlds below, and taught the ceremonies that restore hózhó: beauty, harmony and balance in all things. Much ceremonial knowledge is held by singers (hataałii) and is not for public display.',
  rows:[
   {w:'Arrival in the Southwest',d:'c. 1400–1500',kind:'theoretical',t:'Language ties the Diné to Athabaskan peoples of the north; archaeology and dating of their arrival are debated. In Diné teaching, the people emerged in this land.'},
   {w:'The Long Walk',d:'1864–1868',kind:'documented',t:'The US Army forced some 9,000 Diné to Bosque Redondo in New Mexico; the Treaty of 1868 let them return home, an event remembered with ceremony.'},
   {w:'First full record of the chants',d:'1887–1902',kind:'documented',t:'Washington Matthews published the Mountain Chant and Night Chant with Diné singers’ help.'}],
  thick:{
   beings:[
    ['The Holy People (Diyin Dineʼé)','Powerful beings who made the world in its present form and gave the ceremonies.'],
    ['Changing Woman (Asdzą́ą́ Nádleehé)','The most beloved of the Holy People, who grows old and young again with the seasons; she made the first Diné clans.'],
    ['Monster Slayer and Born-for-Water','Changing Woman’s twin sons, who rid the world of monsters.'],
    ['First Man and First Woman','Who came up from the lower worlds and set the world in order.']],
   practice:[
    ['Chantways','Ceremonies of several nights sung by a hataałii to heal and restore balance, such as the Blessingway and the Nightway.'],
    ['Sandpaintings','Images of the Holy People made in coloured sand for a healing and erased when it ends.'],
    ['Kinaaldá','A girl’s coming-of-age ceremony, which follows Changing Woman’s own.'],
    ['The hogan','The traditional home, blessed as a sacred place, with its door facing east.']],
   places:[
    ['Sisnaajiní (Blanca Peak)',-105.49,37.58,'Sacred mountain of the east.'],
    ['Tsoodził (Mount Taylor)',-107.61,35.24,'Sacred mountain of the south.'],
    ['Dookʼoʼoosłííd (San Francisco Peaks)',-111.68,35.35,'Sacred mountain of the west.'],
    ['Dibé Ntsaa (Hesperus Mountain)',-108.09,37.44,'Sacred mountain of the north.'],
    ['Canyon de Chelly (Tséyiʼ)',-109.46,36.13,'Heart of Diné country, home of Holy People in tradition.']],
   texts:[
    ['Oral tradition','The emergence story and the chants, learned by singers over many years.']]},
  steps:[
   {y:1450,t:'Dinétah and the country between the four mountains',a:[[-108.4,36.3,260]]},
   {y:1700,t:'Across the Colorado Plateau',a:[[-109.6,36.1,280]]},
   {y:1864,t:'The Long Walk to Bosque Redondo',a:[[-104.4,34.4,60,1868]]}]},
 {id:'hop',g:'indigenous',parent:'naa',name:'Hopi religion',color:'#B8A04A',origin:[-110.4,35.85],
  intro:'The religion of the Hopi of northern Arizona, whose villages stand on three mesas. The year turns through ceremonies held in underground kivas and in the village plazas, where the katsinam, spirit beings of rain and life, come to dance between the winter solstice and midsummer. The Hopi ask that their ceremonies not be photographed; only public knowledge is shown here.',
  rows:[
   {w:'Oraibi founded',d:'c. 1100',kind:'conventional',t:'Dated by tree rings; among the oldest continuously lived-in towns in the United States.'},
   {w:'The Pueblo Revolt',d:'1680',kind:'documented',t:'Hopi and other Pueblo peoples drove out the Spanish and their missionaries; the Hopi never again accepted a mission.'},
   {w:'Oraibi divided',d:'1906',kind:'documented',t:'A split over accepting US schools and ways ended in a pushing contest; the losers left to found Hotevilla.'}],
  thick:{
   beings:[
    ['The katsinam','Spirit beings of the clouds and the dead, who dwell in the San Francisco Peaks and come to the villages to bring rain.'],
    ['Màasaw','Guardian of the earth and of death, who gave the Hopi this land to care for.'],
    ['Spider Grandmother','Who helped the people emerge into this world and taught them how to live.'],
    ['Taawa','The Sun.']],
   practice:[
    ['The ceremonial year','From Soyal at the winter solstice and Powamu (the Bean Dance) to Niman, when the katsinam return home in July.'],
    ['Kivas','Underground chambers entered through the roof, where societies prepare and pray.'],
    ['Katsina dolls (tihu)','Carved figures given to girls to teach them the katsinam.'],
    ['The Snake Dance','Late-summer prayer for rain in which dancers carry snakes as messengers; it is now closed to outsiders.']],
   places:[
    ['Oraibi',-110.64,35.87,'Old Oraibi on Third Mesa.'],
    ['Walpi',-110.39,35.83,'Village on the tip of First Mesa.'],
    ['Sipapuni',-111.69,36.2,'In the Grand Canyon, the place where the people emerged into this world.'],
    ['Nuvatukyaʼovi (San Francisco Peaks)',-111.68,35.35,'Home of the katsinam.']],
   texts:[
    ['Oral tradition','Clan migration stories and the teachings of the ceremonial societies.']]},
  steps:[
   {y:1100,t:'The Hopi mesas',a:[[-110.4,35.85,90]]}]},
 {id:'hau',g:'indigenous',parent:'naa',name:'Haudenosaunee religion',color:'#7D6B3D',origin:[-76.15,42.95],
  intro:'The religion of the Haudenosaunee, “People of the Longhouse” (the Iroquois Confederacy): Mohawk, Oneida, Onondaga, Cayuga, Seneca and, since 1722, Tuscarora. The world began when Sky Woman fell from the Sky World onto the back of a great turtle; her grandsons, the Creator and his brother Flint, shaped it. Gatherings open with the Thanksgiving Address, greeting all of creation in turn, and the year follows ceremonies of planting, harvest and Midwinter. The Great Law of Peace binds the nations together.',
  rows:[
   {w:'The Great Law and the Confederacy',d:'c. 1142, c. 1450 or later',kind:'theoretical',t:'Oral tradition tells of the Peacemaker uniting five warring nations. Dates proposed by scholars range from the 12th century, tied to a solar eclipse, to the 15th or early 16th century.'},
   {w:'The Code of Handsome Lake',d:'from 1799',kind:'documented',t:'The Seneca prophet’s visions gave rise to the Longhouse religion (Gaiwiio), recorded by Quaker observers at the time.'},
   {w:'Sacred masks',d:'1995',kind:'documented',t:'The Grand Council asked that medicine-society masks not be shown or sold, because they are living beings. None are shown here.'}],
  thick:{
   beings:[
    ['The Creator (Sapling, the Good Mind)','Grandson of Sky Woman, who made the good things of the earth.'],
    ['Flint','His twin, who made the hard and difficult things.'],
    ['Sky Woman','Who fell from the Sky World and from whom the people descend.'],
    ['The Three Sisters','Corn, beans and squash, the sustainers of life.'],
    ['The Thunderers (Hinon)','Grandfathers who bring rain.']],
   practice:[
    ['The Thanksgiving Address','Words that come before all else, thanking the people, the earth, waters, plants, animals, winds, sun, moon and Creator.'],
    ['Midwinter ceremony','The great ceremony of the new year, held in the longhouse in January or February.'],
    ['Seasonal ceremonies','Maple, planting, Strawberry, Green Corn and Harvest.'],
    ['Wampum','Belts of shell beads that hold the Great Law and treaties, read aloud by their keepers.']],
   places:[
    ['Onondaga',-76.15,42.95,'Where the central council fire of the Confederacy burns.'],
    ['Cold Spring Longhouse, Allegany',-78.89,42.06,'Where Handsome Lake had his first vision in 1799.'],
    ['Six Nations of the Grand River',-80.1,43.07,'Largest Haudenosaunee community, settled in 1784.']],
   texts:[
    ['The Great Law (Gayanashagowa)','Recited over several days by speakers from the wampum.'],
    ['The Code of Handsome Lake','Recited at the longhouse in the autumn.']]},
  steps:[
   {y:1150,t:'The Five Nations south of Lake Ontario (date of the founding debated)',a:[[-76,42.9,280]]},
   {y:1784,t:'Six Nations of the Grand River in Canada',a:[[-80.1,43.07,60]]}]},
 {id:'lak',g:'indigenous',parent:'naa',name:'Lakota religion',color:'#4F7F5A',origin:[-103.5,44],
  intro:'The religion of the Lakota, the western people of the Očhéthi Šakówiŋ (Seven Council Fires, often called the Sioux). All that is holy and mysterious is wakȟáŋ, and the whole of it is Wakȟáŋ Tȟáŋka, the Great Mystery. Prayer is made with the sacred pipe, which White Buffalo Calf Woman brought to the people, and through the seven sacred rites. The prayer “Mitákuye Oyás’iŋ”, “all my relatives”, names the kinship of all beings.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'The Lakota trace their origins to the Black Hills, where in tradition the people emerged from Wind Cave. French records of the 1600s place the Sioux peoples around the upper Mississippi; Lakota winter counts record their arrival in the Black Hills in the later 1700s.'},
   {w:'Ceremonies banned',d:'1883–1934',kind:'documented',t:'The US Code of Indian Offenses outlawed the Sun Dance and other rites; they were kept in secret until the ban eased in the 1930s. The American Indian Religious Freedom Act followed in 1978.'}],
  thick:{
   beings:[
    ['Wakȟáŋ Tȟáŋka','The Great Mystery: all that is sacred, in one and in many, and not to be fully known.'],
    ['Tȟuŋkášila','“Grandfather”, the name used in prayer for the sacred powers, and for the stone (Íŋyaŋ), the eldest of beings.'],
    ['Ptesáŋwiŋ (White Buffalo Calf Woman)','The holy woman who brought the sacred pipe and taught the people how to pray with it.'],
    ['Wakíŋyaŋ','The Thunder Beings of the west, who bring the storms and whose visions make a man a heyókȟa, a sacred clown.'],
    ['Wí and Makȟá','The Sun, honoured in the Sun Dance, and the Earth, the grandmother of all.'],
    ['Iktómi','The spider trickster, whose stories teach by his mistakes.']],
   practice:[
    ['The sacred pipe (čhaŋnúŋpa)','Smoked in prayer to the four directions, the sky and the earth; the original pipe bundle is kept on the Cheyenne River reservation.'],
    ['Inípi','The purification rite in the sweat lodge, with heated stones as the grandfathers.'],
    ['Haŋbléčheyapi','“Crying for a vision”: alone on a hill, fasting, to seek a vision.'],
    ['Wiwáŋyaŋg Wačhípi (Sun Dance)','The summer gathering where dancers gaze at the sun and give their flesh in sacrifice for the people.'],
    ['The other rites','Keeping of the soul, making of relatives (Huŋkápi), a girl’s coming of age, and the throwing of the ball: seven rites in all, as Black Elk taught them.']],
   places:[
    ['Ȟe Sápa (Black Hills)',-103.6,44.0,'The heart of everything that is. Guaranteed to the Lakota by the 1868 treaty, taken in 1877; the Supreme Court ruled in 1980 that they were taken illegally, and the Lakota have refused payment.'],
    ['Matȟó Pahá (Bear Butte)',-103.43,44.48,'Mountain of prayer and vision quests for the Lakota, Cheyenne and other nations.'],
    ['Wašú Niyá (Wind Cave)',-103.48,43.56,'In Lakota tradition, the place where the people came up from beneath the earth.'],
    ['Matȟó Thípila (Bear Lodge)',-104.71,44.59,'The rock tower called Devils Tower, sacred to many Plains nations.'],
    ['Wounded Knee',-102.36,43.14,'Where the US Army killed some 250–300 Lakota, many of them Ghost Dancers, on 29 December 1890.']],
   texts:[
    ['Oral tradition','Sacred stories and songs passed down by holy people and elders.'],
    ['Winter counts (waníyetu wówapi)','Painted calendars on hide or cloth, one picture for each year’s main event.'],
    ['Black Elk Speaks (1932) and The Sacred Pipe (1953)','Black Elk’s vision and teachings as recorded by John Neihardt and Joseph Epes Brown; how much the recorders shaped them is discussed.'],
    ['James R. Walker’s records','Teachings of Oglala holy men recorded at Pine Ridge in 1896–1914.']]},
  steps:[
   {y:1650,t:'The Sioux peoples around the upper Mississippi, in French records',a:[[-94,46,300,1760]]},
   {y:1760,t:'The Lakota move onto the Plains, reaching the Black Hills',a:[[-102,44.5,420]]},
   {y:1880,t:'Confined to reservations; ceremonies outlawed',a:[[-101.5,43.8,250],[-101,45.8,120]]},
   {y:1890,t:'The Ghost Dance and Wounded Knee',a:[[-102.4,43.1,60,1891]]},
   {y:1970,t:'The Sun Dance and other rites practised openly again',a:[]}]},
 {id:'arc',g:'indigenous',name:'Arctic and Siberian traditions',color:'#6A8CA0',origin:[100,63],
  intro:'The traditions of the Arctic and Siberian peoples, the Sámi, the Ainu and the Inuit, in which shamans travel between worlds. The word “shaman” itself comes from the Evenki language of Siberia.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'Practised since before records. Most written accounts come from Russian and European travellers from the 17th century on.'}],
  steps:[
   {y:-3500,t:'Siberia, the Sámi lands and the Ainu north',a:[[100,63,1700],[145,64,1000],[22,68,350,1000],[143,44,280,1200]]},
   {y:-3500,t:'The North American Arctic and Greenland',a:[[-100,67,1500],[-45,70,500]]}]},
 {id:'inu',g:'indigenous',parent:'arc',name:'Inuit religion',color:'#4F8FB8',origin:[-81.8,69.4],
  intro:'The religion of the Inuit across the Arctic from Alaska to Greenland. Life depends on the animals, who give themselves to hunters who respect them; every creature has a soul, and many rules (tirigusuusiit) keep the balance. Nuliajuk, the sea woman, keeps the sea animals in her home under the sea and holds them back when rules are broken; the angakkuq, the shaman, travels to her to comb her hair and win them back. Most Inuit became Christian in the 19th and early 20th centuries; the old knowledge is now taught again as Inuit Qaujimajatuqangit.',
  rows:[
   {w:'The Thule migration',d:'c. 1200–1300',kind:'conventional',t:'Ancestors of today’s Inuit spread from Alaska across Arctic Canada to Greenland, dated by archaeology.'},
   {w:'Missions',d:'1721–1920s',kind:'documented',t:'From Hans Egede in Greenland (1721) and the Moravians in Labrador (1771) to Anglican and Catholic missions in the central Arctic in the early 20th century.'},
   {w:'Recorded from Inuit',d:'1883–1924',kind:'documented',t:'Franz Boas on Baffin Island (1883–84) and Knud Rasmussen’s Fifth Thule Expedition (1921–24) wrote down what angakkuit and elders told them.'}],
  thick:{
   beings:[
    ['Nuliajuk (Sedna, Taleelayo)','The sea woman, mother of the sea animals, who lives at the bottom of the sea.'],
    ['Sila','The air, weather and the world’s awareness; also a person’s mind.'],
    ['Taqqiq','The Moon man, who watches over the keeping of rules and over fertility.'],
    ['Tuurngait','Helping spirits of the angakkuq.'],
    ['Souls of animals','Which return in new bodies if they are treated with respect.']],
   practice:[
    ['The angakkuq','Shaman who heals, finds game and journeys to Nuliajuk or the Moon in trance.'],
    ['Rules of respect','Giving a seal fresh water to drink, keeping land and sea animals apart, sharing the catch.'],
    ['Naming','A child given the name of a dead relative carries that person’s soul-name.'],
    ['Tupilaq','In Greenland, a creature made in secret from bone and skin to harm an enemy; today carved figures in its likeness are an art form.']],
   places:[
    ['Igloolik',-81.8,69.4,'Where Rasmussen met the angakkuq Aua in 1922.'],
    ['Baffin Island',-70,68,'Where Boas recorded the Sedna story.'],
    ['Kalaallit Nunaat (Greenland)',-45,66,'Home of the tupilaq tradition.'],
    ['Utqiaġvik (Barrow)',-156.8,71.3,'Iñupiat whaling town of northern Alaska.']],
   texts:[
    ['Oral tradition','Stories, songs and the rules passed down by elders.'],
    ['Reports of the Fifth Thule Expedition','Rasmussen’s records of Iglulik, Netsilik and Caribou Inuit thought.']]},
  steps:[
   {y:1250,t:'The Thule people spread from Alaska across the Arctic to Greenland',a:[[-156,70,350],[-95,67,1100],[-48,68,600]]}]},
 {id:'ain',g:'indigenous',parent:'arc',name:'Ainu religion',color:'#7E5A9B',origin:[142.5,43.2],
  intro:'The religion of the Ainu of Hokkaido, Sakhalin and the Kuril islands. All things that act upon people are kamuy: the fire, the bear, the owl, the orca, the wind, even tools. Kamuy visit the human world in the guise of animals and are sent home with gifts and prayer, so that they will return. The hearth fire, Kamuy Fuchi, carries the people’s words to the other kamuy.',
  rows:[
   {w:'Ainu culture takes shape',d:'c. 13th century',kind:'conventional',t:'Archaeologists date the start of recognisable Ainu culture to after the Satsumon period.'},
   {w:'Iyomante banned and restored',d:'1955; 2007',kind:'documented',t:'The Hokkaido government discouraged the bear-sending ceremony as cruel in 1955 and withdrew that notice in 2007.'},
   {w:'Recognised as Indigenous',d:'2008; 2019',kind:'documented',t:'Japan’s Diet recognised the Ainu as an Indigenous people in 2008; a law of 2019 followed, and the Upopoy national museum opened in 2020.'}],
  thick:{
   beings:[
    ['Kamuy Fuchi (Ape Huchi)','Grandmother Fire, goddess of the hearth and the first to be prayed to.'],
    ['Kim-un Kamuy','The god of the mountains, who comes as a bear.'],
    ['Kotan Kor Kamuy','The guardian of the village, the Blakiston’s fish owl.'],
    ['Repun Kamuy','The god of the sea, the orca, who drives whales ashore.'],
    ['Aynurakkur','The culture hero, half kamuy, half human, who taught the Ainu how to live.']],
   practice:[
    ['Inau','Willow sticks whittled into curled shavings, offered to the kamuy and carrying prayers.'],
    ['Iyomante','The sending-back of a bear raised in the village, with feasting and prayer, so its spirit returns home with gifts.'],
    ['Kamuynomi','Prayer at the hearth and the nusa altar outside the house, with sake offered from a prayer stick.'],
    ['Yukar','Epic songs of heroes and kamuy yukar, songs in which the gods speak.']],
   places:[
    ['Nibutani',142.13,42.63,'Ainu village in the Saru river valley, a centre of revival.'],
    ['Upopoy, Shiraoi',141.35,42.55,'National Ainu Museum and Park, opened in 2020.'],
    ['Sakhalin',142.7,50,'Home of the Sakhalin Ainu until most were moved to Hokkaido after 1945.']],
   texts:[
    ['Oral tradition','Yukar, prayers and stories, in the Ainu language.'],
    ['Ainu Shin’yōshū (1923)','Chiri Yukie’s collection of kamuy yukar, the first book by an Ainu author.']]},
  steps:[
   {y:1200,t:'Hokkaido, Sakhalin and the Kuril islands',a:[[142.5,43.6,300],[142.7,49,250]]},
   {y:1900,t:'Hokkaido, under Japanese assimilation policy',a:[[142.5,43.4,280]]}]},
 {id:'smi',g:'indigenous',parent:'arc',name:'Sámi religion',color:'#5C7FA8',origin:[22,68.5],
  intro:'The religion of the Sámi of Sápmi, across the north of Norway, Sweden, Finland and the Kola peninsula. Every place and creature had its spirit; offerings were made at sieidi, sacred stones and rock formations; and the noaidi, with the help of the drum, travelled to other worlds to heal, find game and bring back souls. Christian missions in the 17th and 18th centuries took the drums and punished the noaidi; much of what we know was written down by the missionaries.',
  rows:[
   {w:'Lapponia',d:'1673',kind:'documented',t:'Johannes Schefferus’s book, from priests’ reports, gives the first full account of Sámi religion and drums for Europe.'},
   {w:'Drums seized and noaidi tried',d:'late 17th – 18th century',kind:'documented',t:'Swedish and Danish-Norwegian missions confiscated drums and burned many; about seventy survive, mostly in museums. In Sweden the noaidi Lars Nilsson was put to death in 1693.'},
   {w:'The Laestadian revival',d:'from 1844',kind:'documented',t:'A Lutheran revival among the Sámi, which is still strong in the north.'}],
  thick:{
   beings:[
    ['Beaivi','The Sun, mother of the Sámi in some tellings, honoured at midsummer.'],
    ['Horagalles','The thunder god, with a hammer; his name is often linked to Thor.'],
    ['Máttaráhkká and her daughters','The ancestral mother and Sáráhkká, Juksáhkká and Uksáhkká, who watch over birth and the home.'],
    ['Leaibeolmmái','The alder man, lord of the hunt and wild animals.'],
    ['Biegkegaellies','The wind man.']],
   practice:[
    ['The noaidi','A shaman who falls into trance to journey to the spirits and the dead.'],
    ['The drum','A painted frame or bowl drum, its skin a map of the worlds, used with a pointer for divination.'],
    ['Sieidi','Sacred stones and rocks where reindeer antlers, fish and other gifts were left.'],
    ['Joik','Song that calls a person, animal or place into presence.'],
    ['Bear ceremony','Rites around the killing of a bear, ending in the burial of its bones.']],
   places:[
    ['Sápmi',22,68.5,'The Sámi homeland across four countries.'],
    ['Áhkká',17.7,67.6,'Mountain massif in Swedish Lapland, named for the old woman, a mother goddess.'],
    ['Karesuando',22.48,68.44,'Where Laestadius preached from 1826 and the revival began.']],
   texts:[
    ['Oral tradition and joik','The living tradition.'],
    ['Missionary accounts','17th- and 18th-century reports by priests and missionaries, written against the religion they describe.']]},
  steps:[
   {y:1000,t:'Sápmi, from the Norwegian coast to the Kola peninsula',a:[[22,68.5,450]]},
   {y:1750,t:'After the missions, the old religion goes on in secret and in joik and custom',a:[[22,68.5,320]]}]},
 {id:'ste',g:'indigenous',name:'Steppe religion and Tengri',color:'#6B8E9E',origin:[90,47],
  intro:'The religion of the steppe peoples, Scythians, Xiongnu, Turks and Mongols, centred on Tengri, the Eternal Blue Sky, and the earth goddess Umay.',
  rows:[
   {w:'First written mention of Tengri',d:'2nd century BCE',kind:'documented',t:'Chinese histories record the Xiongnu title for their ruler, “son of Heaven” (chengli).'},
   {w:'Turkic inscriptions',d:'8th century CE',kind:'documented',t:'The Orkhon inscriptions in Mongolia invoke Tengri.'}],
  steps:[
   {y:-3500,t:'Herders of the Eurasian steppe',a:[[62,48,1100,1000],[95,47,900]]},
   {y:1000,t:'Western Turks turn to Islam; Mongols keep Tengri beside Buddhism',a:[]}]},
 {id:'mon',g:'indigenous',parent:'ste',name:'Mongolian Tengrism and shamanism',color:'#4E7A96',origin:[106.9,47.9],
  intro:'The religion of the Mongols: Möngke Tengri, the Eternal Blue Sky, above; Etügen, the earth mother, below; and between them the spirits of mountains, rivers and ancestors. Shamans (böö, and udgan for women) travel to the spirits for healing and guidance, and travellers circle the stone ovoo cairns on passes and summits. Since the 16th century it has lived beside Tibetan Buddhism.',
  rows:[
   {w:'The Secret History of the Mongols',d:'13th century',kind:'documented',t:'The oldest Mongolian narrative, telling of Chinggis Khan’s prayers on Burkhan Khaldun and of the shaman Kököchü. Its date of writing (1228, 1240 or 1252) is debated.'},
   {w:'“By the power of Eternal Heaven”',d:'1246',kind:'documented',t:'Güyük Khan’s letter to Pope Innocent IV, still in the Vatican archives, opens in the name of Eternal Heaven.'},
   {w:'Altan Khan meets Sonam Gyatso',d:'1578',kind:'documented',t:'The Mongol ruler gives the Tibetan lama the title Dalai Lama, and Buddhism spreads among the Mongols; shamans are suppressed in the following century.'},
   {w:'Purges and revival',d:'1930s; since 1990',kind:'documented',t:'Under communism both lamas and shamans were persecuted; after 1990 shamanism and the worship of Tengri returned in public.'}],
  thick:{
   beings:[
    ['Möngke Tengri','The Eternal Blue Sky, the highest power, who grants fortune and rule.'],
    ['Etügen (Eje)','The earth mother, who gives fertility and receives offerings.'],
    ['The 99 tengri','Sky beings of the west and east, benevolent and wrathful.'],
    ['Ongon','Ancestor and helper spirits, once kept as small images in the ger.'],
    ['Lords of the land (gazriin ezen)','Spirits of mountains, springs and rivers.']],
   practice:[
    ['Shamans (böö, udgan)','Who enter trance with drum and costume to meet the spirits.'],
    ['Ovoo','Stone cairns where travellers walk around three times and leave stones, blue scarves (khadag) and milk.'],
    ['Milk offerings','Mare’s milk sprinkled to the sky and the four directions.'],
    ['Naadam','The summer festival of wrestling, archery and horse racing, with older ritual roots.']],
   places:[
    ['Burkhan Khaldun',108.73,48.76,'Sacred mountain in the Khentii range where Chinggis Khan took refuge and prayed.'],
    ['Lake Khövsgöl',100.5,51.0,'Lake in the north, home of Darkhad and Tsaatan shamans.'],
    ['Erdene Zuu',102.84,47.2,'Monastery founded at Karakorum in 1585, the first great sign of the Buddhist turn.']],
   texts:[
    ['The Secret History of the Mongols','Chronicle of Chinggis Khan’s family and rise, 13th century.'],
    ['Oral tradition','Shamans’ invocations and lineage songs.']]},
  steps:[
   {y:1206,t:'The Mongol empire rises under Chinggis Khan',a:[[103,47,900]]},
   {y:1240,t:'Mongol rule from China to Russia; the khans honour Eternal Heaven and tolerate all faiths',a:[[75,47,1800,1368]]},
   {y:1580,t:'Buddhism becomes the main religion; shamanism continues, above all in the north',a:[[100.5,50.5,450]]},
   {y:1990,t:'Revival across Mongolia and Buryatia',a:[[104,48,700]]}]},
 {id:'kor',g:'indigenous',name:'Korean Muism',color:'#B0476B',origin:[127.5,37.5],
  intro:'The tradition of Korean shamans, the mudang, who hold rites called gut for the spirits and the dead.',
  rows:[{w:'First descriptions',d:'3rd century CE',kind:'documented',t:'The Chinese Records of the Three Kingdoms describe heaven festivals in the early Korean kingdoms (Buyeo’s yeonggo, Goguryeo’s dongmaeng) and the sacred precincts, sodo, of the Mahan. Roots are older.'},
   {w:'The Dangun story written',d:'c. 1281 CE',kind:'documented',t:'The monk Iryeon’s Samguk yusa tells how Hwanung, son of the Lord of Heaven, came down to Mount Taebaek and how his son Dangun founded the first kingdom.'},
   {w:'“The Old Shaman”',d:'13th century',kind:'documented',t:'The Goryeo scholar Yi Gyu-bo writes a poem mocking a woman shaman of his street in Kaesong: the first close description of a gut.'},
   {w:'Under Confucian rule',d:'1392 – 1910',kind:'documented',t:'Joseon officials pushed shamans out of the capital and taxed them as a low class, but the court and households still called on them.'},
   {w:'Campaigns and revival',d:'1970s – today',kind:'documented',t:'The 1970s New Village movement tore down village shrines as superstition; from the 1980s some rites were named national intangible heritage, and Seoul still has thousands of mudang.'}],
  steps:[{y:-1500,t:'The Korean peninsula',a:[[127.5,37,300]]},
   {y:1925,t:'The Guksadang shrine moved to Mount Inwang in Seoul',a:[[126.96,37.58,20]]}],
 thick:{beings:[['Hwanin and Hwanung','The Lord of Heaven and his son, who came down with the Lords of Wind, Rain and Clouds to rule the world below.'],['Sansin','The mountain god, often an old man with a tiger, honoured in village shrines and in a hall of most Buddhist temples.'],['Princess Bari','The abandoned seventh daughter who fetched the water of life from the other world for her parents and became the guide of the dead and the first shaman.'],['The momju','The shaman’s own body-lord, often a general or a dead ancestor, who descends at her initiation; famous generals such as Choe Yeong are among them.'],['Household gods','Seongju of the house beam, Jowang of the kitchen fire, and Teoju of the land under the house.']],
 practice:[['The gut','A ritual of music, dance and costume changes in which the mudang lets gods and the dead speak through her, to heal, to bless, or to send the dead on.'],['Spirit illness and initiation','Many mudang say they were chosen through sinbyeong, an illness that heals only when they accept the gods in a naerim-gut.'],['Two kinds of shaman','Spirit-chosen mudang in the north and centre; hereditary dangol families in the south, who serve the gods without trance.'],['Village rites','Yearly rites for the village god at the seonangdang, with its stone heap and tree, and wooden guardian poles, jangseung, at the village edge.']],
 places:[['Guksadang, Mount Inwang',126.96,37.58,'The “national shrine”, moved here in 1925 when the Japanese built their Shinto shrine on Namsan; gut are still held here.'],['Mount Taebaek',128.92,37.1,'The mountain where Hwanung came down; on its peak stands Cheonjedan, an altar to heaven.'],['Gangneung',128.9,37.75,'The Dano festival, with its gut for the mountain god and town goddess, listed by UNESCO in 2005.'],['Jeju',126.53,33.51,'An island with its own shamans (simbang) and some 300 village shrines; its wind-goddess rite, Chilmeoridang Yeongdeung-gut, is listed by UNESCO.']],
 texts:[['Records of the Three Kingdoms','The “Eastern Barbarians” chapter (late 3rd century), the earliest outside account.'],['Samguk yusa','Iryeon’s collection of legends, c. 1281, with the Dangun story.'],['The muga','The shamans’ sung narratives, such as the song of Princess Bari, handed on by mouth and written down by scholars from the 1930s.']]}},
 {id:'sea',g:'indigenous',name:'Southeast Asian traditions',color:'#4F9A86',origin:[102,15],
  intro:'The traditions of spirits of place and ancestors across Southeast Asia, such as the nat of Burma and the phi of Thailand and Laos, which continue beside Buddhism, Islam and Christianity.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'Older than any record. Bronze drums of the Dong Son culture (from c. 500 BCE) show early ritual life.'}],
  steps:[
   {y:-3500,t:'Mainland Southeast Asia',a:[[102,16,800]]},
   {y:-2000,t:'Austronesian voyagers settle the Philippines and Indonesia',a:[[122,11,550],[115,-2,1300]]}]},
 {id:'vie',g:'indigenous',parent:'sea',name:'Vietnamese religion',color:'#C46A3A',origin:[105.8,21.0],
  intro:'The religion of most Vietnamese: the ancestors on the family altar, village guardian gods, the Mother Goddesses and the heroes of the nation, lived beside Buddhism, Confucianism and Daoism, and in the 20th century new faiths such as Cao Đài and Hòa Hảo.',
  rows:[
   {w:'Roots',d:'No known beginning',kind:'unknown',t:'Dong Son bronze drums (from c. 500 BCE) show early ritual life; how far the later beliefs go back is not known.'},
   {w:'The founding myths written',d:'14th–15th century',kind:'documented',t:'The Việt điện u linh tập (1329) gathers the spirits honoured at Viet shrines; the Lĩnh Nam chích quái (15th century) tells of the dragon lord Lạc Long Quân, the fairy Âu Cơ, their hundred sons and the Hùng kings.'},
   {w:'The Hùng kings',d:'tradition: 2879–258 BCE',kind:'theoretical',t:'Eighteen kings of Văn Lang in the chronicles; the dates are traditional, and the kings are honoured as the nation’s ancestors on the tenth day of the third lunar month, a public holiday since 2007.'},
   {w:'Cao Đài revealed',d:'1926',kind:'documented',t:'Founded at Tây Ninh after séances in which, its followers say, God spoke as the Cao Đài, the Supreme Being; it joins Buddhist, Daoist, Confucian, Christian and spirit teachings.'},
   {w:'Hòa Hảo',d:'1939',kind:'documented',t:'Huỳnh Phú Sổ begins preaching a reformed lay Buddhism in his Mekong delta village; it spread to over a million people within a few years.'},
   {w:'Banned and restored',d:'1950s – today',kind:'documented',t:'Spirit mediumship was banned as superstition in the North after 1954 and in the whole country after 1975; since the 1990s it has returned openly, and the Mother Goddess practices were listed by UNESCO in 2016.'}],
  steps:[
   {y:-500,t:'The Red River delta',a:[[105.8,21,180]]},
   {y:1000,t:'South along the coast as the Viet kingdom grows',a:[[107.5,16.5,250]]},
   {y:1700,t:'The Mekong delta',a:[[105.8,10.2,220]]},
   {y:1926,t:'Cao Đài at Tây Ninh',a:[[106.13,11.3,90]]},
   {y:1939,t:'Hòa Hảo in An Giang',a:[[105.3,10.65,90]]},
   {y:1980,t:'Overseas Vietnamese communities',a:[[-118,33.8,80],[2.35,48.85,60]]}],
 thick:{beings:[['The ancestors','Honoured at the family altar with incense and food, above all on the death day (giỗ) and at Tết.'],['The Mother Goddesses','The Mothers of Heaven, of Mountains and Forests, and of Water, with Princess Liễu Hạnh above all; their retinue of mandarins, ladies and princes come down in mediums.'],['Thành hoàng','The guardian god of each village, often a hero or founder, enshrined in the communal house (đình).'],['The Four Immortals','Tản Viên of Mount Ba Vì, the boy hero Gióng, Chử Đồng Tử, and Liễu Hạnh.'],['Đức Thánh Trần','The general Trần Hưng Đạo, honoured as a saint who drives out evil spirits.']],
 practice:[['Lên đồng (hầu đồng)','Rites in which a medium, dressed in turn as each spirit, is “ridden” by the gods to music and chant, and gives blessings and gifts.'],['Giỗ and Tết','Death-day feasts and the New Year, when the ancestors are invited home.'],['Village festivals','Yearly rites for the village god at the đình, such as the Gióng festival of Phù Đổng and Sóc temples.']],
 places:[['Hùng Temples, Phú Thọ',105.32,21.37,'Hill temples to the Hùng kings; the pilgrimage was listed by UNESCO in 2012.'],['Phủ Giày, Nam Định',106.13,20.35,'The chief shrine of Princess Liễu Hạnh.'],['Kiếp Bạc',106.45,21.11,'Temple of Trần Hưng Đạo, by the river where he trained his army.'],['Tây Ninh Holy See',106.13,11.3,'The great temple of Cao Đài, built 1933–1955, with its Divine Eye.'],['Hòa Hảo village',105.3,10.65,'Birthplace of Huỳnh Phú Sổ and centre of Hòa Hảo Buddhism.']],
 texts:[['Việt điện u linh tập','Lý Tế Xuyên’s collection of the spirits of Viet shrines, 1329.'],['Lĩnh Nam chích quái','Tales of the south, 15th century: Lạc Long Quân, Âu Cơ, the Hùng kings, Gióng.'],['Cao Đài scriptures','Messages received in séances from 1925–26 on, gathered in the Thánh Ngôn Hiệp Tuyển.'],['Sấm Giảng','Huỳnh Phú Sổ’s verse teachings, 1939.']]}},
 {id:'aus',g:'indigenous',name:'Aboriginal Australian traditions',color:'#C0582E',origin:[133,-24],
  intro:'The traditions of Aboriginal and Torres Strait Islander peoples, centred on the Dreaming: ancestral beings who shaped the land and the law, kept in song, ceremony and painting.',
  rows:[{w:'Beginning',d:'Among the oldest continuous traditions',kind:'unknown',t:'People have lived in Australia for at least 50,000 years and rock art there is tens of thousands of years old. How far back the Dreaming as we know it reaches is not known.'}],
  thick:{places:[
    ['Uluru',131.04,-25.34,'Sacred to the Aṉangu (Pitjantjatjara and Yankunytjatjara), whose ancestral beings’ tracks mark the rock. Handed back to them in 1985; the climb was closed in 2019 at their request.']]},
  steps:[{y:-3500,t:'The whole continent',a:[[134,-25,1700],[145,-19,700],[118,-25,800],[146,-36,500]]}]},
 {id:'yol',g:'indigenous',parent:'aus',name:'Yolŋu religion',color:'#9C4A1A',origin:[136.4,-12.6],
  intro:'The law and ceremony of the Yolŋu of northeast Arnhem Land. Everything, people, land, sea and ancestral beings, belongs to one of two halves of the world, Dhuwa or Yirritja. The ancestral beings travelled the country making it and its clans, and gave each clan its songs, dances and painted designs. Much of this knowledge is restricted; only what Yolŋu make public is shown here.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Yolŋu hold that the law comes from the ancestral beings. Archaeology shows people in Arnhem Land for tens of thousands of years.'},
   {w:'Macassan visitors',d:'c. 1700s–1907',kind:'conventional',t:'Trepang fishermen from Sulawesi came each year until Australia banned them; Yolŋu songs and ceremonies remember them.'},
   {w:'Sacred designs before Parliament',d:'1963',kind:'documented',t:'The Yirrkala Bark Petitions, painted with clan designs, asked Parliament to protect Yolŋu land; they are now honoured as founding documents of land rights.'}],
  thick:{
   beings:[
    ['Djang’kawu','Ancestral sisters (with a brother in some tellings) of the Dhuwa half, who came from the sea and made waterholes and clans.'],
    ['The Wagilag sisters and Wititj','Two Dhuwa sisters swallowed by the great python Wititj, whose story underlies major ceremonies of the wet season.'],
    ['Barama','Yirritja ancestor who came out of the water at Gängan with the designs and law of the Yirritja clans.'],
    ['Bäru','The crocodile ancestor of Yirritja clans, who brought fire.']],
   practice:[
    ['Manikay and bunggul','Song cycles and dances that follow the ancestors’ journeys from place to place.'],
    ['Miny’tji','Sacred clan designs painted on bodies, bark and hollow log coffins, which are title deeds to land as well as art.'],
    ['Mortuary ceremonies','Songs that guide the dead back to their clan’s country; bones were once placed in painted hollow logs (larrakitj).'],
    ['Garma','A gathering at Gulkula since 1999 where Yolŋu share public ceremony and knowledge with visitors.']],
   places:[
    ['Yalaŋbara',136.6,-12.4,'Beach on Arnhem Bay where the Djang’kawu came ashore.'],
    ['Yirrkala',136.89,-12.25,'Community of the Bark Petitions and of the 1963 church panels painted with sacred designs.'],
    ['Milingimbi',134.92,-12.1,'Island community of the central Yolŋu clans.']],
   texts:[
    ['Song cycles','The law is held in song, learned over a lifetime.'],
    ['Yirrkala Bark Petitions and Church Panels','Painted documents of 1962–63 that set out clan law in public for the first time.']]},
  steps:[{y:-3500,t:'Northeast Arnhem Land',a:[[136.2,-12.6,230]]}]},
 {id:'arr',g:'indigenous',parent:'aus',name:'Arrernte religion',color:'#D4834A',origin:[133.88,-23.7],
  intro:'The law of the Arrernte of Central Australia, around Mparntwe (Alice Springs). In the Altyerre, the Dreaming, ancestral beings shaped the ranges and waterholes, and they remain present in the land and in sacred objects and songs. Much of this knowledge is restricted; only what Arrernte people make public is shown here.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Arrernte hold that the law comes from the Altyerre. People have lived in Central Australia for over 30,000 years.'},
   {w:'First detailed accounts',d:'1899',kind:'documented',t:'Baldwin Spencer and Francis Gillen’s The Native Tribes of Central Australia, later followed by Carl and T. G. H. Strehlow’s work; their methods and conclusions are now debated, and some of what they published was secret.'},
   {w:'Lutheran mission at Ntaria',d:'1877',kind:'documented',t:'Hermannsburg mission brought Christianity; many Western Arrernte became Lutheran while keeping ties to country.'}],
  thick:{
   beings:[
    ['The caterpillar ancestors','Yeperenye, Ntyarlke and Utnerrengatye, whose journeys made the gaps and ridges of Mparntwe.'],
    ['Altyerre','The Dreaming itself: the time of creation, which continues in the land and its law.']],
   practice:[
    ['Ceremony','Song, dance and body design re-enact the ancestors’ journeys and renew the life of the land.'],
    ['Tjurunga','Sacred carved objects that hold ancestral power, kept and seen only by those with the right.'],
    ['Looking after country','Caring for sacred sites is a religious duty; many sites are now protected by law.']],
   places:[
    ['Anthwerrke (Emily Gap)',133.94,-23.74,'Sacred site of the caterpillar Dreaming, with painted rock.'],
    ['Mparntwe (Alice Springs)',133.88,-23.7,'The town lies on caterpillar country; hills and gaps mark the ancestors’ paths.'],
    ['Ntaria (Hermannsburg)',132.78,-23.94,'Site of the Lutheran mission and home of the Namatjira family.']],
   texts:[
    ['Songs','Long song series tied to each ancestor’s path; some were recorded by T. G. H. Strehlow in Songs of Central Australia (1971).']]},
  steps:[{y:-3500,t:'Central Australia around the MacDonnell Ranges',a:[[133.6,-23.7,260]]}]},
 {id:'mel',g:'indigenous',name:'Melanesian and Papuan traditions',color:'#8A6E9E',origin:[143,-6],
  intro:'The traditions of New Guinea and the islands of Melanesia: ancestors, spirit houses, initiations and exchange.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'New Guinea has been inhabited for over 40,000 years. Most written accounts begin in the 19th century.'}],
  steps:[
   {y:-3500,t:'New Guinea',a:[[143,-6,1000]]},
   {y:-1100,t:'The islands of Melanesia, settled by Lapita voyagers',a:[[160,-9,700],[166,-18,450]]}]},
 {id:'pol',g:'indigenous',name:'Polynesian religion',color:'#2E8B9A',origin:[-173,-15],
  intro:'The religion of the Polynesian voyagers: gods such as Tangaroa, Tāne and Rongo, sacred power (mana) and restriction (tapu), and marae temples.',
  rows:[
   {w:'Settlement of western Polynesia',d:'c. 900 BCE',kind:'conventional',t:'Dated by Lapita pottery in Tonga and Samoa.'},
   {w:'Hawaiian kapu system abolished',d:'1819 CE',kind:'documented',t:'Followed by mass conversions across Polynesia in the 1820s and 30s. Many traditions survive in song, dance and custom.'}],
  steps:[
   {y:-900,t:'Tonga and Samoa',a:[[-173,-16,500]]},
   {y:900,t:'Eastern Polynesia: Tahiti and the Marquesas',a:[[-145,-15,900]]},
   {y:1000,t:'Hawaii (see Hawaiian religion)',a:[]},
   {y:1200,t:'Rapa Nui',a:[[-109.4,-27.1,120]]},
   {y:1280,t:'Aotearoa (see Māori religion)',a:[]}]},
 {id:'mao',g:'indigenous',parent:'pol',name:'Māori religion',color:'#5E8C3A',origin:[175.6,-39.2],
  intro:'The religion of the Māori of Aotearoa New Zealand. All things are joined by whakapapa, genealogy, going back to the sky father Ranginui and the earth mother Papatūānuku, whom their son Tāne pushed apart to let in the light. Life is ordered by tapu, sacred restriction, and noa, its release, and by mana, spiritual authority. Tohunga, experts in sacred knowledge, led the rites.',
  rows:[
   {w:'Arrival in Aotearoa',d:'c. 1250–1300',kind:'conventional',t:'Dated by radiocarbon and by the ash of the Kaharoa eruption (c. 1314); the voyaging canoes are remembered in tribal tradition.'},
   {w:'Christian missions',d:'1814 onward',kind:'documented',t:'Samuel Marsden preached at Oihi in the Bay of Islands on Christmas Day 1814; many Māori became Christian from the 1830s, and later founded faiths of their own.'},
   {w:'Tohunga Suppression Act',d:'1907–1962',kind:'documented',t:'The law outlawed tohunga who claimed healing or prophetic powers; it was repealed in 1962.'}],
  thick:{
   beings:[
    ['Ranginui and Papatūānuku','Sky father and earth mother, who lay locked together in darkness until their children parted them.'],
    ['Tāne','God of forests and birds, who separated his parents and shaped the first woman, Hineahuone, from earth.'],
    ['Tangaroa','God of the sea and all that lives in it.'],
    ['Tūmatauenga','God of war and of people.'],
    ['Rongo','God of cultivated food and of peace.'],
    ['Hine-nui-te-pō','Great lady of the night, who receives the dead.']],
   practice:[
    ['Tapu and noa','The sacred and its restrictions, and the rites that lift them.'],
    ['Karakia','Chants and prayers for every undertaking, from planting to building a canoe.'],
    ['The marae','The open ground before the meeting house where guests are welcomed and the dead are mourned (tangihanga).'],
    ['Whare wānanga','Schools where tohunga passed on sacred knowledge.']],
   places:[
    ['Te Rerenga Wairua (Cape Reinga)',172.68,-34.43,'Where the spirits of the dead leap into the sea from an ancient pōhutukawa tree on their way to Hawaiki.'],
    ['Tongariro',175.63,-39.2,'Sacred mountain of Ngāti Tūwharetoa, given in 1887 by Te Heuheu Tūkino IV to become a national park so that it would not be sold.'],
    ['Parihaka',173.92,-39.29,'Settlement of the prophets Te Whiti and Tohu, centre of peaceful resistance until troops invaded in 1881.']],
   texts:[
    ['Whakapapa and karakia','Genealogies and chants held in memory by tohunga and elders.'],
    ['Written traditions','From the 1840s Māori scholars wrote down their tribes’ teachings in manuscripts.']]},
  steps:[
   {y:1280,t:'Aotearoa, settled by voyagers from eastern Polynesia',a:[[174,-40,550]]},
   {y:1867,t:'Māori faiths of their own: Ringatū, then Parihaka and Rātana',a:[]}]},
 {id:'hwi',g:'indigenous',parent:'pol',name:'Hawaiian religion',color:'#1B6F8A',origin:[-155.5,19.6],
  intro:'The religion of the Hawaiian Islands, centred on the four great gods Kāne, Kū, Lono and Kanaloa, on Pele of the volcano, and on family guardian spirits (ʻaumakua). The ʻai kapu, a system of sacred restrictions, ordered society until it was overthrown in 1819. Hula and chant still carry much of the old religion.',
  rows:[
   {w:'Settlement',d:'c. 1000 CE',kind:'conventional',t:'Dated by radiocarbon; voyagers came from the Marquesas and Tahiti.'},
   {w:'The kapu overthrown',d:'November 1819',kind:'documented',t:'After Kamehameha I’s death, his son Liholiho ate publicly with the queens Kaʻahumanu and Keōpūolani, and the temples were ordered destroyed; Christian missionaries arrived in 1820.'},
   {w:'The Kumulipo printed',d:'1889',kind:'documented',t:'King Kalākaua published this creation chant of over 2,000 lines; Queen Liliʻuokalani translated it in 1897.'}],
  thick:{
   beings:[
    ['Kāne','God of life, light and fresh water, ancestor of chiefs and people.'],
    ['Kū','God of war, of the forest and of fishing; his image Kūkaʻilimoku went with Kamehameha into battle.'],
    ['Lono','God of rain, farming and peace, honoured in the Makahiki season.'],
    ['Kanaloa','God of the ocean, often paired with Kāne.'],
    ['Pele','Goddess of fire and the volcano, who lives in Halemaʻumaʻu crater on Kīlauea.']],
   practice:[
    ['The ʻai kapu','Rules of the sacred: men and women ate apart, and breaking a chief’s kapu could mean death.'],
    ['Heiau','Stone temple platforms; the luakini temples of Kū received human sacrifice in war.'],
    ['Makahiki','Four months of harvest and games under Lono, when war was forbidden.'],
    ['Hula and oli','Dance and chant as offerings to the gods, above all to Pele and Laka.']],
   places:[
    ['Puʻukoholā Heiau',-155.82,20.03,'Temple of Kū built by Kamehameha in 1790–91 before he united the islands.'],
    ['Kīlauea',-155.29,19.41,'Home of Pele.'],
    ['Puʻuhonua o Hōnaunau',-155.91,19.42,'Place of refuge where those who broke kapu could be absolved.'],
    ['Kealakekua Bay',-155.92,19.48,'Site of the heiau of Lono where Captain Cook was received during the Makahiki of 1779.']],
   texts:[
    ['The Kumulipo','Creation chant tracing the world and the royal line from the night.'],
    ['Oral tradition','Chants, genealogies and stories, written down by Hawaiian scholars such as Samuel Kamakau and David Malo in the 19th century.']]},
  steps:[
   {y:1000,t:'The Hawaiian Islands',a:[[-156,20.5,400,1830]]},
   {y:1819,t:'The kapu overthrown; the old rites go on in hula and family practice',a:[[-156,20.5,200]]}]},
 {id:'waf',g:'indigenous',name:'West African traditions',color:'#D08C3C',origin:[4,8],
  intro:'The religions of the Yoruba, Akan, Igbo, Fon, Mande and many other peoples: a high god, many deities such as the Yoruba orisha, ancestors and divination such as Ifá.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Older than any record. Nok terracottas (from c. 900 BCE) and the bronze heads of Ife (12th–15th century) are dated by archaeology.'},
   {w:'First written accounts',d:'11th century',kind:'documented',t:'Al-Bakri describes the sacred groves and royal rites of ancient Ghana.'}],
  steps:[
   {y:-3500,t:'The forest and savanna of West Africa',a:[[2,9,1100],[-8,10,800]]},
   {y:1600,t:'Carried to the Americas by enslaved Africans (see the named traditions)',a:[]}]},
 {id:'aka',g:'indigenous',parent:'waf',name:'Akan religion',color:'#B8862B',origin:[-1.62,6.69],
  intro:'The religion of the Akan peoples of Ghana and Côte d’Ivoire, among them the Asante, Fante and Bono. Onyame, the supreme God, is honoured above the abosom, the deities who dwell in rivers, lakes and shrines, and Asase Yaa, the Earth. The ancestors are present in the blackened stools of the chiefs, and the Golden Stool holds the soul of the Asante nation.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'The Akan states grew from about the 14th century with the gold trade; the shrines and ancestor rites are older than any record.'},
   {w:'First written accounts',d:'1602',kind:'documented',t:'The Dutch traveller Pieter de Marees describes the religion of the Gold Coast; Dutch and Danish traders write more in the following century.'}],
  thick:{
   beings:[
    ['Onyame (Nyame)','The supreme God of the sky, creator of all, to whom libation is poured first.'],
    ['Asase Yaa','The Earth, a goddess born on a Thursday, so that in many places no one farms on her day.'],
    ['The abosom','Deities who are children of God, dwelling in rivers, lakes and shrines; Tano, god of the river Tano, is among the greatest.'],
    ['The nsamanfo','The ancestors, who watch over the living and are fed at the stools.'],
    ['Kwaku Ananse','The spider, through whom, in the stories, Nyame’s tales came to people.']],
   practice:[
    ['Libation','Schnapps or palm wine poured on the ground with prayers to God, the Earth and the ancestors.'],
    ['Akwasidae','Every forty-two days, the chiefs feed the ancestors at the stool house.'],
    ['Odwira','The yearly festival of purification and new yams.'],
    ['The akɔmfo','Priests and priestesses through whom the abosom speak in dance and possession.']],
   places:[
    ['Kumasi',-1.62,6.69,'Capital of Asante and seat of the Asantehene and the Golden Stool (Sika Dwa Kofi).'],
    ['Lake Bosomtwe',-1.41,6.5,'Sacred lake, the abode of a deity, where the souls of the dead come to greet Asase Yaa.'],
    ['Tanoboase',-1.86,7.66,'Sacred grove and caves near the source of the Tano, the god’s home.']],
   texts:[
    ['Oral tradition and drum language','Histories, prayers and praise poetry, some sent on the talking drums.'],
    ['Adinkra symbols','Stamped cloth symbols such as Gye Nyame, “except God”.']]},
  steps:[
   {y:1400,t:'The Bono state and the early Akan towns',a:[[-2,7.8,160]]},
   {y:1600,t:'The Akan forest states',a:[[-1.6,6.4,280]]},
   {y:1701,t:'Asante, united under the Golden Stool',a:[[-1.8,6.8,320]]},
   {y:1730,t:'Akan traditions carried to Jamaica and Suriname by enslaved people',a:[[-77.3,18.1,90],[-55.2,4.8,80]]}]},
 {id:'igb',g:'indigenous',parent:'waf',name:'Igbo religion (Odinani)',color:'#7A9A3A',origin:[7.03,6.0],
  intro:'The religion of the Igbo of southeastern Nigeria, often called Odinani or Omenala. Chukwu, the great God, is far above; closer at hand are Ala, the earth, keeper of morality, the many alusi (deities), the ancestors, and each person’s chi, a personal spirit of destiny. For centuries the priest-kings of Nri held ritual authority across much of Igboland.',
  rows:[
   {w:'The Igbo-Ukwu bronzes',d:'9th–10th century',kind:'conventional',t:'Elaborate ritual bronzes and a burial of a priestly ruler, dated by radiocarbon, are often linked to the early Nri tradition.'},
   {w:'Nri’s ritual authority ends',d:'1911',kind:'documented',t:'British officials forced the Eze Nri to give up his ritual powers.'},
   {w:'The Arochukwu oracle destroyed',d:'1901–02',kind:'documented',t:'British forces blew up the shrine of Ibini Ukpabi, the oracle of the Aro.'}],
  thick:{
   beings:[
    ['Chukwu','The great God and creator, source of all chi.'],
    ['Ala (Ani)','The earth goddess, giver of fertility and keeper of morality; offences against her are “abominations”.'],
    ['Amadioha','God of thunder and justice.'],
    ['Chi','A personal spirit and destiny given to each person by Chukwu.'],
    ['Ndichie','The ancestors, who watch over their descendants and may be reborn among them.']],
   practice:[
    ['Dibia','Diviner-healers who learn the will of the spirits.'],
    ['Mbari','Houses of sculpture built for Ala as an offering, then left to decay.'],
    ['Masquerades (mmanwu)','Masked spirits of the ancestors who appear at festivals and funerals.'],
    ['New Yam festival (Iri ji)','Thanks to Ala and the ancestors at the harvest.']],
   places:[
    ['Nri',6.93,6.13,'Seat of the Eze Nri, priest-king who cleansed abominations and gave ritual titles.'],
    ['Igbo-Ukwu',7.02,6.02,'Site of the bronzes.'],
    ['Arochukwu',7.9,5.39,'Home of the oracle Ibini Ukpabi, consulted from across the region.']],
   texts:[
    ['Oral tradition','Proverbs, praise names and the lore of the dibia.']]},
  steps:[
   {y:900,t:'Igboland, with Nri’s ritual centre',a:[[7.2,5.9,200]]}]},
 {id:'dog',g:'indigenous',parent:'waf',name:'Dogon religion',color:'#8B5A2B',origin:[-3.5,14.4],
  intro:'The religion of the Dogon of the Bandiagara cliffs in Mali. Amma, the creator, made the world and the Nommo, spirits of water; the ancestors are honoured in shrines and through great mask ceremonies. The Hogon, an elder priest, serves Lebe, the ancestor of the earth.',
  rows:[
   {w:'Settlement of the cliffs',d:'c. 14th–15th century',kind:'conventional',t:'Dogon tradition tells of migration from the Mande lands; archaeology shows older peoples, the Tellem, at the cliffs before them.'},
   {w:'The Sigi',d:'every 60 years; last 1967–73',kind:'documented',t:'A festival that passes from village to village over seven years to renew the world and honour the first ancestors.'},
   {w:'Griaule’s accounts',d:'1931–1956',kind:'theoretical',t:'Marcel Griaule’s books, including the talks with Ogotemmêli, made Dogon cosmology famous. A later restudy (1991) found much of it, including claims about the star Sirius, not shared by other Dogon.'}],
  thick:{
   beings:[
    ['Amma','The creator god, who made the world from a cosmic egg.'],
    ['The Nommo','Twin spirits of water and the first ancestors’ teachers.'],
    ['Lebe','The ancestor of the earth, served by the Hogon.'],
    ['Binu','Spirits of ancestors honoured at clan shrines.']],
   practice:[
    ['The Hogon','An elder priest of Lebe who lives apart and keeps the purity of the community.'],
    ['Masks (Awa society)','Masked dances, above all at the dama ceremony that sends the dead to the ancestors.'],
    ['The Sigi','The sixty-year festival of renewal.']],
   places:[
    ['Bandiagara Escarpment',-3.6,14.35,'The cliffs where the villages stand; a World Heritage Site since 1989.'],
    ['Sanga',-3.45,14.48,'Village where Griaule worked.']],
   texts:[
    ['Oral tradition','Myths and the secret language of the mask society.']]},
  steps:[
   {y:1400,t:'The Bandiagara cliffs and plateau',a:[[-3.5,14.4,130]]}]},
 {id:'vod',g:'indigenous',parent:'waf',name:'Vodun',color:'#2E7D7A',origin:[2.09,6.36],
  intro:'The religion of the Fon, Ewe and other Gbe-speaking peoples of Benin and Togo. The vodun are the powers of the world, sent by the creator pair Mawu-Lisa: Legba at the gate, Dan the serpent, Xevioso of thunder, Sakpata of the earth. Carried to Saint-Domingue, it became Haitian Vodou, and in Louisiana, Voodoo.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Older than any record. The kingdom of Dahomey, founded in the early 17th century, made the royal vodun a state cult.'},
   {w:'First written accounts',d:'1704',kind:'documented',t:'The Dutch merchant Willem Bosman describes the worship of the python at Whydah (Ouidah).'},
   {w:'Recognised by the state',d:'1990s and 2003',kind:'documented',t:'In the 1990s Benin made 10 January a national Vodun day; Haiti recognised Vodou as a religion in 2003.'}],
  thick:{
   beings:[
    ['Mawu-Lisa','The creator: Mawu the moon and Lisa the sun, female and male, the twin source of all.'],
    ['Legba','Guardian of gates and crossroads, who opens the way between people and the vodun; Papa Legba in Haiti.'],
    ['Dan (Dangbe)','The serpent, the rainbow that holds up the world; the python is his living form at Ouidah.'],
    ['Xevioso (Heviosso)','The vodun of thunder and justice.'],
    ['Sakpata','Vodun of the earth and of smallpox, both feared and honoured.'],
    ['The lwa','In Haitian Vodou, the spirits served under Bondye, the good God: Legba, Ogou, Ezili, Danbala, Bawon Samdi and many more.']],
   practice:[
    ['Fa divination','Kin to Yoruba Ifá: a diviner reads one of 256 signs to know the will of the vodun.'],
    ['Initiation in the convent','Novices are secluded and trained for months before they come out as the vodun’s own.'],
    ['Possession and dance','The vodun or the lwa mount their servants to speak and bless.'],
    ['Vèvè','In Haiti, sacred designs drawn in flour or cornmeal on the floor to call each lwa.']],
   places:[
    ['Ouidah',2.09,6.36,'Temple of the pythons and the Kpassè sacred forest; the yearly Vodun festival is held here each January.'],
    ['Abomey',1.99,7.18,'Royal city of Dahomey, whose palaces held the shrines of the kings; a UNESCO World Heritage Site.'],
    ['Bois Caïman',-72.2,19.7,'Where, in Haitian tradition, a Vodou ceremony in August 1791 began the slave revolt that made Haiti free.'],
    ['Saut-d’Eau',-72.2,18.8,'Waterfall in Haiti, pilgrimage of Ezili and of the Virgin each July.']],
   texts:[
    ['Oral tradition','Songs, praise names and the verses of Fa.'],
    ['Royal arts of Dahomey','Appliqué cloths and bas-reliefs that tell the kings’ deeds and their vodun.']]},
  steps:[
   {y:1600,t:'The Gbe peoples of the coast and the kingdom of Dahomey',a:[[1.8,7,200]]},
   {y:1727,t:'Dahomey takes Ouidah; the python cult at the coast',a:[[2.1,6.4,60]]},
   {y:1750,t:'In Saint-Domingue (Haiti), Vodou forms from Fon, Kongo and other traditions',a:[[-72.5,19,200]]},
   {y:1800,t:'Voodoo in New Orleans',a:[[-90.07,29.95,80]]}]},
 {id:'yor',g:'indigenous',parent:'waf',name:'Yoruba religion (Ìṣẹ̀ṣe)',color:'#C2662D',origin:[4.56,7.48],
  intro:'The religion of the Yoruba of southwest Nigeria, Benin and Togo, which its followers call Ìṣẹ̀ṣe, “tradition”. It centres on the high God Olódùmarè, the òrìṣà who carry out the world’s work, the ancestors, and Ifá divination. Carried across the Atlantic, it lives on in Cuban Lukumí (Santería), Brazilian Candomblé and Trinidad Orisha.',
  rows:[
   {w:'Roots',d:'Before records',kind:'unknown',t:'Ile-Ife was a great city by about 1000–1400 CE, and its bronze and terracotta heads of kings and sacred figures are dated by archaeology. How much older the òrìṣà cults are is not known.'},
   {w:'First written accounts',d:'19th century',kind:'documented',t:'Missionaries and Yoruba Christian clergy describe òrìṣà worship from the 1840s; Samuel Johnson’s History of the Yorubas (finished 1897) records Oyo traditions.'},
   {w:'Ifá recognised by UNESCO',d:'2005',kind:'documented',t:'The Ifá divination system was proclaimed a Masterpiece of the Oral and Intangible Heritage of Humanity.'}],
  thick:{
   beings:[
    ['Olódùmarè','The supreme God, owner of the heavens and source of àṣẹ, the power that makes things happen. Approached through the òrìṣà rather than with shrines of his own.'],
    ['Ọbàtálá','The òrìṣà of purity and coolness, dressed in white, who shapes human bodies in the womb.'],
    ['Èṣù','Messenger and guardian of the crossroads, who carries offerings to heaven and tests people. Missionaries wrongly equated him with the devil.'],
    ['Ògún','Òrìṣà of iron, hunters, war and the road; patron of smiths and, today, of drivers.'],
    ['Ṣàngó','Òrìṣà of thunder and lightning, remembered as a king of Oyo; his symbol is the double axe.'],
    ['Ọ̀ṣun','Òrìṣà of the Osun river, of sweet water, love and children.'],
    ['Yemọja','Mother of many òrìṣà, of the Ogun river in Nigeria; in Cuba and Brazil, mother of the sea.'],
    ['Ọ̀rúnmìlà','Òrìṣà of wisdom and witness of creation, who gave people Ifá.']],
   practice:[
    ['Ifá divination','A babaláwo casts a divining chain or palm nuts to find one of 256 odù, then recites its verses and prescribes an offering.'],
    ['Ẹbọ (offering)','Sacrifice and gifts that open the way between people, òrìṣà and ancestors.'],
    ['Initiation and possession','Devotees are initiated to a particular òrìṣà, who may “mount” them in festival dance.'],
    ['Egúngún','Masquerades in which the ancestors return to visit and bless their descendants.']],
   places:[
    ['Ile-Ife',4.56,7.48,'Where, in Ife tradition, the earth was first spread on the waters; seat of the Ooni and the city of the òrìṣà.'],
    ['Osun-Osogbo Sacred Grove',4.55,7.76,'Forest shrine of Ọ̀ṣun on the Osun river, with a great festival each August; a UNESCO World Heritage Site since 2005.'],
    ['Oyo-Ile (Old Oyo)',4.0,8.95,'Capital of the Oyo empire and city of Ṣàngó, abandoned in the 1830s.'],
    ['Salvador da Bahia',-38.5,-12.97,'Home of the oldest Candomblé houses, founded by African women priests in the 19th century.'],
    ['Havana and Matanzas',-82.36,23.13,'Heartland of Lukumí (Santería), where the òrìṣà were paired with Catholic saints.']],
   texts:[
    ['Odù Ifá','A vast oral corpus: verses for each of the 256 odù, learned by heart over years of training.'],
    ['Oríkì','Praise poetry for òrìṣà, kings and families.']]},
  steps:[
   {y:1000,t:'Ile-Ife and the Yoruba towns',a:[[4.4,7.6,220]]},
   {y:1400,t:'The Oyo empire carries Ṣàngó’s cult north and west',a:[[3.6,8.6,260]]},
   {y:1800,t:'Carried by enslaved Yoruba to Cuba, Brazil and Trinidad',a:[[-80.5,22.6,260],[-38.9,-12.6,260],[-61.3,10.5,60]]},
   {y:1970,t:'Òrìṣà communities in the United States, such as Oyotunji village in South Carolina',a:[[-80.7,32.6,90],[-74,40.7,120]]}]},
 {id:'eaf',g:'indigenous',name:'East African traditions',color:'#B07A3A',origin:[37,3],
  intro:'The traditions of Nilotic and Cushitic peoples such as the Oromo, Maasai, Nuer and Dinka, including the Oromo sky god Waaqa.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'Older than any record; most written accounts begin with travellers and missionaries.'}],
  steps:[{y:-3500,t:'The Horn of Africa and the Nile and Rift lands',a:[[37,4,900],[30,8,600]]}]},
 {id:'maa',g:'indigenous',parent:'eaf',name:'Maasai religion',color:'#8C3B3B',origin:[36.5,-2.5],
  intro:'The religion of the Maasai of the Rift Valley in Kenya and Tanzania. Enkai (Engai) is God, who gave cattle to the Maasai; prayers rise to Enkai through the day, from elders, women and children. The oloiboni, a hereditary ritual expert and prophet, divines and blesses; life moves through age-sets, from boyhood to warriorhood to eldership, each marked by ceremony.',
  rows:[
   {w:'In the Rift Valley',d:'by the 17th–18th century',kind:'theoretical',t:'Maasai oral history and linguistics place their move south into the Rift between the 15th and 18th centuries.'},
   {w:'The great laibon',d:'19th century',kind:'documented',t:'Mbatiany and his sons Lenana and Senteu, whose rivalry divided the Maasai as the British and Germans arrived.'}],
  thick:{
   beings:[
    ['Enkai (Engai)','God, who is both one and two: the black (kind, rain-giving) and the red (angry).'],
    ['The ancestors','Remembered through the age-sets and the clans.']],
   practice:[
    ['Oloiboni (laibon)','Ritual expert and prophet who divines with stones from a gourd and gives protective medicines.'],
    ['Age-sets','Each generation of men is initiated together and passes through the grades as a body.'],
    ['Eunoto','The ceremony in which warriors become junior elders.'],
    ['Prayer and blessing','Elders bless with milk and grass; women pray together for children and rain.']],
   places:[
    ['Ol Doinyo Lengai',35.91,-2.76,'The “Mountain of God”, an active volcano in Tanzania.'],
    ['Ngong Hills',36.63,-1.4,'Where Mbatiany is remembered to have lived.']],
   texts:[
    ['Oral tradition','Prayers, songs and the histories of the age-sets.']]},
  steps:[
   {y:1700,t:'The Rift Valley of Kenya and Tanzania',a:[[36.3,-2.2,320]]}]},
 {id:'oro',g:'indigenous',parent:'eaf',name:'Oromo religion (Waaqeffanna)',color:'#2E7D8C',origin:[39.5,8.5],
  intro:'The religion of the Oromo of Ethiopia and Kenya, now often called Waaqeffanna. Waaqa, the one God of the sky, created all things; the ayyaana are his presence in each being and day. Society was ordered by the Gadaa system, in which age-grades take power for eight years each; the qaalluu, hereditary ritual leaders, bless the Gadaa and keep the peace of Waaqa (nagaa). Most Oromo today are Muslim or Christian, and Waaqeffanna has revived since the 1990s.',
  rows:[
   {w:'The Oromo expansion',d:'from the 1520s',kind:'documented',t:'The Oromo spread north and east from the southern highlands; the monk Bahrey described them and their Gadaa in 1593.'},
   {w:'Gadaa recognised',d:'2016',kind:'documented',t:'UNESCO listed the Gadaa system as intangible cultural heritage.'},
   {w:'Irreecha in public',d:'since the 1990s',kind:'documented',t:'The thanksgiving at Lake Harsadi at Bishoftu draws very large crowds each year.'}],
  thick:{
   beings:[
    ['Waaqa','The one God of the sky, creator, just and merciful.'],
    ['Ayyaana','Spirits or aspects of Waaqa in people, things and days.'],
    ['Lafa','The earth, Waaqa’s partner in some prayers.']],
   practice:[
    ['Gadaa','Age-grade government: each grade rules for eight years, then hands over power in a ceremony.'],
    ['Qaalluu','Ritual leaders who bless, judge and keep the law of Waaqa; the Abbaa Muudaa received pilgrims from all Oromo lands.'],
    ['Irreecha','Thanksgiving with fresh grass and flowers at lakes and on mountains, after the rains and in spring.'],
    ['The odaa','A great sycamore fig under which the Gadaa assembly meets.']],
   places:[
    ['Hora Harsadi (Bishoftu)',38.98,8.75,'Lake where Irreecha is held each autumn.']],
   texts:[
    ['Oral tradition','Prayers, the laws of the Gadaa (seera) and genealogies.']]},
  steps:[
   {y:1400,t:'The southern Ethiopian highlands',a:[[39.3,6,250]]},
   {y:1600,t:'Across central, western and eastern Ethiopia and northern Kenya',a:[[38.5,8.3,550]]}]},
 {id:'ban',g:'indigenous',name:'Bantu traditions',color:'#A0703A',origin:[11,5],
  intro:'The religions of the Bantu-speaking peoples of central, eastern and southern Africa: a creator god, ancestors, spirit mediums and healers.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'They spread with the Bantu languages from the Cameroon region from about 1000 BCE. Great Zimbabwe (13th–15th century) is a major ritual site.'}],
  steps:[
   {y:-1500,t:'The Cameroon highlands',a:[[11,5,500]]},
   {y:-500,t:'The Congo basin and the Great Lakes',a:[[22,-3,1200],[31,-1,500]]},
   {y:300,t:'Southern Africa',a:[[30,-16,900],[29,-26,500]]}]},
 {id:'kon',g:'indigenous',parent:'ban',name:'Kongo religion',color:'#6E4B8B',origin:[14.24,-6.27],
  intro:'The religion of the BaKongo of the lower Congo river, in today’s Angola and the two Congos. Nzambi a Mpungu is the high God; the living deal more often with the bakulu, the ancestors, the bisimbi, spirits of water and land, and the power held in minkisi, sacred objects made and worked by ritual experts, the banganga. From 1491 Kongo’s kings were Catholic, and Kongo Christianity and Kongo religion grew together. Through the Atlantic slave trade Kongo ways reached Cuba, Haiti and Brazil.',
  rows:[
   {w:'The king of Kongo baptised',d:'1491',kind:'documented',t:'Nzinga a Nkuwu was baptised as João I, after Portuguese ships reached the Congo in 1483.'},
   {w:'The Antonian movement',d:'1704–1706',kind:'documented',t:'Kimpa Vita taught that St Anthony spoke through her and called for the ruined capital to be restored; she was burned in 1706.'},
   {w:'The Kongo cosmogram',d:'20th-century reading',kind:'theoretical',t:'A cross in a circle (dikenga, yowa) read as the sun’s path and the border (kalunga) between the living and the dead. This reading, by Kongo scholar Fu-Kiau and art historian Robert Farris Thompson, is influential and also debated.'}],
  thick:{
   beings:[
    ['Nzambi a Mpungu','The high God, creator of all.'],
    ['Bakulu','The ancestors, who live in the land of the dead beneath the water (kalunga) and watch over the clan.'],
    ['Bisimbi','Spirits of springs, rivers, rocks and forests, who guard the land.'],
    ['Minkisi','Sacred objects that hold a spirit’s power, made and activated by a nganga; the nail-studded nkisi nkondi seals oaths and hunts wrongdoers.']],
   practice:[
    ['Banganga','Ritual experts who heal, divine and make minkisi.'],
    ['Graves','Graves decorated with broken pottery and objects of the dead, a practice also found in the American South.'],
    ['Kindoki','Belief in harmful spiritual power, and rites to undo it.']],
   places:[
    ['Mbanza Kongo',14.24,-6.27,'Capital of the kingdom, called São Salvador from the 16th century; a World Heritage Site since 2017.'],
    ['Nkamba',14.73,-5.25,'Where Simon Kimbangu began healing in 1921; now the holy city of the Kimbanguist church.'],
    ['Matanzas, Cuba',-81.58,23.04,'A centre of Palo, the Cuban religion built from Kongo ways.']],
   texts:[
    ['Oral tradition','Proverbs, clan histories and the knowledge of the banganga.'],
    ['Letters of Afonso I','Letters the king wrote to Portugal in the 1510s–1540s, kept in Portuguese archives.']]},
  steps:[
   {y:1400,t:'The kingdom of Kongo on the lower Congo',a:[[14.5,-5.8,330]]},
   {y:1800,t:'Kongo ways in Cuba (Palo) and Haiti (the Petwo rites of Vodou)',a:[[-81.6,23,150],[-72.5,18.8,110]]}]},
 {id:'sho',g:'indigenous',parent:'ban',name:'Shona religion',color:'#8C6A2A',origin:[30.93,-20.27],
  intro:'The religion of the Shona of Zimbabwe. Mwari, the high God, speaks at shrines in the Matobo Hills. Closer to daily life are the ancestors (vadzimu), and the mhondoro, spirits of past chiefs who guard the land and speak through mediums. Ceremonies of song, mbira music and beer call the spirits among the living.',
  rows:[
   {w:'Great Zimbabwe',d:'c. 1100–1450',kind:'conventional',t:'The stone city is dated by archaeology. Its carved soapstone birds and enclosures suggest a religious role for its kings, but what its people believed is inferred.'},
   {w:'The spirit mediums lead a rising',d:'1896–97',kind:'documented',t:'Mediums of the mhondoro Nehanda and Kaguvi helped lead the First Chimurenga against British rule; both were hanged in 1898.'}],
  thick:{
   beings:[
    ['Mwari','The high God, creator and giver of rain, approached through the oracle shrines of the Matobo Hills.'],
    ['Vadzimu','The family ancestors, who protect their descendants and must be honoured.'],
    ['Mhondoro','“Lions”: spirits of founding chiefs who own the land and bring rain, speaking through chosen mediums (svikiro).'],
    ['Ngozi','Restless avenging spirits of those wronged, who must be appeased.']],
   practice:[
    ['Bira','All-night ceremony with mbira music and dance in which ancestors possess their mediums.'],
    ['N’anga','Healers and diviners who find the spiritual causes of illness and misfortune.'],
    ['Rain rites','Requests to the mhondoro and to Mwari for rain at the start of the season.']],
   places:[
    ['Great Zimbabwe',30.93,-20.27,'The stone city of the Shona kings, now a national symbol and World Heritage Site.'],
    ['Matonjeni (Matobo Hills)',28.5,-20.55,'Shrines where the voice of Mwari speaks from the rocks.'],
    ['Mazowe valley',31.1,-17.2,'Country of the Nehanda medium in the 1896 rising.']],
   texts:[
    ['Oral tradition','Praise poetry, clan histories and the words of the spirits through mediums.']]},
  steps:[
   {y:1100,t:'Great Zimbabwe and the plateau',a:[[30.9,-20,250]]},
   {y:1450,t:'The Mutapa kingdom in the north',a:[[31.2,-17,300]]},
   {y:1896,t:'The mediums lead the First Chimurenga',a:[]}]},
 {id:'zul',g:'indigenous',parent:'ban',name:'Zulu religion',color:'#6E4B8C',origin:[31.3,-28.3],
  intro:'The religion of the Zulu of South Africa. uNkulunkulu, the first ancestor, made people, and the Lord of the Sky sends lightning. Daily religion turns on the amadlozi, the ancestors, who are honoured with offerings and the slaughter of cattle and speak through dreams and through the izangoma, diviners they have called.',
  rows:[
   {w:'Beginning',d:'No known beginning',kind:'unknown',t:'Nguni-speaking peoples lived in this region for centuries before the Zulu kingdom formed around 1816–1820.'},
   {w:'First full record',d:'1868–70',kind:'documented',t:'Henry Callaway published The Religious System of the Amazulu, Zulu speakers’ own accounts with translation. Whether uNkulunkulu was a supreme God before missionaries came is debated.'}],
  thick:{
   beings:[
    ['uNkulunkulu','“The very old one”, the first ancestor who came from the reeds and brought forth people and cattle.'],
    ['iNkosi yeZulu','The Lord of the Sky, whose anger is lightning.'],
    ['Amadlozi','The ancestors, present in the homestead and its cattle, who must be honoured and consulted.'],
    ['Nomkhubulwane','The princess of the sky, goddess of rain and fertility, honoured by girls and women.']],
   practice:[
    ['Ukuthwasa','The calling of a sangoma: an illness from the ancestors, followed by long training.'],
    ['Offerings','Beer and slaughtered cattle or goats for the ancestors at weddings, births and crises, at the umsamo, the back of the hut.'],
    ['Umkhosi','First-fruits festivals once led by the king; the Reed Dance (Umkhosi woMhlanga) was revived in the 1980s.']],
   places:[
    ['eMakhosini',31.23,-28.33,'The valley of the kings, burial place of Zulu rulers.'],
    ['Ekuphakameni',30.95,-29.68,'Isaiah Shembe’s holy village at Inanda, founded about 1910.'],
    ['Nhlangakazi',30.63,-29.38,'Holy mountain of the Nazaretha church, climbed by pilgrims each January.']],
   texts:[
    ['Izibongo','Praise poems for kings, clans and ancestors.'],
    ['Callaway’s records','Zulu speakers’ own words on their religion, written down in the 1860s.']]},
  steps:[
   {y:1500,t:'Nguni chiefdoms between the Drakensberg and the sea',a:[[31,-28.5,250]]},
   {y:1820,t:'The Zulu kingdom',a:[[31.3,-28,300]]},
   {y:1910,t:'The Nazaretha church joins Zulu tradition and Christianity',a:[[30.95,-29.68,80]]}]},
 {id:'san',g:'indigenous',name:'San and Khoe traditions',color:'#C49A6C',origin:[22,-24],
  intro:'The traditions of the San and Khoe peoples of southern Africa, known for healing trance dances and a vast heritage of rock art.',
  rows:[{w:'Beginning',d:'Among the oldest known',kind:'unknown',t:'Rock art in southern Africa goes back tens of thousands of years. Its link to later San beliefs is a reasoned theory.'}],
  steps:[{y:-3500,t:'Southern Africa',a:[[22,-24,1000],[18,-30,500]]}]},
 {id:'ama',g:'indigenous',name:'Amazonian and South American traditions',color:'#4C8C5A',origin:[-62,-5],
  intro:'The traditions of the peoples of the Amazon, the Gran Chaco and the far south, many of them shamanic, many still practised.',
  rows:[{w:'Beginning',d:'No known beginning',kind:'unknown',t:'Older than any record. Most written accounts begin with missionaries and travellers.'}],
  steps:[{y:-3500,t:'The Amazon and the southern lowlands',a:[[-62,-5,1500],[-56,4,500],[-60,-24,800],[-69,-42,700]]}]},
 {id:'gua',g:'indigenous',parent:'ama',name:'Guaraní and Tupi religion',color:'#5E8C31',origin:[-55.5,-25.5],
  intro:'The religion of the Tupi-Guaraní peoples of Paraguay, southern Brazil, Bolivia and Argentina, and once of the Brazilian coast. Ñande Ru, Our Father, made the world; the soul is a word that comes from the gods. Prophet-shamans, the karaí, sang and danced to lighten their bodies and led whole peoples in search of yvy marã’eỹ, the Land without Evil, where no one dies. Prayer-houses (opy) still gather the Mbyá and Kaiowá to sing each night.',
  rows:[
   {w:'Migrations of the prophets',d:'16th century',kind:'documented',t:'European chroniclers describe Tupi peoples moving great distances behind karaí who promised a land without death.'},
   {w:'The Jesuit missions',d:'1609–1767',kind:'documented',t:'Jesuits gathered Guaraní into some thirty mission towns (reducciones) until the order was expelled; Guaraní words such as Tupã were used for the Christian God.'},
   {w:'Recorded from Guaraní',d:'1914',kind:'documented',t:'Curt Nimuendajú published the Apapocúva Guaraní account of the world’s making and coming end.'}],
  thick:{
   beings:[
    ['Ñande Ru (Ñanderuvusu)','Our Great Father, creator, who will one day end this world.'],
    ['Tupã','The thunder, a powerful being; later the Guaraní name for the Christian God.'],
    ['Ñande Sy','Our Mother.'],
    ['The twins Kuarahy and Jasy','Sun and Moon, culture heroes of the Guaraní stories.']],
   practice:[
    ['The karaí or ñanderu','Prophet-shamans and prayer leaders.'],
    ['The opy','The prayer house where people sing and dance through the night.'],
    ['Soul-names','A child’s name is revealed by the shaman as the soul’s word from the gods.'],
    ['Seeking the Land without Evil','Migrations and fasts to become light enough to reach it.']],
   places:[
    ['The Paraná and Paraguay rivers',-55.5,-25.5,'Heartland of the Guaraní.'],
    ['São Miguel das Missões',-54.55,-28.55,'Ruins of a Jesuit-Guaraní mission town, a World Heritage Site.']],
   texts:[
    ['Oral tradition','Sacred songs and the Ayvu Rapyta, “foundation of the word”, of the Mbyá, written down in the 1940s.']]},
  steps:[
   {y:1000,t:'Tupi-Guaraní peoples of the Paraná basin and the Brazilian coast',a:[[-55,-25,450],[-42,-15,600]]},
   {y:1610,t:'The Jesuit mission towns, until 1767',a:[[-55.5,-27.5,220,1767]]},
   {y:1800,t:'Guaraní communities in Paraguay, Brazil, Argentina and Bolivia',a:[[-56,-24.5,400]]}]},
 {id:'mpu',g:'indigenous',parent:'ama',name:'Mapuche religion',color:'#3F7F6E',origin:[-72.6,-38.7],
  intro:'The religion of the Mapuche, “people of the land”, of Wallmapu, their homeland on both sides of the southern Andes. Ngenechen, ruler of people, is prayed to with the ancestors and the forces of land and sky. The machi, most often women, heal with the kultrun drum and climb the carved rewe in trance; whole communities gather for the ngillatun, prayer for life and plenty.',
  rows:[
   {w:'Unconquered frontier',d:'1598–1641',kind:'documented',t:'After the battle of Curalaba (1598) the Spanish fell back to the Biobío river, and the Parliament of Quilín (1641) recognised Mapuche lands to the south.'},
   {w:'First accounts of the machi',d:'17th century',kind:'documented',t:'Jesuit missionaries and the soldier Francisco Núñez de Pineda, a captive in 1629, describe machi and their rites.'},
   {w:'Lands taken',d:'1861–1885',kind:'documented',t:'Chile’s “Pacification of Araucanía” and Argentina’s Conquest of the Desert took most Mapuche land.'},
   {w:'Ngenechen',d:'debated',kind:'theoretical',t:'Some scholars think a single high god became more central through contact with Christianity; others see it as old. Mapuche speakers also name him in four aspects, old and young, man and woman.'}],
  thick:{
   beings:[
    ['Ngenechen (Ngünechen)','Ruler of people, the high power, prayed to in the ngillatun.'],
    ['Pillan','Powerful spirits of ancestors, volcanoes and thunder.'],
    ['Ngen','Owner-spirits of forests, waters and stones, whose leave must be asked.'],
    ['Kai Kai and Tren Tren','Serpents of the sea and the hills, whose battle in the great flood is a central story.'],
    ['Wekufe','Harmful forces that cause illness.']],
   practice:[
    ['The machi','Healer and spiritual guide, called by dreams or illness; most machi today are women.'],
    ['Rewe','A carved stepped trunk at the machi’s house, her ladder to the upper world.'],
    ['Kultrun','The machi’s drum, its skin painted with the four directions and the world.'],
    ['Ngillatun','Community prayer and sacrifice over several days for life, rain and harvest.'],
    ['We Tripantu','The new year at the June solstice.']],
   places:[
    ['Wallmapu',-72.6,-38.7,'The Mapuche homeland, Araucanía and beyond.'],
    ['Villarrica (Rukapillan) volcano',-71.94,-39.42,'“House of the Pillan”, a sacred mountain.'],
    ['Lake Budi',-73.3,-38.85,'Coastal Lafkenche communities where ngillatun is held.']],
   texts:[
    ['Oral tradition','Prayers, the epew (stories) and the machi’s songs, in Mapudungun.'],
    ['Lonco Pascual Coña’s testimony','A Mapuche elder’s account of his people’s life and rites, published in 1930.']]},
  steps:[
   {y:1500,t:'Wallmapu, south of the Biobío and across the Andes',a:[[-72,-38.5,350]]},
   {y:1885,t:'Communities on reduced lands in Chile and Argentina',a:[[-72.6,-38.7,220]]}]},
];
