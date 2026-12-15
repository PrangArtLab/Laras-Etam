// Sepuluh grup menu sesuai spesifikasi navigasi.
export const RIBBON_TABS = [
  { id: 'berkas', label: '1. Berkas' },
  { id: 'beranda', label: '2. Beranda' },
  { id: 'masukan', label: '3. Masukan Notasi' },
  { id: 'simbol', label: '4. Tanda & Simbol' },
  { id: 'teks', label: '5. Teks & Keterangan' },
  { id: 'pemutaran', label: '6. Pemutaran Musik' },
  { id: 'tataletak', label: '7. Tata Letak' },
  { id: 'tampilan_notasi', label: '8. Tampilan Notasi' },
  { id: 'tinjauan', label: '9. Tinjauan & Revisi' },
  { id: 'tampilan_kerja', label: '10. Tampilan Kerja' },
] as const;

export type RibbonTabId = (typeof RIBBON_TABS)[number]['id'];

export function nextRibbonTab(current: RibbonTabId, key: string): RibbonTabId {
  const idx = RIBBON_TABS.findIndex((t) => t.id === current);
  if (key === 'ArrowRight') return RIBBON_TABS[(idx + 1) % RIBBON_TABS.length].id;
  if (key === 'ArrowLeft') return RIBBON_TABS[(idx - 1 + RIBBON_TABS.length) % RIBBON_TABS.length].id;
  if (key === 'Home') return RIBBON_TABS[0].id;
  if (key === 'End') return RIBBON_TABS[RIBBON_TABS.length - 1].id;
  return current;
}
