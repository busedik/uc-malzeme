# 3 Malzeme

Öğrenci evleri için en fazla 3 malzemeli tarif panosu. Tarifler "malzeme + malzeme + malzeme = yemek"
biçiminde listelenir, süreye göre süzülür ve herkes yeni tarif ekleyebilir.

**Canlı site:**(https://busedik.github.io/uc-malzeme/)

## Kullanılanlar
HTML, CSS, JavaScript, Supabase (supabase-js CDN), GitHub Pages

## Kurulum
`index.html` dosyasını tarayıcıda aç; site hazır Supabase projesine bağlanır.

Kendi Supabase projene kurmak için:
1. `supabase.sql` dosyasını SQL Editor'de çalıştır.
2. `script.js` başındaki `SUPABASE_URL` ve `SUPABASE_KEY` değerlerini kendi Project URL ve **publishable** anahtarınla değiştir.

## Güvenlik
- Sayfada yalnızca publishable anahtar bulunur.
- RLS açık; ziyaretçi yalnızca okuyabilir ve ekleyebilir.
- Kullanıcı metni `textContent` ile yazılır.
- Kişisel veri toplanmaz; örnek tarifler hayalidir.

## Yapay zekâ kullanım beyanı
- **Araç:** Claude (Anthropic)
- **Ne için:**`CONTEXT.md` taslağı, `index.html`, `style.css`, `script.js`, `supabase.sql`,
  `README.md` ve `prompts.md` taslağı yapay zekâdan geldi.
- **Supabase kurulumu:** Proje, tablo, RLS policy ve izinler Claude tarafından Supabase bağlantısıyla kuruldu.
- **Yapay zekânın yaptığı kontroller:** Sayfa 390 px ve 1280 px genişlikte sahte Supabase yanıtlarıyla denendi.
  Veritabanında ziyaretçi rolünün okuyup ekleyebildiği, değiştirme ve silme izni olmadığı kontrol edildi.

