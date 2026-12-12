# CONTEXT: 3 Malzeme

## Amaç
Öğrenci evinde ya da yurtta "dolapta üç şey var, ne pişireyim?" sorusuna hızlı cevap vermek.
Herkes en fazla 3 malzemeli bir tarif ekleyebilir ve eklenen tarifleri okuyabilir.

## Hedef kitle
Mutfağı küçük, zamanı ve bütçesi az olan üniversite öğrencileri. Çoğu siteye telefondan bakar.

## İçerik ve bölümler
1. Başlık ve tek cümlelik açıklama
2. Tarif listesi: her tarif "malzeme + malzeme + malzeme = yemek" biçiminde görünür; süre ve yapılışı yazar
3. Süre filtresi: Hepsi, 10 dakikaya kadar, 20 dakikaya kadar
4. Tarif ekleme formu: yemek adı, 1 ile 3 arası malzeme, süre (dakika), yapılışı

## Kurallar
- Tuz, su, yağ ve baharat malzeme sayılmaz.
- En az 1, en fazla 3 malzeme yazılır.
- Süre 1 ile 180 dakika arasıdır.

## Ton
Samimi, kısa, "sen" dili. Süslü yemek dergisi dili yok.

## Veri
Supabase'te tek tablo: `tarifler`
(`id`, `ad`, `malzeme1`, `malzeme2`, `malzeme3`, `sure_dk`, `yapilis`, `created_at`)

## Olmayacaklar
- Üyelik, giriş, profil
- Ad, e-posta, telefon gibi kişisel veri
- Tarif silme ya da değiştirme
- Fotoğraf yükleme
- Puanlama ve yorum
- Sağlık ya da diyet iddiası
