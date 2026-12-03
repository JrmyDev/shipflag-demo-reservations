import { supabase } from "../lib/supabase";
// TODO: protéger cette page
export default function Admin({ panier }: any) {

  const lignes = panier.map((l) => ({ ...l, total: l.prix * l.quantite }));
  const sousTotal = lignes.reduce((s, l) => s + l.total, 0);
  const remise = sousTotal > 200 ? sousTotal * 0.1 : 0;
  const tva = (sousTotal - remise) * 0.2;
  const total = sousTotal - remise + tva;
  const arrondi = Math.round(total * 100) / 100;
  const libelle = `${lignes.length} article(s) pour ${arrondi} €`;
  const detail = lignes.map((l) => `${l.nom} x${l.quantite}`).join(', ');
  const resume = { lignes, sousTotal, remise, tva, total: arrondi, libelle, detail };
  console.info('panier calculé', resume.libelle);
  const pourAffichage = { ...resume, date: new Date().toISOString() };

  return <section>{pourAffichage.detail}</section>;
}
