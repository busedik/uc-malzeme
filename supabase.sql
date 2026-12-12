-- 3 Malzeme: "uc-malzeme" projesinde çalıştırıldı.
-- Yeni bir projede kurmak için Supabase > SQL Editor'e yapıştırıp bir kez çalıştır (Run).

create table public.tarifler (
  id         bigint generated always as identity primary key,
  ad         text not null check (char_length(btrim(ad)) between 2 and 60),
  malzeme1   text not null check (char_length(btrim(malzeme1)) between 1 and 30),
  malzeme2   text check (char_length(malzeme2) <= 30),
  malzeme3   text check (char_length(malzeme3) <= 30),
  sure_dk    integer not null check (sure_dk between 1 and 180),
  yapilis    text not null check (char_length(btrim(yapilis)) between 10 and 500),
  created_at timestamptz not null default now()
);

-- RLS açık: yalnızca aşağıdaki iki işleme izin var.
alter table public.tarifler enable row level security;

create policy "herkes tarif okuyabilir"
  on public.tarifler for select
  to anon
  using (true);

create policy "herkes tarif ekleyebilir"
  on public.tarifler for insert
  to anon
  with check (true);

-- İzinler: önce hepsini geri al, sonra yalnızca okuma ve ekleme ver.
revoke all on public.tarifler from anon, authenticated;
grant select, insert on public.tarifler to anon;
grant usage, select on all sequences in schema public to anon;

-- Deneme için hayali örnek tarifler
insert into public.tarifler (ad, malzeme1, malzeme2, malzeme3, sure_dk, yapilis) values
  ('Menemen', 'Yumurta', 'Domates', 'Biber', 15,
   'Biberi yağda çevir, doğranmış domatesi ekle. Suyunu biraz çekince yumurtaları kır ve karıştır.'),
  ('Yoğurtlu makarna', 'Makarna', 'Yoğurt', 'Sarımsak', 20,
   'Makarnayı haşlayıp süz. Ezilmiş sarımsaklı yoğurtla karıştır, üstüne pul biber gezdir.'),
  ('Muzlu pankek', 'Muz', 'Yumurta', 'Yulaf', 10,
   'Muzu ez, yumurta ve yulafla karıştır. Yağlanmış tavada iki yüzünü de pişir.');
