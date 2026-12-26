<script>
  import { dueTopics } from './review.js'
  import { hatalar } from './data/hatalar.js'
  import { seviyeAdi } from './data/seviye.js'
  import { game, errorStats, puzzleDoneToday } from './game.svelte.js'
  let { t, open, onPick, onClose } = $props()
  let es = $derived(errorStats(hatalar))
</script>

{#if open}
  <button class="scrim" aria-label="Kapat" onclick={onClose}></button>
  <div class="sheet" role="dialog" aria-label="Oyunlar" style:background={t.surface} style:border-color={t.border} style:color={t.ink}>
    <div class="grab" style:background={t.border}></div>
    <div class="k" style:color={t.accentText}>OYUNLAR</div>
    <div class="name display">Ne oynayalım?</div>
    <div class="sub" style:color={t.muted}>Oynarken XP kazan, günlük hedefine yaklaş.</div>

    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('workshop')}>
      <span class="ic" style:background="#186B76">✍️</span>
      <span class="tx"><b>Cümle Atölyesi</b><small>Türkçeden İngilizceye · 16 cümle</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('review')}>
      <span class="ic" style:background="#186B76">📅</span>
      <span class="tx"><b>Dilbilgisi tekrarı</b><small>{dueTopics().length} konu bugün hazır</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('adventure')}>
      <span class="ic" style:background="#186B76">🎬</span>
      <span class="tx"><b>Hikâyeyi Kurtar</b><small style:color={t.muted}>Porto’da son tren · {game.endings.length}/4 son keşfedildi</small></span>
    </button>

    <button class="act" style:background={t.bg} style:border-color={puzzleDoneToday() ? t.border : '#F2C94C'} onclick={() => onPick('puzzle')}>
      <span class="ic" style:background="#E2B93B">🧩</span>
      <span class="tx"><b>Günün Bulmacası</b><small style:color={t.muted}>{puzzleDoneToday() ? `Bugün çözüldü ✓ · seri ${game.puzzleStats.streak}` : '5 harfli kelimeyi 6 denemede bul · yeni!'}</small></span>
      {#if !puzzleDoneToday()}<span class="dot"></span>{/if}
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('match')}>
      <span class="ic" style:background="#2F80ED">⚡</span>
      <span class="tx"><b>Eşleştirme Yarışı</b><small style:color={t.muted}>60 saniye · rekorun {game.matchBest} çift</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('sprint')}>
      <span class="ic" style:background="#27AE60">📖</span>
      <span class="tx"><b>Okuma Sprinti</b><small style:color={t.muted}>Süreyle oku, sınav tipi 3 soru · kelime/dk</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('errors')}>
      <span class="ic" style:background="#EB5757">🐞</span>
      <span class="tx"><b>Hata Avı</b><small style:color={t.muted}>Cümledeki hatayı bul ve düzelt · {es.solid}/{es.total} hata kalıbı oturdu</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('listen')}>
      <span class="ic" style:background="#FF7A45">🎧</span>
      <span class="tx"><b>Dinle ve diz</b><small style:color={t.muted}>Cümleyi dinle, kelimeleri sırala · hız artar</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('shadow')}>
      <span class="ic" style:background="#7C6BD6">🎙️</span>
      <span class="tx"><b>Gölge okuma</b><small style:color={t.muted}>Dinle, tekrar et, kendini kaydet ve karşılaştır</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('level')}>
      <span class="ic" style:background="#14182B">📊</span>
      <span class="tx"><b>Seviye testi</b><small style:color={t.muted}>{game.levelTests.length ? `Son sonuç: ${seviyeAdi(game.levelTests.at(-1).overall)} · ayda bir tekrarla` : '15 dk · kelime, dilbilgisi, okuma, dinleme'}</small></span>
    </button>
  </div>
{/if}

<style>
  .scrim{position:fixed;inset:0;background:rgba(5,8,20,.5);border:none;z-index:20;cursor:default}
  .sheet{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:100%;max-width:430px;border:2px solid;border-bottom:none;border-radius:24px 24px 0 0;padding:10px 18px max(20px, env(safe-area-inset-bottom));z-index:21;animation:up .25s ease-out;max-height:88dvh;overflow-y:auto}
  @keyframes up{from{transform:translate(-50%,40%);opacity:0}to{transform:translate(-50%,0);opacity:1}}
  .grab{width:44px;height:5px;border-radius:3px;margin:0 auto 12px}
  .k{font-size:12px;font-weight:800;letter-spacing:.08em}
  .name{font-size:28px;font-weight:800;line-height:1.1}
  .sub{font-size:13px;margin-bottom:12px}
  .act{width:100%;display:flex;align-items:center;gap:12px;border:2px solid;border-radius:16px;padding:10px 12px;margin-bottom:7px;text-align:left}
  .ic{width:42px;height:42px;border-radius:12px;color:#FFFFFF;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .tx{display:flex;flex-direction:column;flex:1}
  .dot{width:10px;height:10px;border-radius:50%;background:#EB5757;flex-shrink:0}
  .tx b{font-size:15px}
  .tx small{font-size:13px}
</style>
