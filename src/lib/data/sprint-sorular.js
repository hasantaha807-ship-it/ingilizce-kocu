// Okuma Sprinti: her hikâye için sınav tipi 3 soru (doğru şık her zaman ilk sırada; ekranda karıştırılır)
// tip: 'ana' = ana fikir, 'cikarim' = çıkarım, 'kelime' = bağlamda kelime anlamı
export const sprintSorular = {
  // ---------- KAMPÜS (A2) ----------
  kayit: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ["Elif's first day of registration at the university", "Elif's first exam", "A problem with Elif's phone", "Can's job at the student office"] },
    { tip: 'cikarim', q: 'How does Elif probably feel at the end?', o: ['Relaxed and happy', 'Angry', 'Still very nervous', 'Bored'] },
    { tip: 'kelime', q: 'In the story, "line" means…', o: ['a group of people waiting one after another', 'a sentence in a book', 'a phone call', 'a train track'] },
  ],
  kutuphane: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['Elif borrows her first book from the library', 'Elif buys a programming book', 'Elif starts working at the library', 'Elif loses her phone in the library'] },
    { tip: 'cikarim', q: 'Why does Elif smile at the end?', o: ['She found the book she needed', 'The librarian told a joke', 'The library was closing', 'She finished the whole book'] },
    { tip: 'kelime', q: 'In "It is due on the twentieth", "due" means…', o: ['it must be returned by that day', 'it costs money', 'it is lost', 'it is brand new'] },
  ],
  kantin: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['Elif has lunch with a friend in a busy canteen', 'Elif cooks lunch at home', 'Can and Elif argue about money', 'The canteen is closed for the day'] },
    { tip: 'cikarim', q: 'Why does Elif probably choose the soup?', o: ['It is cheaper than the pizza', "She doesn't like bread", 'Can tells her to', 'There is no pizza left'] },
    { tip: 'kelime', q: 'In the story, "crowded" means…', o: ['full of people', 'very quiet', 'closed', 'very cheap'] },
  ],
  ders: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['Elif is late for her first lecture but gets help', 'Elif teaches her first class', 'Elif meets the professor in a café', 'Elif misses the lecture completely'] },
    { tip: 'cikarim', q: 'Why does the girl give Elif her notes?', o: ['Elif missed part of the lecture and the professor is strict', 'She wants Elif to do her homework', 'Elif is her old school friend', 'The lecture was cancelled'] },
    { tip: 'kelime', q: 'When Elif "nods", she…', o: ['moves her head up and down to say yes', 'runs away', 'says no', 'closes the door'] },
  ],
  fuar: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['Elif and Can choose clubs at the club fair', 'Elif organises the club fair', 'Can wins a chess tournament', 'Elif buys a robot'] },
    { tip: 'cikarim', q: 'Why is Deniz happy to meet Elif?', o: ['Her team needs one more person', 'She wants to learn chess', 'Elif plays the guitar', 'She needs a flatmate'] },
    { tip: 'kelime', q: 'In the story, "sign up" means…', o: ['put your name on a list to join something', 'make a poster', 'leave a club', 'read a sign'] },
  ],
  muhendislik: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['A team keeps improving a stair-climbing robot', 'Elif buys a new machine', 'The robot wins a race', 'The lab is closed for repairs'] },
    { tip: 'cikarim', q: "What does Deniz's last sentence show?", o: ['Success comes from small, steady improvements', 'Engineers should stop when they fail', 'The robot is already perfect', 'She wants to leave the team'] },
    { tip: 'kelime', q: 'In the story, "measures" means…', o: ['finds the size of something', 'breaks something', 'paints something', 'buys something'] },
  ],
  fen: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ['Two students from different fields find something in common', 'Zeynep decides to study engineering', 'Elif and Zeynep have a serious fight', 'Zeynep builds a robot'] },
    { tip: 'cikarim', q: 'What does Elif mean by "science is about questions, not machines"?', o: ['Asking questions matters more than the tools', 'Machines are useless', 'Science is boring', 'She does not like computers'] },
    { tip: 'kelime', q: 'In the story, "compare" means…', o: ['look at two things to see how they are similar or different', 'forget something', 'hide something', 'finish something'] },
  ],
  rektorluk: [
    { tip: 'ana', q: 'What is the story mainly about?', o: ["Elif's team is rewarded at the end of the term", 'Elif fails an important exam', 'The rector visits the lab', 'Elif leaves the university'] },
    { tip: 'cikarim', q: 'How has Elif changed since her first day?', o: ['She now feels comfortable at the university', 'She is more nervous than before', 'She wants to change departments', 'She has no friends'] },
    { tip: 'kelime', q: 'In the story, "proud" means…', o: ["pleased because of someone's success", 'tired', 'angry', 'afraid'] },
  ],
  // ---------- ŞEHİR MERKEZİ (B1–B2) ----------
  istasyon: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ["Elif's difficult arrival in Porto ends with a new friendship", 'Elif misses her train and returns home', 'Marta shows Elif around Porto', 'Elif complains about an expensive taxi'] },
    { tip: 'cikarim', q: 'Why did Elif and Marta take a taxi?', o: ['The local trains had stopped running for the night', 'Marta had booked one in advance', 'The residence was next to the station', "Elif's luggage had been lost"] },
    { tip: 'kelime', q: 'The word "exhausted" is closest in meaning to…', o: ['very tired', 'excited', 'lost', 'late'] },
  ],
  ev: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['Elif finds and rents a room in a shared flat', 'Elif buys a house near the river', 'Elif refuses to sign the contract', 'Luca and Elif argue about the rent'] },
    { tip: 'cikarim', q: 'Why does Luca write a list on the fridge?', o: ['To avoid problems between flatmates', 'Because the landlord asked him to', 'Because he wants Elif to pay more', 'To remember what to buy'] },
    { tip: 'kelime', q: 'In the passage, "furnished" means…', o: ['with furniture already in it', 'newly painted', 'very expensive', 'completely empty'] },
  ],
  banka: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ['Opening a bank account takes Elif longer than she expected', 'Elif loses her new bank card', "Elif's parents open an account for her", "The bank rejects Elif's application"] },
    { tip: 'cikarim', q: 'Why does Elif check her balance three times?', o: ['She wants to be sure the money has really arrived', 'The banking app is broken', 'She has forgotten her code', 'The bank told her to'] },
    { tip: 'kelime', q: 'The word "approved" is closest in meaning to…', o: ['accepted', 'cancelled', 'delayed', 'lost'] },
  ],
  saglik: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['Elif gets ill, receives help and recovers', 'Elif starts working at a pharmacy', 'Elif has a serious illness and goes home', "Elif's health insurance is not valid"] },
    { tip: 'cikarim', q: 'What does Elif realise at the end?', o: ['She has people who care about her in Porto', 'She should study medicine', 'Porto is too rainy for her', 'The doctor made a mistake'] },
    { tip: 'kelime', q: 'The title "Under the Weather" most likely means…', o: ['feeling ill', 'walking in the rain', 'feeling very happy', 'being outside'] },
  ],
  pazar: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['The flatmates shop carefully at a local market to save money', 'The flatmates eat at an expensive restaurant', 'Elif sells Turkish soup at the market', 'Luca loses all the receipts'] },
    { tip: 'cikarim', q: '"Nobody was surprised" suggests that Luca…', o: ['is usually very careful and organised', 'never goes shopping', 'has just moved into the flat', 'hates spreadsheets'] },
    { tip: 'kelime', q: 'In the passage, "bargain" means…', o: ['something bought for a low price', 'an expensive gift', 'a market stall', 'a kind of pepper'] },
  ],
  muze: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ["A museum visit shows Elif different parts of Porto's history", 'Elif paints a portrait for the museum', 'The museum is turned back into a prison', 'Elif learns how to use X-ray machines'] },
    { tip: 'cikarim', q: 'Why does Elif stand in front of the portrait for a long time?', o: ["She is curious about the hidden woman's story", 'She is waiting for the guide', 'It is the most famous painting in Portugal', 'She wants to buy it'] },
    { tip: 'kelime', q: 'The word "revealed" is closest in meaning to…', o: ['showed', 'destroyed', 'hid', 'copied'] },
  ],
  belediye: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ["A public meeting about the city's housing problem", 'A protest against traffic in the city centre', 'The mayor decides to raise rents', 'Tourists organise a meeting'] },
    { tip: 'cikarim', q: 'What does Marta mean by "It\'s a start"?', o: ['The plan is a good first step but not a full solution', 'The meeting is about to begin', 'She wants to start a business', 'The problem is now completely solved'] },
    { tip: 'kelime', q: 'In "the debate soon became heated", "heated" means…', o: ['angry and excited', 'warm', 'short', 'boring'] },
  ],
  kongre: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ['Elif successfully presents her research at the end of the semester', 'Elif fails her final presentation', 'Elif studies how city buses work', 'Marta gives the presentation instead of Elif'] },
    { tip: 'cikarim', q: 'What helped Elif feel confident on stage?', o: ['Seeing her friends in the audience', 'Reading every word from her notes', 'Knowing there would be no questions', 'A very small audience'] },
    { tip: 'kelime', q: 'The word "evidence" is closest in meaning to…', o: ['facts that show something is true', 'a personal opinion', 'a difficult question', 'a kind of chart'] },
  ],
  // ---- Liman (B2) ----
  rihtim: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['Elif\'s first impressions on the first day of her internship at the port', 'How container ships are built', 'Elif\'s journey from Sakarya to Porto', 'A fishing trip with Rui'] },
    { tip: 'cikarim', q: 'What can we infer about Elif\'s feelings at the end?', o: ['She already feels connected to the place', 'She wants to go back to Sakarya', 'She is afraid of the big ships', 'She is disappointed with the job'] },
    { tip: 'kelime', q: 'The word "glimpse" is closest in meaning to…', o: ['a quick look', 'a long walk', 'a loud noise', 'a strong wind'] },
  ],
  ofis: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ['Elif learns how the office works and helps solve a problem', 'Elif makes a serious mistake that costs money', 'The company buys a new tracking system', 'Rui leaves the company'] },
    { tip: 'cikarim', q: 'Why couldn\'t the deadline be changed?', o: ['The ship was going to leave early the next morning', 'The client refused to wait', 'The warehouse was closing', 'Rui was going on holiday'] },
    { tip: 'kelime', q: 'In the text, "handles" is closest in meaning to…', o: ['deals with', 'holds in the hand', 'refuses', 'opens'] },
  ],
  balik: [
    { tip: 'ana', q: 'What is the main point of the story?', o: ['Elif learns a local custom at the market and receives kindness', 'Elif finds the cheapest fish in Porto', 'Sofia teaches Elif to cook sardines', 'The fish auction is cancelled'] },
    { tip: 'cikarim', q: 'Why did the vendor stop smiling at first?', o: ['Haggling is not usual in that market', 'Elif had no money', 'The fish was already sold', 'Elif spoke Turkish to her'] },
    { tip: 'kelime', q: 'The word "generous" is closest in meaning to…', o: ['happy to give more than expected', 'very strict', 'easily annoyed', 'extremely busy'] },
  ],
  feribot: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['A windy ferry trip across the river with colleagues', 'Why ferries are cancelled in winter', 'A dinner that was cancelled because of rain', 'The history of the Douro wine cellars'] },
    { tip: 'cikarim', q: 'What does Rui suggest about the crossing in January?', o: ['It is much less pleasant', 'It is cheaper', 'It is not possible at all', 'It is faster'] },
    { tip: 'kelime', q: 'In the text, "rough" water is…', o: ['water with big waves', 'very cold water', 'very deep water', 'dirty water'] },
  ],
  fener: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ['A guide tells the story of a shipwreck and a local legend', 'A lighthouse keeper builds a new tower', 'Elif gets lost in the fog', 'Fishermen protest against the lighthouse'] },
    { tip: 'cikarim', q: 'Why did Elif "gradually stop laughing"?', o: ['The cold, remote place made the legend feel more real', 'She remembered something sad', 'The guide got angry with her', 'She felt seasick'] },
    { tip: 'kelime', q: 'The word "abandon" is closest in meaning to…', o: ['leave behind', 'repair', 'search', 'steer'] },
  ],
  tersane: [
    { tip: 'ana', q: 'What is the main point of the passage?', o: ['Ships are kept alive through constant repair, which raises a philosophical question', 'Shipyards are dangerous places to work', 'Tiago wants to become an engineer', 'The company is building a brand-new ship'] },
    { tip: 'cikarim', q: 'Why does Tiago say people check the welder\'s work first?', o: ['Because he is highly skilled and respected', 'Because he often makes mistakes', 'Because he is the newest worker', 'Because he is Ana\'s father'] },
    { tip: 'kelime', q: 'The word "durable" is closest in meaning to…', o: ['able to last a long time', 'easy to move', 'very expensive', 'recently built'] },
  ],
  gumruk: [
    { tip: 'ana', q: 'What is the passage mainly about?', o: ['Elif and Rui deal with a container stopped by customs', 'A man is arrested for smuggling phones', 'Elif applies for a work permit', 'The company changes its electronics supplier'] },
    { tip: 'cikarim', q: 'What does Elif\'s answer to her mother suggest?', o: ['She learned how much power customs officers have', 'She had a boring day', 'She argued with the officer', 'She wants to work in customs'] },
    { tip: 'kelime', q: 'In the text, "comply with" means…', o: ['follow (a rule)', 'complain about', 'change', 'avoid'] },
  ],
  veda: [
    { tip: 'ana', q: 'What is the main idea of the passage?', o: ['Elif says goodbye to Porto, grateful and a little sad', 'Elif decides to stay in Porto forever', 'Elif\'s colleagues are angry that she is leaving', 'Elif regrets coming to Porto'] },
    { tip: 'cikarim', q: 'What does Rui\'s joke about the cork show?', o: ['He still remembers and values her help on the first day', 'He is still angry about her mistake', 'The company lost a lot of money', 'He wants her to work in exports'] },
    { tip: 'kelime', q: 'The word "bittersweet" describes a feeling that is…', o: ['happy and sad at the same time', 'completely painful', 'very exciting', 'calm and boring'] },
  ],
}
export const TIP_AD = { ana: 'Ana fikir', cikarim: 'Çıkarım', kelime: 'Bağlamda anlam' }
