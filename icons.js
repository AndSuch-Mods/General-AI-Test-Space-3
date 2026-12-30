const makeIcon = (color,paths)=>'<svg viewBox="0 0 36 36" class="ico" fill="none" stroke="'+color+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.25" aria-hidden="true">'+paths+'</svg>';
function cards(c){
  return makeIcon(c,'<rect x="4" y="7.5" width="17" height="24" rx="3.5" transform="rotate(-12 12.5 19.5)" stroke="none" fill="'+c+'" fill-opacity=".56"/><rect x="11" y="3" width="20.5" height="28" rx="4" stroke="#07151c" stroke-width="2.2" fill="'+c+'"/>');
}
const wonder=makeIcon('#e6c69c','<path d="m2 12 16-9 16 9z" fill="#e6c69c" fill-opacity=".18"/><path d="M6 16h24M6 28h24M3 32h30M8 16v12m6.66-12v12m6.67-12v12M28 16v12"/><circle cx="18" cy="8.9" r="1" fill="#e6c69c" stroke="none"/>');
const progress=makeIcon('#79d5bf','<circle cx="18" cy="18" r="15" fill="#79d5bf" fill-opacity=".09"/><path d="M18 8.5 21 15l6.5 3-6.5 3-3 6.5-3-6.5-6.5-3 6.5-3z" fill="#79d5bf" fill-opacity=".55" stroke-width="1.6"/>');
const coins=makeIcon('#f3c467','<g fill="#f3c467" fill-opacity=".13"><path d="M3.5 22v5.5c0 3 5 5 11 5 5 0 9.5-1.5 10.7-4"/><path d="M3.5 16v6c0 3 5 5 11 5s11-2 11-5v-6"/><ellipse cx="14.5" cy="16" rx="11" ry="4.8"/><path d="M10 7.8v3.6M32 7.8v11c0 2-2.3 3.5-6.5 4.5M32 13.3c0 2.1-2.4 3.8-6.5 4.6"/><ellipse cx="21" cy="7.8" rx="11" ry="4.6"/></g>');
const shield=makeIcon('#fc9087','<path d="M18 2.8 31 8v8c0 7.3-6.5 13.4-13 17C11.5 29.4 5 23.3 5 16V8z" fill="#ef766e" fill-opacity=".13"/><path d="M18 7.3v20.3c4.2-2.7 8.6-7 8.6-12.4v-4.6z" stroke="none" fill="#fc9087" fill-opacity=".8"/>');
const laurel = '<svg class="laurel" width="45" height="48" viewBox="0 0 45 48" fill="#e6ba70"><path d="M38 45C9 39 3 17 14 4" fill="none" stroke="#e6ba70" stroke-width="1.5"/><path d="M10 14Q9 5 18 1Q18 9 10 14M9 21Q2 18 4 8Q10 12 9 21M10 22Q12 13 21 12Q18 20 10 22M13 30Q4 30 1 20Q9 21 13 30M15 30Q14 22 22 18Q22 26 15 30M21 38Q12 40 6 33Q15 31 21 38M23 37Q18 31 24 24Q28 30 23 37M32 43Q25 49 15 43Q24 39 32 43M34 42Q26 38 29 30Q36 34 34 42"/></svg>';

export {laurel};
export const icons=[cards('#68adff'),cards('#71cf8e'),cards('#ffda63'),cards('#b397ff'),wonder,progress,coins,shield];
