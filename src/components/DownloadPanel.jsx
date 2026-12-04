import React, { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { fetchLatestRelease } from '../services/release';

const button =
  'inline-flex items-center justify-center gap-3 min-h-16 px-8 rounded-3xl text-xl font-bold font-heading';

const DownloadPanel = () => {
  const [state, setState] = useState({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchLatestRelease()
      .then((release) => active && setState(release ? { status: 'ready', release } : { status: 'soon' }))
      .catch((error) => {
        console.error('Release feed:', error);
        if (active) setState({ status: 'error' });
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setState({ status: 'loading' });
    setAttempt((n) => n + 1);
  };

  if (state.status === 'ready') {
    const { release } = state;
    return (
      <div className="space-y-3">
        <a href={release.url} className={`${button} bg-[#2563EB] text-white shadow-[0_6px_0_#1741A6] hover:brightness-110 active:translate-y-1`}>
          <Download aria-hidden="true" className="w-6 h-6" />
          Unduh untuk Android
        </a>
        <p className="font-bold text-[#4A5878]">
          Versi {release.version} · {release.sizeMb} MB ·{' '}
          {release.releasedAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <details className="text-sm text-[#4A5878]">
          <summary className="cursor-pointer font-bold">Catatan rilis dan checksum</summary>
          <ul className="mt-2 list-disc pl-5">
            {release.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-2 break-all font-mono text-xs">SHA-256: {release.sha256}</p>
        </details>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="space-y-3" role="alert">
        <button type="button" onClick={retry} className={`${button} bg-white text-[#14224A] shadow-[0_6px_0_#CFE0FB]`}>
          Coba lagi
        </button>
        <p className="font-bold text-[#B91C1C]">Info unduhan belum bisa dimuat. Periksa koneksi internetmu.</p>
      </div>
    );
  }

  const loading = state.status === 'loading';
  return (
    <p role="status" className={`${button} bg-[#E3E8F2] text-[#45506B]`}>
      {loading && <Loader2 aria-hidden="true" className="w-6 h-6 animate-spin" />}
      {loading ? 'Memuat...' : 'Segera hadir'}
    </p>
  );
};

export default DownloadPanel;
