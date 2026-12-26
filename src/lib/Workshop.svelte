<script>
  import { game } from './game.svelte.js'
  import { dersler } from './data/dilbilgisi.js'
  import { dueTopics, scheduleGrammar } from './review.js'
  import { speak, stopSpeaking } from './speak.js'
  import { onDestroy } from 'svelte'
  let { t, review, onExit } = $props()
  const prompts = {
    rihtim: [['Dün onu gördüm.', 'I saw him yesterday', 'I saw her yesterday','Yesterday I saw him','Yesterday I saw her'], ['Londra’ya hiç gitmedim.', 'I have never been to London']],
    ofis: [['Kapı dün boyandı.', 'The door was painted yesterday','Yesterday the door was painted'], ['Paket yarın teslim edilecek.', 'The package will be delivered tomorrow','The parcel will be delivered tomorrow']],
    balik: [['Yüzmekten hoşlanıyorum.', 'I enjoy swimming','I like swimming','I like to swim'], ['Kalmaya karar verdik.', 'We decided to stay']],
    feribot: [['Yağmur yağarsa evde kalacağım.', 'If it rains I will stay home','If it rains I will stay at home','I will stay home if it rains'], ['Zamanım olsaydı seyahat ederdim.', 'If I had time I would travel','I would travel if I had time']],
    fener: [['Ben vardığımda tren çoktan gitmişti.', 'The train had already left when I arrived','When I arrived the train had already left'], ['Daha önce hiç kar görmemiştim.', 'I had never seen snow before']],
    tersane: [['Burada çalışan adamı tanıyorum.', 'I know the man who works here','I know the man that works here'], ['Bu, dün aldığım kitap.', 'This is the book I bought yesterday','This is the book that I bought yesterday','This is the book which I bought yesterday']],
    gumruk: [['Elif yorgun olduğunu söyledi.', 'Elif said she was tired','Elif said that she was tired'], ['Can bana beklememi söyledi.', 'Can told me to wait','Can asked me to wait']],
    veda: [['Keşke daha çok çalışsaydım.', 'I wish I had studied more','I wish I had worked harder'], ['Bilseydim seni arardım.', 'If I had known I would have called you','I would have called you if I had known']]
  }
  const queue = (review ? dueTopics() : Object.keys(prompts)).map(id => {
    const pair = prompts[id]
    return { id, pair: review && (game.reviews[id]?.count ?? 1) % 2 ? [pair[1],pair[0]] : pair }
  })
  let i = $state(0)
  let answer = $state('')
  let hint = $state(false)
  let result = $state('')
  let score = $state(0)
  let current = $derived(queue[i])
  let lesson = $derived(current && dersler[current.id])
  let item = $derived(current?.pair[0])
  function clean(s) {
    return s.toLowerCase().replaceAll('’', "'").replace(/i'm/g,'i am').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/[.,?!]/g,'').trim().replace(/\s+/g,' ')
  }
  function check(e) {
    e.preventDefault()
    if (result || !answer.trim()) return
    const ok = item.slice(1).some(a => clean(a) === clean(answer))
    result = ok ? 'Doğru!' : 'Örnek cevapla eşleşmedi. Başka bir doğru çeviri de olabilir.'
    if (ok && !hint) score++
    scheduleGrammar(current.id, ok && !hint)
    if (!ok && !current.retry) queue.push({id:current.id, pair:[current.pair[1]], retry:true})
  }
  onDestroy(stopSpeaking)
</script>

<section style:background={t.bg} style:color={t.ink}>
  <button onclick={onExit}>← Çık</button>
  <h1 class="display">{review ? 'Dilbilgisi tekrarı' : 'Cümle Atölyesi'}</h1>
  {#if current}
    <progress value={i+1} max={queue.length}></progress>
    <p>{i+1} / {queue.length} · {lesson.short}</p>
    <h2>{item[0]}</h2>
    <form onsubmit={check}>
      <input aria-label="İngilizce cevap" placeholder="İngilizce yaz…" bind:value={answer} disabled={!!result} autocomplete="off" />
      {#if hint || result}<p>{lesson.rule[0]}</p>{/if}
      {#if result}
        <strong>{result}</strong>
        <p>{item[1]}</p>
        <p>Sonraki tekrar · {new Date(game.reviews[current.id].due).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}</p>
        <button type="button" onclick={() => speak(item[1])}>🔊 Dinle</button>
        <button type="button" class="main" onclick={() => {stopSpeaking(); i++; answer=''; result=''; hint=false}}>Devam →</button>
      {:else}
        <button type="button" onclick={() => hint=true}>İpucu</button>
        <button class="main" disabled={!answer.trim()}>Kontrol et</button>
      {/if}
    </form>
  {:else}
    <h2>{i ? 'Tur tamamlandı! ' + score + ' yardımsız doğru' : 'Bugün bekleyen tekrarın yok.'}</h2>
    <p>Liman derslerinde hata yaptığın konular ertesi gün burada çıkar. Yardımsız doğru cevaplarla tekrar aralığı 1, 3, 7 ve 16 güne uzar.</p>
    <button onclick={onExit}>Haritaya dön</button>
  {/if}
</section>

<style>
  section{height:100%;overflow:auto;padding:20px;font-size:17px}
  progress,input,.main{width:100%;accent-color:#178478}
  button,input{font:inherit;border:1px solid #8888;border-radius:14px;padding:13px;margin:6px 0;background:transparent;color:inherit}
  button{font-weight:800}
  .main{background:#ffce63;color:#261d10}
  button:disabled{opacity:.55}
  h1{font-size:26px}
  h2{font-size:22px}
</style>
