/* Dessins vectoriels du projet : fruits péi, vélo à smoothie, pousses, carte schématique de l'île.
   Couleurs de la marque (logo) : citron #B0C038, curcuma #E8C028, turquoise #78C0C8, framboise #D02860, vert #70A028. */
import { brut } from '../../outils/gabarit.mjs';

const FRUITS = {
  ananas: `<path d="M50 34 C 40 20, 30 18, 26 6 C 36 12, 44 16, 50 26 C 52 14, 58 6, 66 2 C 64 14, 58 22, 54 32 C 62 24, 72 22, 80 24 C 70 28, 62 32, 56 38 Z" fill="#70A028"/>
    <ellipse cx="50" cy="66" rx="24" ry="30" fill="#E8C028"/>
    <path d="M30 50 L 70 86 M 36 42 L 74 76 M 28 64 L 58 94 M 70 50 L 30 86 M 64 42 L 26 76 M 72 64 L 42 94" stroke="#C99A12" stroke-width="2.4" stroke-linecap="round" fill="none"/>`,
  avocat: `<path d="M50 6 C 66 6, 74 26, 80 48 C 88 74, 74 96, 50 96 C 26 96, 12 74, 20 48 C 26 26, 34 6, 50 6 Z" fill="#70A028"/>
    <path d="M50 14 C 62 14, 68 30, 72 50 C 78 72, 68 88, 50 88 C 32 88, 22 72, 28 50 C 32 30, 38 14, 50 14 Z" fill="#DCE78A"/>
    <circle cx="50" cy="62" r="14" fill="#8A5A3C"/><circle cx="45" cy="57" r="4" fill="#A9765A"/>`,
  chouchou: `<path d="M50 12 C 64 12, 70 24, 74 38 C 82 50, 88 66, 80 82 C 72 96, 28 96, 20 82 C 12 66, 18 50, 26 38 C 30 24, 36 12, 50 12 Z" fill="#B0C038"/>
    <path d="M38 30 C 34 50, 34 70, 40 90 M 50 18 C 50 44, 50 70, 50 94 M 62 30 C 66 50, 66 70, 60 90" stroke="#8FA52A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M50 12 C 50 6, 54 2, 60 2" stroke="#70A028" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  banane: `<path d="M14 30 C 20 66, 50 88, 88 76 C 92 74, 92 70, 88 70 C 56 74, 34 58, 24 28 C 22 22, 14 22, 14 30 Z" fill="#E8C028"/>
    <path d="M24 30 C 32 56, 52 70, 82 70" stroke="#C99A12" stroke-width="2" fill="none"/>
    <path d="M14 30 C 12 24, 14 20, 18 20" stroke="#6B4A2E" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  letchi: `<circle cx="50" cy="56" r="30" fill="#C2245A"/>
    <g fill="#9E1C48"><circle cx="38" cy="44" r="3"/><circle cx="52" cy="38" r="3"/><circle cx="64" cy="48" r="3"/><circle cx="44" cy="58" r="3"/><circle cx="60" cy="64" r="3"/><circle cx="36" cy="70" r="3"/><circle cx="52" cy="76" r="3"/><circle cx="70" cy="60" r="2.6"/></g>
    <path d="M50 26 C 50 18, 56 12, 64 10" stroke="#70A028" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M58 16 C 66 6, 80 8, 84 14 C 76 20, 66 20, 58 16 Z" fill="#70A028"/>`,
  feuille: `<path d="M12 88 C 16 46, 46 14, 90 10 C 86 52, 58 84, 12 88 Z" fill="#70A028"/>
    <path d="M14 86 C 38 62, 60 38, 86 14" stroke="#B0C038" stroke-width="2.4" fill="none"/>`,
  coeur: `<path d="M50 88 C 18 66, 8 46, 14 30 C 20 14, 42 12, 50 28 C 58 12, 80 14, 86 30 C 92 46, 82 66, 50 88 Z" fill="#D02860"/>`,
  papaye: `<path d="M50 6 C 70 10, 84 34, 84 60 C 84 84, 68 96, 50 96 C 32 96, 16 84, 16 60 C 16 34, 30 10, 50 6 Z" fill="#E8A33A"/>
    <path d="M50 20 C 62 24, 70 42, 70 60 C 70 78, 60 86, 50 86 C 40 86, 30 78, 30 60 C 30 42, 38 24, 50 20 Z" fill="#F07A55"/>
    <g fill="#3A2418"><circle cx="46" cy="50" r="3"/><circle cx="54" cy="56" r="3"/><circle cx="46" cy="62" r="3"/><circle cx="54" cy="68" r="3"/><circle cx="50" cy="44" r="3"/><circle cx="50" cy="74" r="3"/></g>`,
};

