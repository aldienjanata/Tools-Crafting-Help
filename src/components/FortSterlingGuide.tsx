"use client";

import {
  AlertOctagon,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  Crown,
  Flame,
  MapPin,
  PackageCheck,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Trees,
} from "lucide-react";

interface FortSterlingGuideProps {
  onJumpToTab: (tab: "finder" | "calculator" | "refining") => void;
}

export function FortSterlingGuide({ onJumpToTab }: FortSterlingGuideProps) {
  return (
    <div className="space-y-6">
      {/* Hero Summary */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Compass className="w-4 h-4" />
          Roadmap Khusus: Tinggal di Fort Sterling • Modal Silver Banyak • Akun Premium • Tanpa Gather
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
          Bingung Mulai Crafting Dari Mana? Ini Panduan Langkah-demi-Langkahnya
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
          Di Albion Online, pemain yang paling kaya dari crafting{" "}
          <strong className="text-amber-300">hampir tidak pernah gather sendiri</strong>!
          Waktu kamu terlalu berharga untuk menebang pohon T5. Dengan{" "}
          <strong>modal silver besar + Premium (Tax 4% + 10.000 Focus/hari)</strong>,
          tugasmu adalah <strong>membeli bahan murah lewat Buy Order</strong>,{" "}
          <strong>memanfaatkan bonus kota Fort Sterling</strong>,{" "}
          <strong>mengisi Journal</strong>, lalu{" "}
          <strong>menjual di pasar yang tepat</strong>.
        </p>
      </div>

      {/* Step 1: Bonus Kota Fort Sterling */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-sky-500/25 bg-slate-900/80 p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-sky-300 font-bold text-sm">
            <MapPin className="w-5 h-5" />
            1. Kenapa Harus Craft Sesuai Bonus Fort Sterling?
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Setiap kota Royal punya bonus pengembalian bahan (<strong>Resource Return Rate / RRR</strong>).
            Kalau kamu craft barang bonus FS di Fort Sterling, sebagian bahan baku
            langsung balik ke tasmu secara gratis.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-slate-950/80 border border-sky-500/30 p-3.5 space-y-1.5">
              <div className="font-bold text-sky-300 flex items-center gap-1.5">
                <Trees className="w-4 h-4" />
                Refining (+40% Bonus)
              </div>
              <div className="text-slate-200 font-semibold">
                Wood → Planks (Papan Kayu)
              </div>
              <div className="text-[11px] text-slate-400">
                RRR 36.7% tanpa Focus • 53.9% pakai Focus. Paling gampang untuk mulai!
              </div>
            </div>

            <div className="rounded-xl bg-slate-950/80 border border-emerald-500/30 p-3.5 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Crafting Gear (+15% Bonus)
              </div>
              <ul className="text-slate-200 space-y-0.5 text-[11px]">
                <li>• <strong>Cloth Robes</strong> (Scholar, Cleric, Mage)</li>
                <li>• <strong>Plate Helmets</strong> (Soldier, Knight, Guardian)</li>
                <li>• <strong>Spears</strong> (1H Spear, Pike, Glaive)</li>
                <li>• <strong>Hammers</strong> (1H, Great, Polehammer)</li>
                <li>• <strong>Holy Staffs</strong> (1H, Great, Divine)</li>
              </ul>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 bg-slate-950/60 rounded-xl p-3 border border-slate-800">
            💡 <strong className="text-slate-200">Rekomendasi Terbaik untuk Mulai:</strong>{" "}
            Pilih <strong>1 cabang saja dulu</strong> (misal{" "}
            <span className="text-emerald-300">Cloth Robes</span> atau{" "}
            <span className="text-emerald-300">Plate Helmets</span> atau{" "}
            <span className="text-sky-300">Refining Planks</span>) supaya{" "}
            <strong>Spec &amp; Mastery</strong> cepat naik dan Focus jadi super irit!
          </div>
        </div>

        {/* Step 2: Cara Beli Bahan Tanpa Gather */}
        <div className="rounded-2xl border border-amber-500/25 bg-slate-900/80 p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-amber-300 font-bold text-sm">
            <ShoppingBag className="w-5 h-5" />
            2. Cara Beli Bahan Tanpa Gather (Wajib Buy Order!)
          </div>
          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3">
              <div className="font-bold text-emerald-300 mb-1">
                ✅ Gunakan BUY ORDER (Jangan langsung klik tombol Buy!)
              </div>
              <p className="text-[11px] text-slate-400">
                Harga <em>Instant Buy</em> (Sell Order termurah) biasanya{" "}
                <strong>5%–15% lebih mahal</strong>. Buka Market → cari bahan
                (misal <em>Fine Cloth T4</em>) → klik <strong>Buy Order</strong> →
                pasang harga 1 Silver di atas Buy Order tertinggi (kena 2.5% setup fee),
                lalu tunggu beberapa menit/jam sambil aktivitas lain.
              </p>
            </div>
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3">
              <div className="font-bold text-sky-300 mb-1">
                🚚 Trik Bahan Lebih Murah (Kota Penghasil)
              </div>
              <p className="text-[11px] text-slate-400">
                Kalau mau untung ekstra dan punya Mount angkut (Transport Ox /
                Grizzly Bear): beli <strong>Logs &amp; Cloth</strong> murah di{" "}
                <strong>Lymhurst</strong> (dekat dari FS lewat Blue/Yellow Zone yang
                100% aman dari PK!), atau <strong>Metal Bars</strong> di{" "}
                <strong>Thetford</strong>. Tapi kalau malas jalan jauh, beli di FS
                pakai Buy Order juga sudah bisa untung!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Roadmap Modal Banyak + Premium */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-300 font-bold text-sm">
          <Crown className="w-5 h-5 text-amber-400" />
          3. Strategi Tepat untuk Akun Premium + Silver Banyak (Biar Tidak Boncos!)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
            <div className="text-amber-300 font-bold">
              Fase 1: Naikin Spec Dulu (Tanpa Focus)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Saat spec masih 0, biaya Focus per item sangat boros! Jadi untuk{" "}
              <strong>T4.0 / T4.1 / T5.0</strong> (misal{" "}
              <em>Cleric Robe</em> atau <em>Soldier Helmet</em> atau{" "}
              <em>Pine Planks</em>), craft massal{" "}
              <strong className="text-white">TANPA Focus</strong>.
            </p>
            <p className="text-[11px] text-emerald-300">
              ★ Selalu bawa <strong>Empty Journal</strong> yang sesuai (Imbuer
              untuk Robe/Holy, Blacksmith untuk Helmet/Hammer, Fletcher untuk
              Spear) supaya tetap untung!
            </p>
          </div>

          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
            <div className="text-sky-300 font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              Fase 2: Bakar 10.000 Focus/Hari
            </div>
            <p className="text-slate-300 leading-relaxed">
              Akun Premium dapat <strong>10.000 Focus/hari</strong> (max 30.000).
              Jangan sampai Focus penuh terbuang! Gunakan Focus{" "}
              <strong>HANYA</strong> di:
            </p>
            <ul className="text-[11px] text-slate-300 space-y-1">
              <li>• <strong>Refining Planks T6–T8 / .2–.3</strong> di Fort Sterling, ATAU</li>
              <li>• <strong>Crafting Gear .2 / .3 / T6–T8</strong> yang spec-nya sudah ≥ 40.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
            <div className="text-emerald-300 font-bold flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Fase 3: Rahasia Journal &amp; Study
            </div>
            <p className="text-slate-300 leading-relaxed">
              Banyak pemula bingung: &ldquo;Kok harga jual item pas-pasan dengan modal
              bahan?&rdquo; Jawabannya:{" "}
              <strong className="text-emerald-300">Profitnya ada di RRR + Full Journal!</strong>
            </p>
            <p className="text-[11px] text-slate-400">
              Beli <em>Empty Journal</em> di Market, craft 50–100 item, Journal
              otomatis terisi jadi <em>Full Journal</em>, lalu jual kembali Full
              Journal di Market (atau kasih ke Laborer di Island).
            </p>
          </div>
        </div>
      </div>

      {/* Step 4: Jual Di Mana? */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
        <div className="flex items-center gap-2.5 text-rose-300 font-bold text-sm">
          <PackageCheck className="w-5 h-5" />
          4. Jual Hasil Crafting Di Mana? (Aman vs Untung Besar)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl bg-sky-950/30 border border-sky-500/30 p-4 space-y-2">
            <div className="font-bold text-sky-300 flex items-center justify-between">
              <span>A. Fort Sterling &amp; Royal Cities</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                100% Aman
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Cocok untuk item meta yang dipakai pemain harian:{" "}
              <strong>Cleric Robe, Guardian Helmet, 1H Spear, 1H Holy Staff, Bags, Planks</strong>.
            </p>
            <p className="text-[11px] text-slate-400">
              <strong>Cara jual:</strong> Pasang <strong>Sell Order</strong> (1 silver di
              bawah harga termurah). Jual di Fort Sterling langsung, atau antar lewat
              Blue/Yellow Zone ke Lymhurst/Bridgewatch/Martlock/Thetford kalau harganya
              jauh lebih mahal.
            </p>
          </div>

          <div className="rounded-xl bg-rose-950/25 border border-rose-500/30 p-4 space-y-2">
            <div className="font-bold text-rose-300 flex items-center justify-between">
              <span>B. Caerleon Black Market (BM)</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                ⚠️ Red Zone
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Black Market adalah NPC pembeli terbesar di Albion (untuk mengisi loot
              chest dungeon/mists). Cocok untuk{" "}
              <strong>mass craft T4.0–T6.1</strong> (terutama Hammer, Pike, Scholar Robe,
              Soldier Helmet, Bag, Cape).
            </p>
            <p className="text-[11px] text-amber-200/90 flex items-start gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Wajib hati-hati:</strong> Jalan ke Caerleon melewati Red Zone (ada
                ganker!). Gunakan mount cepat/tanky (Bear/Boar/Stag), jangan bawa semua
                aset sekaligus, atau ikut rombongan Bandit Assault / guild escort!
              </span>
            </p>
          </div>

          <div className="rounded-xl bg-amber-950/20 border border-amber-500/30 p-4 space-y-2">
            <div className="font-bold text-amber-300 flex items-center justify-between">
              <span>C. Jangan Salah Hitung Pajak!</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                Premium = 4%
              </span>
            </div>
            <ul className="text-slate-300 space-y-1.5 text-[11px]">
              <li>
                • <strong>Sell Order (Premium):</strong> 4% Sales Tax + 2.5% Setup Fee ={" "}
                <strong className="text-white">6.5% total</strong>.
              </li>
              <li>
                • <strong>Instant Sell / Direct ke Buy Order BM (Premium):</strong>{" "}
                <strong className="text-emerald-300">Cuma 4% Tax!</strong> (0% Setup Fee).
              </li>
              <li>
                • <strong>Non-Premium:</strong> Sales Tax naik jadi{" "}
                <strong className="text-rose-300">8%</strong> (+2.5% = 10.5% total).
              </li>
            </ul>
            <p className="text-[11px] text-slate-400 pt-1">
              ⚠️ Jangan sering-sering ubah harga Sell Order karena setiap edit/cancel
              bayar Setup Fee 2.5% lagi!
            </p>
          </div>
        </div>
      </div>

      {/* Step 5: Rumus Hitung + Quick Action */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-amber-400" />
            Aturan Emas Sebelum Craft Banyak (Checklist Anti Rugi)
          </div>
          <ol className="text-xs text-slate-300 space-y-1 list-decimal list-inside">
            <li>
              Cek tab <strong>Cari Barang Cuan</strong> atau{" "}
              <strong>Refining Kayu FS</strong> untuk lihat peluang profit live.
            </li>
            <li>
              Klik <strong>Simulasi</strong>, lalu cek harga asli bahan &amp; barang jadi di
              Market Fort Sterling in-game (ketik ulang jika beda dengan AODP).
            </li>
            <li>
              Cek <strong>grafik volume penjualan harian</strong> di market in-game (pastikan
              laku minimal puluhan per hari agar silvermu tidak nyangkut).
            </li>
            <li>
              Pasang <strong>Buy Order</strong> bahan, craft di station FS dengan fee murah
              (cek pajak station di map kota FS!), lalu jual hasilnya.
            </li>
          </ol>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToTab("refining")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 text-xs font-bold cursor-pointer"
          >
            <Trees className="w-4 h-4" />
            Cek Refining Planks FS
          </button>
          <button
            type="button"
            onClick={() => onJumpToTab("finder")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Cari Barang Paling Cuan
          </button>
        </div>
      </div>

      {/* Checklist badge */}
      <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        Semua rumus RRR, Tax 4%/8%, Setup Fee 2.5%, dan Station Nutrition Fee di tools ini sudah mengikuti mekanik resmi Albion Online.
      </div>
    </div>
  );
}
