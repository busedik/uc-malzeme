// Supabase > Project Settings > API Keys sayfasından kopyala.
// Yalnızca publishable anahtar yazılır, secret anahtar ASLA.
const SUPABASE_URL = "https://svzpcpvowhtwbhyfykio.supabase.co";
const SUPABASE_KEY = "sb_publishable_2_VIMZQ5MmcDciz_zFF-cA_6RVNb4qf";


const liste = document.querySelector("#liste");
const listeDurum = document.querySelector("#liste-durum");
const form = document.querySelector("#form");
const formDurum = document.querySelector("#form-durum");
const gonder = document.querySelector("#gonder");
const filtreler = document.querySelectorAll(".filtre button");

const ayarlandi = SUPABASE_URL.startsWith("https://");
const db = ayarlandi ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

let tarifler = [];
let enFazlaSure = 180;

function durumYaz(eleman, metin, hata = false) {
  eleman.textContent = metin;
  eleman.classList.toggle("hata", hata);
}

// Kullanıcıdan gelen metin her zaman textContent ile yazılır.
function ogeOlustur(etiket, sinif, metin) {
  const oge = document.createElement(etiket);
  if (sinif) oge.className = sinif;
  if (metin) oge.textContent = metin;
  return oge;
}

function tarifKarti(tarif) {
  const kart = ogeOlustur("li", "tarif");

  const denklem = ogeOlustur("div", "denklem");
  const malzemeler = [tarif.malzeme1, tarif.malzeme2, tarif.malzeme3].filter(Boolean);
  malzemeler.forEach((malzeme, i) => {
    if (i > 0) denklem.append(ogeOlustur("span", "isaret", "+"));
    const kutu = ogeOlustur("span", `malzeme k-${i + 1}`, malzeme);
    if (i < malzemeler.length - 1) {
      denklem.append(kutu);
    } else {
      // Son malzeme ile "=" birlikte kalsın, "=" tek başına alt satıra düşmesin.
      const son = ogeOlustur("span", "son");
      son.append(kutu, ogeOlustur("span", "isaret", "="));
      denklem.append(son);
    }
  });

  kart.append(
    denklem,
    ogeOlustur("h3", "", tarif.ad),
    ogeOlustur("p", "sure", `${tarif.sure_dk} dakika`),
    ogeOlustur("p", "yapilis", tarif.yapilis)
  );
  return kart;
}

function listeyiCiz() {
  const secilenler = tarifler.filter((t) => t.sure_dk <= enFazlaSure);
  liste.replaceChildren(...secilenler.map(tarifKarti));

  if (tarifler.length === 0) {
    durumYaz(listeDurum, "Henüz tarif yok. İlk tarifi sen ekle.");
  } else if (secilenler.length === 0) {
    durumYaz(listeDurum, "Bu sürede tarif yok. Başka bir süre seç.");
  } else {
    durumYaz(listeDurum, "");
  }
}

async function tarifleriGetir() {
  if (!db) {
    durumYaz(listeDurum, "Supabase bilgileri henüz girilmedi: script.js dosyasının başını doldur.", true);
    return;
  }

  const { data, error } = await db
    .from("tarifler")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    durumYaz(listeDurum, `Tarifler yüklenemedi: ${error.message}`, true);
    return;
  }

  tarifler = data;
  listeyiCiz();
}

form.addEventListener("submit", async (olay) => {
  olay.preventDefault();

  if (!db) {
    durumYaz(formDurum, "Önce script.js içine Supabase bilgilerini yaz.", true);
    return;
  }

  const veri = new FormData(form);
  const al = (ad) => String(veri.get(ad) ?? "").trim();

  // Boş bırakılan ara kutuyu atlayıp malzemeleri sıraya diz.
  const malzemeler = [al("malzeme1"), al("malzeme2"), al("malzeme3")].filter(Boolean);

  const yeniTarif = {
    ad: al("ad"),
    malzeme1: malzemeler[0] ?? "",
    malzeme2: malzemeler[1] ?? null,
    malzeme3: malzemeler[2] ?? null,
    sure_dk: Number(al("sure_dk")),
    yapilis: al("yapilis"),
  };

  if (!yeniTarif.malzeme1 || yeniTarif.ad.length < 2 || yeniTarif.yapilis.length < 10) {
    durumYaz(formDurum, "En az 1 malzeme, 2 harfli bir ad ve 10 harflik yapılış yaz.", true);
    return;
  }

  gonder.disabled = true;
  durumYaz(formDurum, "Ekleniyor…");

  const { error } = await db.from("tarifler").insert(yeniTarif);

  gonder.disabled = false;

  if (error) {
    durumYaz(formDurum, `Tarif eklenemedi: ${error.message}`, true);
    return;
  }

  form.reset();
  durumYaz(formDurum, "Tarif eklendi. Listenin en üstünde görebilirsin.");
  await tarifleriGetir();
});

filtreler.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    enFazlaSure = Number(dugme.dataset.sure);
    filtreler.forEach((d) => d.setAttribute("aria-pressed", String(d === dugme)));
    listeyiCiz();
  });
});

tarifleriGetir();
