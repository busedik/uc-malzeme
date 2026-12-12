# Promptlar, hatalar ve çözümler

**LLM:** Claude (Anthropic)

## Prompt 1
Ödev PDF'leri (Ödev 2, 3, 4) ekli olarak:

> Ödev 4 için "3 Malzeme" tarif panosunu adım adım yap. 

**Sonuç:** Claude, CONTEXT.md, site dosyaları
ve SQL'i yazdı.

## Prompt 2
> Use Supabase for this

**Sonuç:** Claude, Supabase bağlantısıyla Frankfurt bölgesinde "uc-malzeme" projesini açtı (yer seçimi
bana soruldu), `tarifler` tablosunu, RLS policy'lerini ve izinleri kurdu, Project URL ile publishable
anahtarı `script.js` dosyasına yazdı.


## Hatalar ve çözümler

### 1. Telefonda "=" işareti tek başına alt satıra düşüyordu
- **Nasıl görüldü:** 390 px genişlikteki deneme görüntüsünde (Claude'un testi).
- **Çözüm:** Son malzeme kutusu ile "=" aynı grupta (`.son`) tutuldu (`script.js`, `style.css`).

### 2. [EKSİK: kurulum sırasında karşılaştığın hata]
- **Hata mesajı:**
- **Çözüm:**