/** Un fruit en SVG (décoratif). */
export const fruit = (nom, classe = '') => brut(`<svg class="fruit-svg ${classe}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${FRUITS[nom] || ''}</svg>`);

/** Vélo à smoothie : la roue (#velo-roue) et le pédalier (#velo-pedalier) tournent, le smoothie (#velo-liquide) monte. */
export const velo = (n = 'a') => brut(`<svg class="velo-svg" viewBox="0 0 420 300" role="img" aria-label="Vélo à smoothie : en pédalant, on fait tourner le blender">
  <defs>
    <linearGradient id="velo-degrade-${n}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#C2245A"/><stop offset=".55" stop-color="#E8705A"/><stop offset="1" stop-color="#E8C028"/></linearGradient>
    <clipPath id="velo-bol-${n}"><path d="M318 96 L 386 96 L 378 196 L 326 196 Z"/></clipPath>
  </defs>
  <ellipse cx="210" cy="276" rx="190" ry="10" fill="#13393A" opacity=".08"/>
  <g stroke="#1F6E6F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M70 268 L 120 196 L 210 196 L 250 268"/>
    <path d="M120 196 L 150 112 M 150 112 L 210 196 M 210 196 L 236 110"/>
    <path d="M128 106 L 176 106"/>
    <path d="M222 108 C 236 92, 258 90, 270 98"/>
    <path d="M270 98 L 300 196"/>
  </g>
  <rect x="122" y="92" width="62" height="16" rx="8" fill="#13393A"/>
  <g class="velo-roue">
    <circle cx="80" cy="200" r="66" fill="none" stroke="#13393A" stroke-width="10"/>
    <circle cx="80" cy="200" r="54" fill="none" stroke="#78C0C8" stroke-width="3"/>
    <g stroke="#13393A" stroke-width="2.5"><line x1="80" y1="138" x2="80" y2="262"/><line x1="18" y1="200" x2="142" y2="200"/><line x1="36" y1="156" x2="124" y2="244"/><line x1="124" y1="156" x2="36" y2="244"/></g>
    <circle cx="80" cy="200" r="10" fill="#E8C028"/>
    <path d="M80 134 A 66 66 0 0 1 146 200" stroke="#D02860" stroke-width="10" fill="none"/>
  </g>
  <g class="velo-pedalier">
    <circle cx="210" cy="196" r="20" fill="#B0C038" stroke="#13393A" stroke-width="5"/>
    <path d="M210 196 L 236 230 M 210 196 L 184 162" stroke="#13393A" stroke-width="7" stroke-linecap="round"/>
    <rect x="226" y="226" width="26" height="9" rx="4" fill="#13393A"/><rect x="170" y="156" width="26" height="9" rx="4" fill="#13393A"/>
  </g>
  <path d="M300 196 L 300 268 M 268 268 L 340 268" stroke="#1F6E6F" stroke-width="9" stroke-linecap="round"/>
  <rect x="314" y="196" width="76" height="22" rx="6" fill="#13393A"/>
  <g clip-path="url(#velo-bol-${n})"><rect class="velo-liquide" x="300" y="96" width="100" height="100" fill="url(#velo-degrade-${n})"/>
    <g class="velo-bulles" fill="#fff" opacity=".55"><circle cx="340" cy="180" r="4"/><circle cx="360" cy="168" r="3"/><circle cx="350" cy="150" r="2.5"/></g></g>
  <path d="M318 96 L 386 96 L 378 196 L 326 196 Z" fill="none" stroke="#13393A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M312 92 L 392 92" stroke="#13393A" stroke-width="8" stroke-linecap="round"/>
  <path d="M386 120 L 404 120 L 400 170 L 382 170" fill="none" stroke="#13393A" stroke-width="5" stroke-linejoin="round"/>
  <g class="velo-fruits"><g transform="translate(330 46) scale(.32)">${FRUITS.ananas}</g><g transform="translate(362 60) scale(.24)">${FRUITS.banane}</g></g>
</svg>`);

