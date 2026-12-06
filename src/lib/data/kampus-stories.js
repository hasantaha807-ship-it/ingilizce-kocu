// Kampüs hikâyeleri — her durak için bir tane.
// [kelime] veya [çekimli hali|sözlükteki hali] → dokunulabilir kelime
export const stories = {
  kayit: {
    title: 'Registration Day',
    text: [
      "Elif is a new [student] at the university. Today is registration day, and she is a little [nervous]. She [waits|wait] in a long line in front of the student [office].",
      "A tall boy behind her says, \"Hi, I'm Can. Is this the line to [register]?\" \"Yes,\" Elif says. \"I think so.\"",
      "After forty minutes, a woman gives her a [form]. Elif writes her name, her phone [number] and her [department]: Computer Engineering. Then the woman smiles and gives her a new student [card].",
      "\"[Welcome] to the university!\" she says. Elif looks at the card. It has her photo on it. She doesn't feel nervous anymore.",
    ],
    q: 'Elif kayıttan sonra ne aldı?',
    options: ['Öğrenci kartı', 'Bir kitap', 'Ders programı'],
  },
  kutuphane: {
    title: 'A Quiet Place',
    text: [
      "On Tuesday, Elif goes to the [library] for the first time. It is very big and very [quiet]. A sign on the door says: \"Phones must be [silent].\"",
      "She wants a book about programming, so she [searches|search] for it on the computer. The library has two [copies|copy], and they are on the third floor.",
      "Elif finds the right [shelf] and takes one. She reads the first [page]. It looks easy!",
      "At the desk, the librarian says, \"You can [borrow] it for two weeks. It is [due] on the twentieth. Please [return] it on time.\" Elif puts the book in her bag and smiles.",
    ],
    q: 'Kitabı ne kadar süreliğine ödünç alabiliyor?',
    options: ['İki hafta', 'Bir ay', 'Üç gün'],
  },
  kantin: {
    title: 'Lunch with Can',
    text: [
      "At noon Elif is very [hungry]. She goes to the canteen, but it is very [crowded]. Then she sees Can. He is sitting at a [table] near the window.",
      "\"Is this chair [free]?\" she asks. \"Sure!\" says Can.",
      "The pizza is [expensive], but the soup is [cheap]. Elif [orders|order] a soup and some bread. \"Let's [share] my fries,\" says Can.",
      "When they finish, Elif wants to [pay] for the fries, but Can says no. \"Next time,\" he laughs. It is the best [meal] of the week.",
    ],
    q: 'Elif ne sipariş etti?',
    options: ['Çorba ve ekmek', 'Pizza', 'Patates kızartması'],
  },
  ders: {
    title: 'The First Lecture',
    text: [
      "Elif runs into the hall. It is nine, and she is [late]. The [lecture] has already started. A man [holds|hold] the door. \"Are you [looking for|look for] room B12?\" he asks. Elif [nods|nod].",
      "She finds a [seat] at the back. The professor [explains|explain] the first topic, but Elif doesn't [understand] everything.",
      "After class, a girl shows Elif her [notes]. \"You must [attend] every class,\" she says. \"This professor is strict.\" Elif says \"Thank you!\" and copies the notes.",
    ],
    q: 'Ders saat kaçta başladı?',
    options: ['Dokuzda', 'Onda', 'Öğlen'],
  },
  fuar: {
    title: 'So Many Clubs',
    text: [
      "On Friday there is a big club fair on campus. There are colourful tents and [posters|poster] everywhere. Elif and Can walk from tent to tent.",
      "The chess [club] has forty [members|member]. \"Chess is my [hobby],\" says Can, and he [signs up|sign up] immediately. Elif is more [interested] in robots.",
      "At the robotics tent, she [meets|meet] a girl named Deniz. \"We need one more person for our [team],\" Deniz says. \"Our first [event] is next month. Why don't you [join] us?\"",
      "Elif writes her email on the list. Now she has a team!",
    ],
    q: 'Elif hangi kulübe katıldı?',
    options: ['Robotik', 'Satranç', 'Müzik'],
  },
  muhendislik: {
    title: 'The Robot in the Lab',
    text: [
      "The robotics team meets in the [lab] of the engineering faculty. Deniz shows Elif an old [machine]. \"This is our robot,\" she says. \"It can't walk well yet.\"",
      "Their [project] is simple: they must [build] a robot that can climb stairs. First, Elif [measures|measure] the stairs. Then the team [designs|design] new legs on the computer.",
      "They [test] the robot ten times. Every time it falls, they find the problem and [solve] it.",
      "\"A good [engineer] never stops,\" says Deniz. \"We [improve] it a little every day.\"",
    ],
    q: 'Takımın robotu ne yapabilmeli?',
    options: ['Merdiven çıkabilmeli', 'Uçabilmeli', 'Konuşabilmeli'],
  },
  fen: {
    title: 'Two Different Worlds',
    text: [
      "Elif's roommate, Zeynep, studies [history] at the Faculty of Arts and Sciences. One evening they [compare] their days.",
      "Elif talks about the robot. Zeynep talks about her [research] on old Ottoman [culture]. \"In the past, people [discovered|discover] new things without computers,\" she says.",
      "\"That's true,\" Elif says, \"but [science] is about questions, not machines.\" Zeynep laughs. \"Then I have a [theory]: history is also a kind of [experiment].\"",
      "They talk until midnight. Elif decides to learn a new [language] next year. \"Good [idea],\" says Zeynep.",
    ],
    q: 'Zeynep hangi bölümde okuyor?',
    options: ['Tarih', 'Mühendislik', 'Tıp'],
  },
  rektorluk: {
    title: 'A Day to Remember',
    text: [
      "At the end of the term, there is a [ceremony] in front of the rectorate. The robotics team wins an [award] for their stair-climbing robot. Elif's parents are there, and they are very [proud].",
      "The rector gives a short [speech]. \"Your [future] starts today,\" he says. \"Set a [goal] and work hard. You can [achieve] anything.\"",
      "Everyone claps. Deniz hugs Elif. \"[Congratulations]! This is our [success].\" That night, the whole team goes to the canteen to [celebrate].",
      "Elif thinks about her first day and how nervous she was. Now she feels at home.",
    ],
    q: 'Takım neden ödül kazandı?',
    options: ['Merdiven çıkan robotları için', 'Satranç turnuvası için', 'Bir tarih projesi için'],
  },
}
// Not: her sorunun doğru cevabı options[0]; ekranda karıştırılıyor.
