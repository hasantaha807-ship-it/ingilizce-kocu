// Şehir merkezi hikâyeleri (B1–B2). Doğru şık her zaman options[0].
export const stories = {
  istasyon: {
    title: 'Welcome to Porto',
    text: [
      "The [journey] from Istanbul was longer than Elif had expected. Her flight to Lisbon was fine, but the train to Porto had a two-hour [delay]. When she finally [arrived|arrive] at São Bento station, it was almost midnight and she was completely [exhausted].",
      "She stood on the platform with two heavy suitcases and a backpack. All her [luggage] felt like it weighed a ton. She looked at the [schedule] on the wall, but the local trains had already stopped running for the night.",
      "[Apparently], she was not the only lost student. A tall girl with a guitar case [approached|approach] her. \"Are you here for Erasmus too? I'm Marta, from Spain. Do you know which [direction] the university residence is?\" Elif laughed. \"I was going to ask you the same question.\"",
      "In the end they shared a taxi. Looking at the lights of the old city from the window, Elif suddenly felt calm. Six months in a new country was a huge [opportunity], and it had just begun.",
    ],
    q: 'Elif neden çok yorgundu?',
    options: ['Uzun yolculuk ve tren gecikmesi yüzünden', 'Gece boyunca ders çalıştığı için', 'Bavulunu kaybettiği için'],
  },
  ev: {
    title: 'A Room with a View',
    text: [
      "The university residence was full, so Elif had to find private [accommodation]. After a week of searching online, she found a small room near the river. The photos looked good and, more importantly, the room was still [available].",
      "The [landlord], Mr. Costa, was a friendly old man who spoke a little English. He showed her the flat: three bedrooms, a tiny kitchen and a balcony with a view of the bridge. \"It is fully [furnished],\" he said proudly, pointing at a very old sofa.",
      "The [rent] was 380 euros a month, and the [bills] for water and electricity were included. Before she could move in, however, she had to pay a [deposit] of one month's rent and sign a [contract] for six months. Elif read every line carefully, using a translation app for the difficult words.",
      "Her new [flatmate], Luca, was an engineering student from Milan. On the first evening he wrote a list on the fridge. \"Each person is [responsible] for one room every week,\" he explained. \"Trust me, it's the only way to stay friends.\"",
    ],
    q: 'Faturalar konusunda ne doğru?',
    options: ['Su ve elektrik kiraya dahil', 'Faturaları ev sahibi ayrıca istiyor', 'Faturaları Luca ödüyor'],
  },
  banka: {
    title: 'Paperwork',
    text: [
      "To receive her Erasmus grant, Elif needed a local bank [account]. She thought it would take ten minutes. She was wrong.",
      "\"You can [apply] online,\" the bank clerk told her, \"but for international students we [require|require] some extra [documents|document].\" She needed her passport as proof of [identity], a letter from the university and the rental contract. Elif had left the contract at home, so she had to come back the next day.",
      "On her second visit everything went smoothly. Two days later she received an email: her application had been [approved|approve]. The card was free for students, but there was a small [fee] for using other banks' cash machines.",
      "That evening her parents [transferred|transfer] the money for her first month. Elif opened the banking app, typed the code to [confirm] her login and checked her [balance] three times, just to be sure. Then she bought herself a pastel de nata to celebrate.",
    ],
    q: 'Elif bankaya neden ikinci kez gitmek zorunda kaldı?',
    options: ['Kira sözleşmesini evde unuttuğu için', 'Pasaportunu kaybettiği için', 'Banka kapalı olduğu için'],
  },
  saglik: {
    title: 'Under the Weather',
    text: [
      "In November the rain in Porto seemed to never stop, and one morning Elif woke up with a sore throat and a headache. By the afternoon she also had a high [temperature]. She decided it was time to see a doctor.",
      "Luckily, her European health [insurance] card was valid in Portugal. She called the health centre and got an [appointment] for the same evening. The doctor, a young woman with kind eyes, asked about her [symptoms|symptom] and listened to her chest.",
      "\"Don't worry, it's nothing [serious],\" she said. \"It's a [mild] infection. I'll give you a [prescription] for some antibiotics.\" She also [advised|advise] Elif to stay at home for three days, drink lots of water and sleep as much as possible.",
      "The [pharmacy] on the corner was still open. Luca made her a bowl of soup, and Marta sent her funny videos all evening. By the weekend Elif had [recovered|recover] completely, and she realised that she was no longer alone in this city.",
    ],
    q: 'Doktor Elif’e ne tavsiye etti?',
    options: ['Üç gün evde kalıp dinlenmesini', 'Hemen hastaneye yatmasını', 'Spor yapmaya devam etmesini'],
  },
  pazar: {
    title: 'Saturday at the Market',
    text: [
      "Eating out every day was too expensive, so Elif and her flatmates made a plan: they would cook together on Sundays. Their [budget] was twenty euros for the whole week, which meant that the supermarket was not always the best choice.",
      "On Saturday morning they went to the Bolhão market, where [local] farmers sell their products. Everything looked [fresh]: fish that had been in the sea a few hours before, bright tomatoes, bread that was still warm. Luca insisted on checking the [quality] of every lemon.",
      "Elif wanted to make Turkish lentil soup, so she needed a few special [ingredients|ingredient]. An old [vendor] did not have red lentils, but he sold her a bag of dried peppers for one euro. \"That's a [bargain]!\" Marta said. \"In Madrid you can't even [afford] a coffee for that.\"",
      "Before they left, Elif [purchased|purchase] a small bunch of flowers for the kitchen table. Back home, Luca carefully kept every [receipt] in a box. \"For the spreadsheet,\" he said. Nobody was surprised.",
    ],
    q: 'Evdekilerin haftalık bütçesi ne kadardı?',
    options: ['Yirmi avro', 'Bir avro', 'Yüz avro'],
  },
  muze: {
    title: 'Stories in Stone',
    text: [
      "One rainy Sunday, Elif's class visited a new [exhibition] about the history of Porto. The museum is in a building that was once a prison, and its thick stone walls have been carefully [preserved|preserve].",
      "The first room showed [ancient] objects from the Roman [period]: coins, pieces of pottery and a small statue of a god. The guide [described|describe] how the river had always been the heart of the city. In the fifteenth [century], ships left Porto to explore the world, and this had a [significant] effect on the city's economy.",
      "Elif was most interested in the blue and white tiles called azulejos. According to the guide, the art of making tiles came from the Arab world, and you can still see its [influence] in Portuguese buildings today.",
      "In the last room there was a portrait by a local [artist] from the 1900s. Scientists had recently studied it with X-rays, which [revealed|reveal] a second painting hidden underneath: a young woman reading a letter. Nobody knows who she was. Elif stood in front of it for a long time.",
    ],
    q: 'Röntgen incelemesi neyi ortaya çıkardı?',
    options: ['Tablonun altında gizli ikinci bir resmi', 'Tablonun sahte olduğunu', 'Sanatçının adını'],
  },
  belediye: {
    title: 'A Voice in the City',
    text: [
      "In March, the city council [announced|announce] a meeting about housing, and anyone could attend. Rents in Porto had [increased|increase] by almost thirty percent in two years, and students were among the people who suffered most.",
      "Elif went with Marta. The hall was full: older [citizens|citizen], young families, shop owners and a large group from the international student [community]. The [debate] started politely but soon became heated. Some people blamed tourism, while others said the city simply needed more homes.",
      "A researcher presented the results of a [survey] of two thousand residents. Most of them said that housing was the most important [issue] facing the city. Only a few were worried about traffic.",
      "At the end, the mayor described a new [policy]: the city would build more [public] student residences and try to [reduce] the number of flats used only for tourists. \"It's a start,\" Marta said as they walked home. Elif was surprised: in a foreign city, she had felt like a real part of the conversation.",
    ],
    q: 'Ankete göre şehrin en önemli sorunu neydi?',
    options: ['Barınma (konut)', 'Trafik', 'Hava kirliliği'],
  },
  kongre: {
    title: 'The Final Presentation',
    text: [
      "At the end of the semester, every Erasmus student had to give a short [presentation] at the university's spring conference. Elif's topic was how Porto's housing problem affects students, and she had been preparing for weeks.",
      "She used the [method] her professor had taught her: first a clear question, then [evidence] from the city's survey, and finally her own interviews with forty students. She [argued|argue] that cities should treat student housing as public infrastructure, just like buses or libraries.",
      "When she walked on stage, her hands were shaking. But when she saw the [audience] — Marta and Luca in the front row, smiling — she felt surprisingly [confident]. She spoke clearly, showed her charts and, in her [conclusion], [summarized|summarize] her three main points in one sentence.",
      "Then came the questions. A professor asked a difficult one about costs, and Elif [responded|respond] calmly with numbers from her research. Afterwards, the head of the department shook her hand. \"Thank you for coming,\" he said. \"You have really [contributed|contribute] to our discussion.\" Six months earlier, Elif had been a lost student on a dark platform. Now she felt at home.",
    ],
    q: 'Elif sunumunda hangi görüşü savundu?',
    options: ['Öğrenci yurtları otobüs, kütüphane gibi kamu hizmeti sayılmalı', 'Turistler şehirden yasaklanmalı', 'Öğrenciler şehir dışında yaşamalı'],
  },
}