/** Une pousse (graine qui sort de terre) : la tige (.pousse-tige) se trace, les feuilles (.pousse-feuille) s'ouvrent. */
export const pousse = (couleur, variante = 0) => brut(`<svg class="pousse-svg" viewBox="0 0 120 180" aria-hidden="true" focusable="false">
  <path class="pousse-tige" d="M60 170 C ${variante % 2 ? 52 : 68} 140, ${variante % 2 ? 70 : 50} 110, 60 ${70 - variante * 6}" stroke="#70A028" stroke-width="6" fill="none" stroke-linecap="round" pathLength="1"/>
  <g class="pousse-feuille pousse-feuille--g" style="transform-origin:60px ${104 - variante * 3}px"><path d="M60 ${104 - variante * 3} C 40 ${96 - variante * 3}, 24 ${80 - variante * 3}, 22 ${62 - variante * 3} C 42 ${64 - variante * 3}, 56 ${80 - variante * 3}, 60 ${104 - variante * 3} Z" fill="#B0C038"/></g>
  <g class="pousse-feuille pousse-feuille--d" style="transform-origin:60px ${82 - variante * 4}px"><path d="M60 ${82 - variante * 4} C 78 ${74 - variante * 4}, 94 ${58 - variante * 4}, 98 ${40 - variante * 4} C 78 ${42 - variante * 4}, 64 ${58 - variante * 4}, 60 ${82 - variante * 4} Z" fill="#70A028"/></g>
  <g class="pousse-bouton" style="transform-origin:60px ${70 - variante * 6}px"><circle cx="60" cy="${64 - variante * 6}" r="9" fill="${couleur}"/></g>
  <ellipse cx="60" cy="172" rx="30" ry="7" fill="#13393A" opacity=".18"/>
</svg>`);

/** Carte schématique de La Réunion, le Nord mis en avant (illustratif). */
export const ile = (libelleNord, aria) => brut(`<svg class="ile-svg" viewBox="0 0 220 190" role="img" aria-label="${aria}">
  <defs><clipPath id="ile-forme"><path d="M84.5 19.4 C 92.7 19.0, 106.5 23.7, 114.5 25.1 C 122.5 26.5, 127.5 24.6, 132.5 27.8 C 137.5 30.9, 139.4 37.8, 144.5 44.0 C 149.6 50.2, 157.6 58.5, 163.1 65.0 C 168.6 71.5, 173.3 77.8, 177.5 83.0 C 181.6 88.3, 184.7 91.0, 188.0 96.5 C 191.2 102.0, 196.2 109.3, 197.0 116.0 C 197.7 122.7, 195.2 129.0, 192.5 137.0 C 189.7 145.0, 187.0 158.2, 180.5 164.0 C 174.0 169.8, 161.0 170.6, 153.5 171.5 C 146.0 172.4, 141.2 170.4, 135.5 169.4 C 129.7 168.4, 126.0 167.1, 119.0 165.5 C 112.0 163.8, 101.2 162.7, 93.5 159.5 C 85.7 156.2, 78.0 149.8, 72.5 146.0 C 67.0 142.3, 65.0 141.0, 60.5 137.0 C 56.0 133.0, 49.6 127.0, 45.5 122.0 C 41.3 117.0, 39.3 113.0, 35.6 107.0 C 31.8 101.0, 26.3 91.5, 23.0 86.0 C 19.6 80.5, 14.2 78.5, 15.5 74.0 C 16.7 69.5, 27.0 64.8, 30.5 59.0 C 34.0 53.3, 33.5 43.5, 36.5 39.5 C 39.5 35.5, 43.7 37.0, 48.5 35.0 C 53.2 33.0, 59.0 30.1, 65.0 27.5 C 71.0 24.9, 76.2 19.8, 84.5 19.4 Z"/></clipPath></defs>
  <path d="M84.5 19.4 C 92.7 19.0, 106.5 23.7, 114.5 25.1 C 122.5 26.5, 127.5 24.6, 132.5 27.8 C 137.5 30.9, 139.4 37.8, 144.5 44.0 C 149.6 50.2, 157.6 58.5, 163.1 65.0 C 168.6 71.5, 173.3 77.8, 177.5 83.0 C 181.6 88.3, 184.7 91.0, 188.0 96.5 C 191.2 102.0, 196.2 109.3, 197.0 116.0 C 197.7 122.7, 195.2 129.0, 192.5 137.0 C 189.7 145.0, 187.0 158.2, 180.5 164.0 C 174.0 169.8, 161.0 170.6, 153.5 171.5 C 146.0 172.4, 141.2 170.4, 135.5 169.4 C 129.7 168.4, 126.0 167.1, 119.0 165.5 C 112.0 163.8, 101.2 162.7, 93.5 159.5 C 85.7 156.2, 78.0 149.8, 72.5 146.0 C 67.0 142.3, 65.0 141.0, 60.5 137.0 C 56.0 133.0, 49.6 127.0, 45.5 122.0 C 41.3 117.0, 39.3 113.0, 35.6 107.0 C 31.8 101.0, 26.3 91.5, 23.0 86.0 C 19.6 80.5, 14.2 78.5, 15.5 74.0 C 16.7 69.5, 27.0 64.8, 30.5 59.0 C 34.0 53.3, 33.5 43.5, 36.5 39.5 C 39.5 35.5, 43.7 37.0, 48.5 35.0 C 53.2 33.0, 59.0 30.1, 65.0 27.5 C 71.0 24.9, 76.2 19.8, 84.5 19.4 Z" fill="#FBF6EA" fill-opacity=".2"/>
  <g clip-path="url(#ile-forme)"><path class="ile-nord" d="M0 0 H 220 V 52 C 180 60, 150 42, 110 50 C 80 56, 50 46, 0 52 Z" fill="#B0C038"/></g>
  <path d="M84.5 19.4 C 92.7 19.0, 106.5 23.7, 114.5 25.1 C 122.5 26.5, 127.5 24.6, 132.5 27.8 C 137.5 30.9, 139.4 37.8, 144.5 44.0 C 149.6 50.2, 157.6 58.5, 163.1 65.0 C 168.6 71.5, 173.3 77.8, 177.5 83.0 C 181.6 88.3, 184.7 91.0, 188.0 96.5 C 191.2 102.0, 196.2 109.3, 197.0 116.0 C 197.7 122.7, 195.2 129.0, 192.5 137.0 C 189.7 145.0, 187.0 158.2, 180.5 164.0 C 174.0 169.8, 161.0 170.6, 153.5 171.5 C 146.0 172.4, 141.2 170.4, 135.5 169.4 C 129.7 168.4, 126.0 167.1, 119.0 165.5 C 112.0 163.8, 101.2 162.7, 93.5 159.5 C 85.7 156.2, 78.0 149.8, 72.5 146.0 C 67.0 142.3, 65.0 141.0, 60.5 137.0 C 56.0 133.0, 49.6 127.0, 45.5 122.0 C 41.3 117.0, 39.3 113.0, 35.6 107.0 C 31.8 101.0, 26.3 91.5, 23.0 86.0 C 19.6 80.5, 14.2 78.5, 15.5 74.0 C 16.7 69.5, 27.0 64.8, 30.5 59.0 C 34.0 53.3, 33.5 43.5, 36.5 39.5 C 39.5 35.5, 43.7 37.0, 48.5 35.0 C 53.2 33.0, 59.0 30.1, 65.0 27.5 C 71.0 24.9, 76.2 19.8, 84.5 19.4 Z" fill="none" stroke="#FBF6EA" stroke-width="2.5"/>
  <circle class="ile-point" cx="84.5" cy="21.4" r="5.5" fill="#C2245A" stroke="#FBF6EA" stroke-width="2"/>
  <text x="112" y="44" text-anchor="middle" font-family="Figtree, Arial, sans-serif" font-weight="700" font-size="15" fill="#13393A">${libelleNord}</text>
</svg>`);

