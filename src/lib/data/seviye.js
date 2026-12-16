// Seviye testi: 4 beceri, her biri A2 → C1 kademeli.
// Her sorunun doğru şıkkı o[0]; ekranda karıştırılır.
// lv: 0=A2, 1=B1, 2=B2, 3=C1 (kelimede 0..4 frekans bandı)

export const SEVIYELER = ['A1', 'A2', 'B1', 'B2', 'C1']
export const SINAV = new Date(2027, 2, 11).getTime()   // Erasmus dil sınavı

export const bolumler = [
  {
    id: 'vocab', ad: 'Kelime', ikon: '🔤',
    acik: 'İngilizce kelimenin Türkçe anlamını seç. Bilmiyorsan tahmin etme, "Bilmiyorum"a bas; tahminler sonucu bozar.',
    bilmiyorum: true,
    sorular: [
      { lv: 0, q: 'kitchen', o: ['mutfak', 'oturma odası', 'bahçe', 'banyo'] },
      { lv: 0, q: 'forget', o: ['unutmak', 'affetmek', 'kaybetmek', 'beklemek'] },
      { lv: 0, q: 'neighbour', o: ['komşu', 'akraba', 'arkadaş', 'misafir'] },
      { lv: 0, q: 'busy', o: ['meşgul', 'yorgun', 'hızlı', 'kalabalık'] },
      { lv: 1, q: 'borrow', o: ['ödünç almak', 'ödünç vermek', 'satın almak', 'geri vermek'] },
      { lv: 1, q: 'repair', o: ['tamir etmek', 'hazırlamak', 'tekrar etmek', 'yerleştirmek'] },
      { lv: 1, q: 'certain', o: ['emin', 'belirsiz', 'dikkatli', 'ciddi'] },
      { lv: 1, q: 'reduce', o: ['azaltmak', 'artırmak', 'ölçmek', 'ertelemek'] },
      { lv: 2, q: 'reliable', o: ['güvenilir', 'esnek', 'kıskanç', 'ilgili'] },
      { lv: 2, q: 'require', o: ['gerektirmek', 'reddetmek', 'hatırlatmak', 'değiştirmek'] },
      { lv: 2, q: 'achieve', o: ['başarmak', 'kabul etmek', 'kaçınmak', 'tahmin etmek'] },
      { lv: 2, q: 'consider', o: ['göz önünde bulundurmak', 'itiraz etmek', 'karşılaştırmak', 'tüketmek'] },
      { lv: 3, q: 'reluctant', o: ['isteksiz', 'sabırsız', 'kararlı', 'utangaç'] },
      { lv: 3, q: 'thorough', o: ['titiz, kapsamlı', 'yüzeysel', 'aceleci', 'kaba'] },
      { lv: 3, q: 'enhance', o: ['geliştirmek, artırmak', 'engellemek', 'açıklamak', 'yok etmek'] },
      { lv: 3, q: 'outcome', o: ['sonuç', 'gelir', 'çıkış', 'bahane'] },
      { lv: 4, q: 'scrutinize', o: ['dikkatle incelemek', 'eleştirmek', 'ezberlemek', 'görmezden gelmek'] },
      { lv: 4, q: 'ambiguous', o: ['belirsiz, iki anlamlı', 'iddialı', 'kararlı', 'gereksiz'] },
      { lv: 4, q: 'mitigate', o: ['hafifletmek', 'kışkırtmak', 'taklit etmek', 'ertelemek'] },
      { lv: 4, q: 'inevitable', o: ['kaçınılmaz', 'görünmez', 'inanılmaz', 'kabul edilemez'] },
    ],
  },
  {
    id: 'grammar', ad: 'Dilbilgisi', ikon: '🧩',
    acik: 'Boşluğa gelecek doğru seçeneği seç.',
    bilmiyorum: true,
    sorular: [
      { lv: 0, q: 'She ___ to school by bus every day.', o: ['goes', 'go', 'is go', 'going'] },
      { lv: 0, q: 'I ___ my keys yesterday.', o: ['lost', 'lose', 'have lost', 'was lose'] },
      { lv: 0, q: 'There isn\'t ___ milk in the fridge.', o: ['any', 'some', 'many', 'a'] },
      { lv: 1, q: 'I ___ in Sakarya since 2020.', o: ['have lived', 'live', 'am living', 'lived'] },
      { lv: 1, q: 'If it rains tomorrow, we ___ at home.', o: ['will stay', 'would stay', 'stayed', 'are stay'] },
      { lv: 1, q: 'The museum ___ in 1890.', o: ['was built', 'built', 'has build', 'is building'] },
      { lv: 2, q: 'If I ___ more free time, I would learn Japanese.', o: ['had', 'have', 'would have', 'will have'] },
      { lv: 2, q: 'She suggested ___ a taxi to the airport.', o: ['taking', 'to take', 'take', 'to taking'] },
      { lv: 2, q: 'By the time we arrived, the film ___.', o: ['had already started', 'already starts', 'has already started', 'was already start'] },
      { lv: 3, q: 'Not only ___ late, but he also forgot the documents.', o: ['was he', 'he was', 'he is', 'did he'] },
      { lv: 3, q: 'I\'d rather you ___ anyone about this yet.', o: ['didn\'t tell', 'don\'t tell', 'won\'t tell', 'not to tell'] },
      { lv: 3, q: 'Had I known about the strike, I ___ earlier.', o: ['would have left', 'would leave', 'had left', 'will have left'] },
    ],
  },
  {
    id: 'reading', ad: 'Okuma', ikon: '📖',
    acik: 'Metni oku ve soruları cevapla. Metin sorularla birlikte ekranda kalır.',
    bilmiyorum: false,
    sorular: [
      { lv: 0, metin: 'm0', q: 'When does Tom finish work?', o: ['At three', 'At seven', 'On Fridays', 'After the gym'] },
      { lv: 0, metin: 'm0', q: 'Why does Tom take the bus on Fridays?', o: ['His grandmother lives in a village', 'He doesn\'t like driving', 'The café is far from his home', 'The gym is closed on Fridays'] },
      { lv: 1, metin: 'm1', q: 'What is the text mainly about?', o: ['A difficult but valuable experience', 'Problems at an animal shelter', 'The best way to learn Portuguese', 'Choosing a university in Portugal'] },
      { lv: 1, metin: 'm1', q: 'What did Maria expect before she started?', o: ['That the work would be easy', 'That she would make many friends', 'That she would study animals', 'That she would stay for a year'] },
      { lv: 2, metin: 'm2', q: 'According to the text, why might shop owners like car-free zones?', o: ['People stay longer and spend more', 'Their rents become cheaper', 'Deliveries become easier', 'Fewer tourists come to the centre'] },
      { lv: 2, metin: 'm2', q: 'Which problem do critics mention?', o: ['Traffic may move into nearby areas', 'The air may become dirtier', 'Shops may lose their customers', 'Streets may become less safe'] },
      { lv: 3, metin: 'm3', q: 'What is the writer\'s main point?', o: ['Remote work benefits some employees more than others', 'Remote work should be banned', 'Commuting every day is good for health', 'Senior employees dislike working from home'] },
      { lv: 3, metin: 'm3', q: 'Why are some firms reconsidering fully remote work?', o: ['To protect the development of junior staff', 'To control their workers more closely', 'To reduce the cost of offices', 'Because senior staff have asked for it'] },
    ],
    metinler: {
      m0: 'Tom works in a café near the station. He starts at seven in the morning and finishes at three. After work, he usually goes to the gym, but on Fridays he visits his grandmother. She lives in a small village outside the city, so he takes the bus.',
      m1: 'Last summer, Maria decided to spend two months volunteering at an animal shelter in Portugal. She expected the work to be easy, but the days were long and tiring. Still, she says it was the best decision of her life: she improved her Portuguese, made friends from five different countries and finally understood what she wanted to study at university.',
      m2: 'Many cities are now introducing car-free zones in their historic centres. Supporters argue that fewer cars mean cleaner air and safer streets, and some shop owners report higher sales because people tend to stay longer when they walk. Critics, however, point out that elderly and disabled residents may find it harder to reach the centre, and that traffic is often simply pushed into the surrounding neighbourhoods.',
      m3: 'Although remote work was initially celebrated as a liberation from the daily commute, a growing body of research suggests that its benefits are unevenly distributed. Senior employees, who already possess established networks, tend to thrive, whereas newcomers often struggle to acquire the tacit knowledge that is typically absorbed through informal, face-to-face interaction. Consequently, some firms are reconsidering fully remote arrangements, not out of a desire for control, but to safeguard the development of junior staff.',
    },
  },
  {
    id: 'listening', ad: 'Dinleme', ikon: '🎧',
    acik: 'Önce soruyu oku, sonra 🔊 ile dinle. Her kayıt en fazla 2 kez dinlenebilir; metin gösterilmez.',
    bilmiyorum: false,
    sorular: [
      { lv: 0, ses: 'Excuse me, is there a bank near here? Yes, go straight on and turn left at the post office. The bank is next to the supermarket.', q: 'Where is the bank?', o: ['Next to the supermarket', 'Opposite the post office', 'Behind the station', 'Inside the supermarket'] },
      { lv: 0, ses: 'Hi, it\'s Anna. I\'m really sorry, but I can\'t come to dinner tonight because I have to work late. Can we meet on Saturday instead?', q: 'Why can\'t Anna come to dinner?', o: ['She has to work late', 'She is ill', 'She has no money', 'She forgot about it'] },
      { lv: 1, ses: 'Attention please. The train to Lisbon, which was due to leave at ten fifteen, is delayed by approximately forty minutes because of a technical problem. Passengers are advised to wait in the main hall.', q: 'At about what time will the train leave?', o: ['About 10:55', 'At 10:15', 'At 10:40', 'About 11:40'] },
      { lv: 1, ses: 'To be honest, I used to hate cooking. But when I moved into my own flat, I didn\'t have much money, so I started watching videos and trying simple recipes. Now I actually find it quite relaxing.', q: 'How does the speaker feel about cooking now?', o: ['It relaxes her', 'She still hates it', 'It costs too much', 'She only watches videos about it'] },
      { lv: 2, ses: 'Although the new library has been open for only three months, visitor numbers have already exceeded expectations. The council, however, warns that unless additional funding is found, opening hours may have to be reduced next year.', q: 'What might happen next year?', o: ['The library may open for fewer hours', 'The library may close completely', 'Visitor numbers may fall', 'A second library may open'] },
      { lv: 2, ses: 'Honestly, I wasn\'t convinced by the reviews, but my sister insisted we go. The acting was brilliant, although I thought the ending was a bit rushed.', q: 'What was the speaker\'s opinion of the film?', o: ['Great acting, but the ending was weak', 'Bad acting, but a good ending', 'She loved everything about it', 'She left before the ending'] },
      { lv: 3, ses: 'What struck me most about the report wasn\'t the figures themselves, which were more or less what we\'d anticipated, but the fact that nobody seemed willing to take responsibility for them.', q: 'What surprised the speaker?', o: ['Nobody accepted responsibility', 'The figures were unexpected', 'The report was far too long', 'Everyone agreed with the report'] },
      { lv: 3, ses: 'Had the committee consulted local residents earlier, much of the opposition could arguably have been avoided. Instead, the plan was presented as a done deal.', q: 'What does the speaker suggest?', o: ['Earlier consultation might have reduced opposition', 'Residents strongly supported the plan', 'The committee changed the plan after protests', 'The plan was never shown to the public'] },
    ],
  },
]

// Bir becerinin seviyesi: her kademede doğru oranı, şansla bilmeye göre düzeltilir
// (4 şıkta %25 şans), sonra kademeler toplanır → 0..4 arası puan (A1..C1).
export function beceriPuani(bolum, cevaplar) {
  const lvs = [...new Set(bolum.sorular.map(s => s.lv))].sort()
  let sum = 0
  for (const lv of lvs) {
    const idx = bolum.sorular.map((s, i) => [s, i]).filter(([s]) => s.lv === lv).map(([, i]) => i)
    const f = idx.filter(i => cevaplar[i] === true).length / idx.length
    sum += Math.max(0, (f - 0.25) / 0.75)
  }
  return (sum / lvs.length) * 4
}
export function seviyeAdi(p) {
  return p < 0.75 ? 'A1' : p < 1.75 ? 'A2' : p < 2.75 ? 'B1' : p < 3.5 ? 'B2' : 'C1'
}
