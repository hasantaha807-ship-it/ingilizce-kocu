// Liman hikâyeleri (B2). Her hikâye durağın dilbilgisi konusunu bolca kullanır.
// [kelime] hedef kelime, [biçim|sözlük biçimi]. Doğru şık her zaman options[0].
export const stories = {
  rihtim: {
    title: 'A New Semester by the Sea',
    text: [
      "Elif has lived in Porto for five months now, but she has never seen the city from this side before. This morning she took the metro to Matosinhos, where the old fishing town meets one of the busiest ports in Portugal. She has just started an internship at a shipping company, and today is her first day.",
      "From the [dock], she watched a huge [vessel] slowly enter the [harbour]. Its [cargo] of containers rose like a wall of colourful boxes. A member of the [crew] waved at her from the deck, and she waved back, laughing. Further along the [shore], a small fishing boat dropped its [anchor] near the rocks.",
      "\"Have you ever been inside a port like this?\" asked Rui, the supervisor who met her at the gate. Elif shook her head. \"Never. I grew up in Sakarya, so I've seen plenty of rivers, but nothing like this.\" Rui smiled. \"Don't worry. Most interns have felt lost in their first week. You'll [settle] in quickly.\"",
      "Before they went inside, she caught a [glimpse] of the Atlantic between two cranes. The light on the water was [breathtaking]. Elif took a photo and sent it to her mother with a short message: \"I've found my new favourite place.\"",
    ],
    q: 'Elif bugün Matosinhos\'a neden gitti?',
    options: ['Bir nakliye şirketinde staja başlamak için', 'Balık pazarında alışveriş yapmak için', 'Bir gemiyle Lizbon\'a gitmek için'],
  },
  ofis: {
    title: 'Everything Is Tracked',
    text: [
      "The logistics office is on the third floor of a glass building, and from every window the port can be seen. On her first morning, Elif was given a laptop, a security card and a list of tasks. She was [assigned|assign] to a small team that [handles|handle] shipments to Brazil.",
      "\"Every container is checked twice,\" her [supervisor] explained. \"First it is scanned at the gate, then it is weighed before it is loaded. If anything is missing, the [shipment] can't leave.\" Elif was surprised by how [efficient] the system was. Thousands of boxes were moved every day, and each one could be [tracked|track] online.",
      "In the afternoon, a problem was discovered. An [invoice] for forty tonnes of cork had been sent to the wrong client, and the [delivery] was supposed to happen the next morning. The [deadline] could not be changed, because the ship was going to leave at six.",
      "Elif was asked to call the [warehouse]. Her Portuguese was still basic, so the conversation was held in English. After an hour, the documents were corrected, the cargo was found, and a new invoice was signed. \"Not bad for day one,\" Rui said. Elif felt that, for the first time, her work had actually been noticed.",
    ],
    q: 'Öğleden sonra ne sorun çıktı?',
    options: ['Bir fatura yanlış müşteriye gönderilmişti', 'Gemi erken kalkmıştı', 'Depo yanmıştı'],
  },
  balik: {
    title: 'The Art of Haggling',
    text: [
      "On Saturday, Sofia, a colleague from the office, suggested visiting the fish market in Matosinhos. \"You can't say you live here without trying the grilled sardines,\" she said. Elif agreed to meet her at seven, although she usually avoids getting up early at weekends.",
      "The market was already [bustling] when they arrived. Every [stall] was covered with ice and silver fish, and the [scent] of the sea was everywhere. An old [fisherman] told them that the [auction] had finished at five, so most of the morning's [catch] was already sold.",
      "Elif wanted to buy some sea bass, so she tried to [haggle] with a [vendor] the way people do at the bazaar in Turkey. The woman stopped smiling. \"Here we don't haggle, menina,\" she said. Elif apologised and promised to remember that rule. But then the woman laughed, refused to take her money for the lemons, and [insisted|insist] on giving her an extra fish.",
      "\"She's always this [generous],\" Sofia whispered. \"She just enjoys teasing new people.\" They spent the rest of the morning walking along the beach and planning to cook together. Elif kept thinking about the lemons. Sometimes, she decided, it is better to stop bargaining and just say thank you.",
    ],
    q: 'Elif pazarlık yapmaya çalışınca ne oldu?',
    options: ['Satıcı burada pazarlık yapılmadığını söyledi', 'Satıcı fiyatı iki katına çıkardı', 'Pazar kapandı'],
  },
  feribot: {
    title: 'Crossing the River',
    text: [
      "On Friday, the team planned a dinner on the other side of the Douro. \"If the weather is good, we will take the small [ferry],\" Rui said. \"If it rains, we'll just walk across the bridge.\" The [forecast] said there would be strong wind in the evening, but nobody wanted to [cancel] the plan.",
      "At the pier, the [departure] board showed a twenty-minute delay because of the [tide]. When they finally [boarded|board], the water was [rough], and the little boat moved from side to side. Elif held the rail on the [deck] and tried not to look down.",
      "\"Are you feeling [seasick]?\" Sofia asked. \"A bit,\" Elif admitted. \"If I were you, I would look at the horizon,\" Sofia said. \"It works every time.\" Elif tried it, and slowly her stomach felt better.",
      "\"If I lived here forever, I would take this [crossing] every day,\" she said when the lights of the wine cellars appeared. \"You say that now,\" Rui laughed. \"If you had to do it in January, you would change your mind.\" Elif smiled. Even in January, she thought, she wouldn't mind. Unless the river is frozen, a ten-minute trip like this is worth any amount of wind.",
    ],
    q: 'Sofia, Elif\'i deniz tutunca ne önerdi?',
    options: ['Ufka bakmasını', 'Bir ilaç içmesini', 'Gemiden inmesini'],
  },
  fener: {
    title: 'The Keeper\'s Story',
    text: [
      "One Sunday, Elif visited the old [lighthouse] at Leça. The guide, a retired sailor called Senhor Costa, told the group a story his grandfather had told him many years before.",
      "In the winter of 1892, a storm hit the [coastline]. It had been raining for three days, and the waves were crashing against the [cliff] below the tower. That night, the keeper saw a ship that had lost its way in the fog. Its captain had not seen the light, because the fog was too thick.",
      "By the time the keeper reached the beach, the ship had already hit the rocks. The crew had to [abandon] the vessel, and fishermen from the village came out in their tiny boats to [rescue] them. Twelve men [survived|survive]. The [wreck], according to Senhor Costa, still lies under the water a few hundred metres from the shore.",
      "Since then, a [legend] has been told in the village: on stormy nights, people say, you can still see a lantern moving along the rocks. Elif laughed, but as the sun went down and the wind grew colder, she [gradually] stopped laughing. Standing in such a [remote] place, she understood why the story had survived for more than a century.",
    ],
    q: 'Gemi neden kayalara çarptı?',
    options: ['Kaptan sis yüzünden feneri görememişti', 'Fener kapalıydı', 'Mürettebat uyuyordu'],
  },
  tersane: {
    title: 'The Ship That Was Built Twice',
    text: [
      "The company sent Elif to visit a [shipyard], which repairs some of the vessels that use the port. Her guide was Ana, an engineer whose father had also worked there. \"This is the dock where the biggest ships are repaired,\" she said, pointing at a vessel that looked like a building lying on its side.",
      "A giant [crane], which could lift two hundred tonnes, was moving steel plates towards the [hull]. Everyone wore safety [equipment], and the noise was incredible. \"The ship you are looking at is forty years old,\" Ana explained. \"Salt water causes [rust], so regular [maintenance] is the only thing that keeps it alive.\"",
      "Elif met Tiago, a young [apprentice] who had started at sixteen. The man who was training him was one of the most [skilled] welders in the north. \"He's the person whose work everyone checks first,\" Tiago said proudly.",
      "Before a ship leaves, experts [inspect] every part that has been changed. \"In the end,\" Ana said, \"half of this ship is new. Some people say it's the same ship; others say it's a different one.\" Elif thought about the question all the way back to the office. A ship that is rebuilt piece by piece, but stays [durable] for decades: was it still the same ship? It sounded like a question for a philosophy channel.",
    ],
    q: 'Ana\'ya göre geminin hayatta kalmasının tek yolu ne?',
    options: ['Düzenli bakım', 'Yeni boya', 'Daha az yük taşımak'],
  },
  gumruk: {
    title: 'What the Officer Said',
    text: [
      "On Wednesday, Elif went with Rui to the [customs] office, because a container of electronics had been stopped for [inspection]. The officer, a tall woman with very short hair, said that some documents were missing.",
      "Rui asked her which documents she needed. She told him that the company had to [declare] the exact value of every item and show a [permit] for the batteries. She explained that a new [regulation] had come into force in January, and that all companies had to [comply] with it.",
      "Elif asked whether the goods would be [seized|seize]. The officer smiled and said that they wouldn't, but that the company might have to pay a [fine]. She added that last month they had found a man who was trying to [smuggle] phones inside boxes of shoes.",
      "On the way back, Rui told Elif that customs officers have enormous [authority]. \"If they say a container stays, it stays,\" he said. That evening, Elif's mother called and asked her what she had done at work. Elif said that she had spent the day learning how to talk to the most powerful person in the port.",
    ],
    q: 'Memur, şirketin ne yapması gerektiğini söyledi?',
    options: ['Her ürünün değerini beyan edip piller için izin belgesi göstermesini', 'Konteyneri geri göndermesini', 'Yeni bir müdür atamasını'],
  },
  veda: {
    title: 'If I Hadn\'t Come',
    text: [
      "On her last evening in Porto, Elif's colleagues organised a [farewell] dinner on the beach in Matosinhos. Rui gave a short speech. \"If you hadn't fixed that invoice on your first day,\" he joked, \"we would have sent forty tonnes of cork to the wrong country.\"",
      "Everyone laughed, but Elif felt a strange, [bittersweet] pain. The year had been [overwhelming] at times: the language, the paperwork, the long days at the port. Still, she didn't [regret] a single moment. \"I wish I had come here earlier,\" she told Sofia. \"Had I known how much I would love it, I would have applied in my first year.\"",
      "Sofia [embraced|embrace] her. \"I'd rather you didn't cry,\" she said, crying herself. \"Just [promise] me you'll come back.\" Elif promised. She also promised to invite everyone to Sakarya, although she wasn't sure how she would explain the Turkish bus system to them.",
      "The next morning, as the train left São Bento, she [waved|wave] at the city until it disappeared. She felt deeply [grateful]. It had been the most [memorable] year of her life, and she knew she would [cherish] it forever. If she hadn't taken that first train with two heavy suitcases, none of it would have happened.",
    ],
    q: 'Elif, Sofia\'ya neye pişman olduğunu söyledi?',
    options: ['Porto\'ya daha erken gelmediğine', 'Portekizce öğrenmediğine', 'Stajı kabul ettiğine'],
  },
}
