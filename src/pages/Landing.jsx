import React from 'react';
import { Brush, PencilLine, Star, Trophy } from 'lucide-react';
import DownloadPanel from '../components/DownloadPanel';

const features = [
  { icon: PencilLine, title: 'Tebalkan garis', text: 'Ikuti garis putus-putus untuk mengenal bentuk hewan.', tint: 'bg-[#DCE9FF] text-[#2563EB]' },
  { icon: Brush, title: 'Gambar sendiri', text: 'Berkreasi di kanvas kosong dengan tiga ukuran pensil.', tint: 'bg-[#FFE4D1] text-[#C2410C]' },
  { icon: Star, title: 'Nilai otomatis', text: 'Model di dalam HP menilai kemiripan gambar dan memberi bintang.', tint: 'bg-[#FFF0BF] text-[#92600A]' },
  { icon: Trophy, title: 'Poin dan hadiah', text: 'Kumpulkan poin, lihat peringkat, dan hias profilmu.', tint: 'bg-[#EDE4FF] text-[#6D28D9]' },
];

const screens = [
  { file: 'beranda', alt: 'Beranda AniDraw dengan tombol Mulai Menggambar' },
  { file: 'mode', alt: 'Pilihan mode Ayo Tebalkan dan Gambar Sendiri' },
  { file: 'kanvas', alt: 'Kanvas dengan gambar ikan dan alat pensil' },
  { file: 'hasil', alt: 'Layar hasil dengan bintang dan persentase kemiripan' },
];

const steps = [
  'Tekan "Unduh untuk Android" di HP, lalu buka berkas yang terunduh.',
  'Jika diminta, izinkan pemasangan dari browser tersebut.',
  'Tekan "Pasang", lalu buka AniDraw.',
  'Versi baru akan ditawarkan langsung di dalam aplikasi.',
];

const card = 'rounded-3xl border-[3px] border-[#CFE0FB] bg-white shadow-[0_5px_0_#CFE0FB]';
const heading = 'font-heading text-3xl md:text-4xl font-extrabold text-center';

const Landing = () => (
  <div lang="id" className="bg-[#EAF3FF] text-[#14224A]">
    <section id="unduh" className="max-w-5xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center gap-10 text-center md:text-left scroll-mt-24">
      <img src="/anidraw/icon.png" alt="Maskot gajah AniDraw" width="224" height="224" className="w-44 h-44 md:w-56 md:h-56 rounded-[44px] shadow-[0_8px_0_#CFE0FB]" />
      <div className="space-y-5 flex-1">
        <h1 className="font-heading text-6xl md:text-7xl font-extrabold text-[#2563EB]">AniDraw</h1>
        <p className="text-xl font-bold text-[#4A5878]">
          Ayo belajar menggambar hewan lucu dengan cara yang menyenangkan!
        </p>
        <DownloadPanel />
        <p className="text-sm font-bold text-[#4A5878]">
          Untuk HP Android 7.0 ke atas. Perlu internet dan akun untuk bermain.
        </p>
      </div>
    </section>

    <section aria-labelledby="fitur" className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <h2 id="fitur" className={heading}>Belajar sambil bermain</h2>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text, tint }) => (
          <li key={title} className={`${card} p-5 space-y-3`}>
            <span className={`inline-flex w-12 h-12 items-center justify-center rounded-2xl ${tint}`}>
              <Icon aria-hidden="true" className="w-6 h-6" />
            </span>
            <h3 className="font-heading text-xl font-bold">{title}</h3>
            <p className="font-semibold text-[#4A5878]">{text}</p>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="layar" className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <h2 id="layar" className={heading}>Intip permainannya</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {screens.map(({ file, alt }) => (
          <img key={file} src={`/anidraw/${file}.png`} alt={alt} width="1398" height="645" loading="lazy" className={`${card} w-full h-auto overflow-hidden`} />
        ))}
      </div>
    </section>

    <section aria-labelledby="pasang" className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <h2 id="pasang" className={heading}>Cara memasang</h2>
      <ol className={`${card} p-6 space-y-4`}>
        {steps.map((step, index) => (
          <li key={step} className="flex gap-4 items-start font-bold">
            <span className="flex-none w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="rounded-2xl bg-[#FFF3C4] border-[3px] border-[#F2C94C] p-4 text-center font-bold text-[#7A4B00]">
        Untuk Ayah dan Bunda: dampingi anak saat memasang dan membuat akun, ya.
      </p>
    </section>
  </div>
);

export default Landing;
