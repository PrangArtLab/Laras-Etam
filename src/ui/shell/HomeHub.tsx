import { useState } from 'react';
import type { NotationMode } from '../../model/types';
import { getModeTerms } from './terminology';

export interface NewScoreOptions {
  title: string;
  composer: string;
  mode: NotationMode;
  laras: 'slendro' | 'pelog';
  nadaDasar: string;
  timeSig: string;
  instrument: string;
  count: number;
}

interface HomeHubProps {
  onCreate: (opts: NewScoreOptions) => void;
  onOpenFile: () => void;
}

// Beranda tanpa templat lagu. Hanya membuat partitur kosong.
export function HomeHub({ onCreate, onOpenFile }: HomeHubProps) {
  const [title, setTitle] = useState('Komposisi Baru Nusantara');
  const [composer, setComposer] = useState('');
  const [mode, setMode] = useState<NotationMode>('kepatihan');
  const [laras, setLaras] = useState<'slendro' | 'pelog'>('slendro');
  const [nadaDasar, setNadaDasar] = useState('C');
  const [timeSig, setTimeSig] = useState('4/4');
  const [instrument, setInstrument] = useState('saron_barung');
  const [count, setCount] = useState(8);

  const terms = getModeTerms(mode);
  const showLaras = terms.showKepatihan;
  const showNada = terms.showAngka;

  return (
    <section aria-labelledby="home-title" className="space-y-4 text-xs text-[#f8f1e5]">
      <h2 id="home-title" className="font-semibold text-[#f3d06b]">Buat Partitur Baru</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2 space-y-1">
          <span className="text-[#c9b59c]">Judul Karya</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-[#c9b59c]">Pencipta</span>
          <input value={composer} onChange={(e) => setComposer(e.target.value)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-[#c9b59c]">Sistem Notasi</span>
          <select value={mode} onChange={(e) => setMode(e.target.value as NotationMode)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2">
            <option value="kepatihan">Notasi Kepatihan</option>
            <option value="angka">Notasi Angka</option>
            <option value="gabungan">Campuran (Kepatihan + Angka)</option>
          </select>
        </label>
        {showLaras && (
          <label className="space-y-1">
            <span className="text-[#c9b59c]">Laras</span>
            <select value={laras} onChange={(e) => setLaras(e.target.value as 'slendro' | 'pelog')} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2">
              <option value="slendro">Sléndro</option>
              <option value="pelog">Pélog</option>
            </select>
          </label>
        )}
        {showNada && (
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="text-[#c9b59c]">Nada Dasar (Do =)</span>
              <select value={nadaDasar} onChange={(e) => setNadaDasar(e.target.value)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-2 py-2">
                {['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[#c9b59c]">Birama</span>
              <select value={timeSig} onChange={(e) => setTimeSig(e.target.value)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-2 py-2">
                {['4/4', '3/4', '2/4', '6/8'].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
          </div>
        )}
        <label className="space-y-1">
          <span className="text-[#c9b59c]">Instrumen Awal</span>
          <input value={instrument} onChange={(e) => setInstrument(e.target.value)} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-[#c9b59c]">Jumlah {terms.unit} Awal</span>
          <input type="number" min={1} max={64} value={count} onChange={(e) => setCount(Math.max(1, Math.min(64, Number(e.target.value) || 1)))} className="w-full rounded-lg border border-[#4b3020] bg-[#1a0f09] px-3 py-2" />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onCreate({ title, composer, mode, laras, nadaDasar, timeSig, instrument, count })} className="rounded-xl bg-[#d4af37] px-4 py-2 font-bold text-[#1a0f09]">
          Buat Lembar Partitur Baru
        </button>
        <button type="button" onClick={onOpenFile} className="rounded-xl border border-[#4b3020] bg-[#2f1d13] px-4 py-2">
          Buka Berkas
        </button>
      </div>
    </section>
  );
}
