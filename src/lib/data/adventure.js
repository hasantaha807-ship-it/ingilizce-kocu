// Her seçim: Elif'in cevabı, sonraki sahne ve sonuç ekranındaki açıklama.
export const scenes = {
  station: {
    place: 'São Bento', icon: '🚂',
    text: 'My blue backpack is on the last train to Braga. The train leaves in three minutes. A guard is locking the gate.',
    line: '“Sorry, the platform is closed. What did you leave on board?”',
    choices: [
      ['A blue backpack. Could you call the conductor?', 'radio', '“On board” trende demek. Çantayı tarif edip görevliye ulaşmasını istedin.'],
      ['My friend is still on the train. Can I call her?', 'call', 'Trende bir arkadaşın olduğunu söyledin. Şimdi telefonu kimin açtığını öğrenmelisin.'],
      ['Actually, I can track my bag on my phone.', 'track', '“Track” konumunu takip etmek demek. Haritada çantanın peşine düştün.'],
    ],
  },
  radio: {
    place: 'Peron 3', icon: '📻',
    text: 'The guard turns up the radio. I hear a strange sound. Meow! The conductor has found two blue bags.',
    line: '“One has a cat inside. The other has a cat on it. Which is yours?”',
    choices: [
      ['The one with a cat on it. My sister drew it.', 'lock', '“On it” çantanın üzerindeki çizimi anlatıyor. Doğru çantayı buldun.'],
      ['The one with a cat inside. Is it hungry?', 'cat', '“Inside” içinde demek. Görevli sana canlı bir kedi getirdi!'],
    ],
  },
  call: {
    place: 'İstasyon kapısı', icon: '📱',
    text: 'I call Mia. A man answers. “Mia left her phone on the train too. I’m the conductor. I can see a blue bag.”',
    line: '“Shall I take it off here or leave it on the train?”',
    choices: [
      ['Take it off, please. I’m by the gate.', 'lock', '“Take it off” burada çantayı trenden indirmek anlamına geliyor.'],
      ['Leave it on. I’ll meet you at the next stop.', 'race', '“Leave it on” diyerek çantayı trende bıraktın. Şimdi trene yetişmen gerek.'],
    ],
  },
  track: {
    place: 'Taksi durağı', icon: '📍',
    text: 'The dot on my phone starts moving. A taxi driver points at the screen. “That train stops at Campanhã first.”',
    line: '“Do you want me to follow the train or get there before it does?”',
    choices: [
      ['Let’s get ahead of it. Take the shortcut!', 'race', '“Get ahead of” öne geçmek demek. Kestirmeden giderek zaman kazandın.'],
      ['Follow it. I want to see where it goes.', 'braga', '“Follow” arkadan takip etmek demek. Trenin önüne geçme fırsatını kaçırdın.'],
    ],
  },
  lock: {
    place: 'Kayıp eşya', icon: '🔐',
    text: 'The conductor brings a blue bag with a cat drawn on it. There’s a tiny lock on the zip. I remember the code: 4, 1, 9.',
    line: '“To prove it’s yours, tell me the code backwards.”',
    choices: [
      ['Four, one, nine.', 'braga', 'Kodu düz söyledin. “Backwards” sondan başa demek.'],
      ['Nine, one, four.', 'secret', '“Backwards” diyerek kodu tersten istedi. 419’u 914 olarak söyledin.'],
    ],
  },
  race: {
    place: 'Campanhã', icon: '🚕',
    text: 'I reach the station just as the train arrives. A woman leans out of a window. She’s holding my bag!',
    line: '“I can drop it or hand it to you. Be quick!”',
    choices: [
      ['Drop it! I’ll catch it!', 'splash', '“Drop it” bırak demek. Çanta havadayken yakalamayı göze aldın.'],
      ['Hand it to me, please. There’s a laptop inside!', 'secret', '“Hand it to me” elden vermesini istemenin güvenli bir yolu.'],
    ],
  },
}

export const endings = {
  secret: { icon: '🎂', title: 'Sürpriz bozuldu', text: 'I open my bag. My laptop is safe. On the screen, my friends are waving a birthday cake. I forgot I was still on a video call!' },
  cat: { icon: '🐈', title: 'Yeni bir yol arkadaşı', text: 'The cat jumps into my arms. Its owner runs over with my backpack. “I think we picked up the wrong bags!” The cat refuses to leave.' },
  braga: { icon: '🚉', title: 'Braga’ya tek yön', text: 'My bag is on its way to Braga. Then I get a text from Mia: “Guess where we’re going for your birthday tomorrow?”' },
  splash: { icon: '🌊', title: 'Islak iniş', text: 'I catch the bag but fall into a fountain. My laptop is dry. My shoes are full of coins. A tourist asks me to do it again.' },
}