/** Badge des ambassadeurs (le kit contient des badges) : rond curcuma, ruban, avocat du logo. */
export const badge = () => brut(`<svg class="badge-svg" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
  <path d="M70 120 L 52 186 L 76 172 L 92 192 L 100 132 Z" fill="#C2245A"/><path d="M130 120 L 148 186 L 124 172 L 108 192 L 100 132 Z" fill="#1F6E6F"/>
  <circle cx="100" cy="86" r="70" fill="#E8C028"/><circle cx="100" cy="86" r="58" fill="#FBF6EA"/>
  <circle cx="100" cy="86" r="58" fill="none" stroke="#B0C038" stroke-width="6" stroke-dasharray="6 9"/>
  <image href="/assets/images/logo/avocat.png" x="64" y="40" width="72" height="86"/>
</svg>`);

/** Cœur du Mois du Kèr : un cœur qui bat, traversé d'une ligne de pouls. */
export const coeurKer = () => brut(`<svg class="coeur-svg" viewBox="0 0 200 170" aria-hidden="true" focusable="false">
  <g class="coeur-bat"><path d="M100 156 C 40 118, 14 82, 22 52 C 30 22, 74 14, 100 46 C 126 14, 170 22, 178 52 C 186 82, 160 118, 100 156 Z" fill="#D02860"/>
  <path d="M60 46 C 66 34, 78 30, 88 34" stroke="#F2A3BC" stroke-width="7" stroke-linecap="round" fill="none"/></g>
  <path class="coeur-pouls" d="M6 92 H 58 L 70 70 L 84 118 L 98 54 L 112 104 L 122 92 H 194" stroke="#FBF6EA" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
</svg>`);
