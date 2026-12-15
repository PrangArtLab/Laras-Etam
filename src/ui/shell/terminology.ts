// Istilah per mode notasi. Mode angka hanya memakai Birama/Ketukan,
// kepatihan hanya Gatra/Sabetan, dan blend menampilkan keduanya.
import type { NotationMode } from '../../model/types';

export interface ModeTerms {
  unit: string;       // satuan bagian: Gatra / Birama
  beat: string;       // satuan ketukan: Sabetan / Ketukan
  showKepatihan: boolean;
  showAngka: boolean;
}

export function getModeTerms(mode: NotationMode): ModeTerms {
  if (mode === 'angka') {
    return { unit: 'Birama', beat: 'Ketukan', showKepatihan: false, showAngka: true };
  }
  if (mode === 'kepatihan') {
    return { unit: 'Gatra', beat: 'Sabetan', showKepatihan: true, showAngka: false };
  }
  return { unit: 'Gatra / Birama', beat: 'Sabetan / Ketukan', showKepatihan: true, showAngka: true };
}
