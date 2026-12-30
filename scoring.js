// Raw values are points for the first six rows, then the number of coins left.
export const categories = ['Blue cards', 'Green cards', 'Yellow cards', 'Guilds', 'Wonders', 'Progress tokens', 'Coin points', 'Military points'];
export const zones = ['Center', '1–2 spaces', '3–5 spaces', '6–8 spaces'];
export const bonuses = [0, 2, 5, 10];
export const defaults = ['Player 1', 'Player 2'];
export const ages = ['Age I', 'Age II', 'Age III'];
export const endings = {
  points: {label: 'Points'},
  military: {label: 'Military', reason: 'Reached the opposing capital'},
  science: {label: 'Science', reason: 'Collected six different science symbols'}
};
export function endingLabel(s) {
  const type = endings[s.mode].label;
  return s.mode === 'military' ? type+' · '+ages[s.age-1] : type;
}
export const empty = (names = defaults) => ({
  names: [...names], values: [Array(7).fill(0), Array(7).fill(0)], zone: 0, final: false,
  mode: 'points', age: 3, victor: null
});
// A points game and the instant victory picker use the same saved score sheet.
export function changeMode(s, mode) {
  if (s.mode === mode) return s;
  return {...s, mode, age:3, victor:null, final:false};
}
export function restore(saved) {
  const s = {...empty(), ...saved};
  // Earlier versions allowed an age selection for science victories.
  if (s.mode === 'science' && (s.age === 1 || s.age === 2)) s.age = 3;
  return valid(s) ? s : empty();
}
export function valid(s) {
  return s && Array.isArray(s.names) && s.names.length === 2 &&
    s.names.every(n=>typeof n === 'string' && n.trim() && n.length <= 18 && !/[\u0000-\u001F\u007F]/.test(n)) &&
    Array.isArray(s.values) && s.values.length===2 &&
    s.values.every(a=>Array.isArray(a) && a.length===7 && a.every(x=>Number.isInteger(x) && x>=0 && x<=999)) &&
    Number.isInteger(s.zone) && Math.abs(s.zone)<=3 && typeof s.final==='boolean' &&
    typeof s.mode==='string' && Object.hasOwn(endings,s.mode) &&
    (s.mode==='military' ? [1,2,3].includes(s.age) : s.age===3) &&
    (s.mode==='points' ? s.victor===null :
      [0,1].includes(s.victor) || (s.victor===null && !s.final));
}
export function score(s) {
  if (s.mode !== 'points') {
    const winner = s.victor;
    const when = s.mode === 'military' ? ' in '+ages[s.age-1] : '';
    const result = winner === null ? 'Choose the winner' :
      s.names[winner]+' wins by '+s.mode+when+'.';
    return {winner, result, blank:false};
  }
  const points = s.values.map((v,i)=>[...v.slice(0,6),Math.floor(v[6]/3),
    (i===0 ? s.zone<0 : s.zone>0) ? bonuses[Math.abs(s.zone)] : 0]);
  const totals = points.map(p=>p.reduce((a,b)=>a+b,0));
  const margin = Math.abs(totals[0]-totals[1]);
  const difference = (totals[0]-totals[1]) || (points[0][0]-points[1][0]);
  const winner = difference===0 ? -1 : difference>0 ? 0 : 1;
  const blank = !s.zone && !s.values.some(side=>side.some(Boolean));
  let result;
  if (!s.final && blank) result='Tap a name or score to edit';
  else if (winner===-1) result=s.final ? 'Shared victory' : 'Scores are tied';
  else {
    const how = margin ? 'by '+margin+(margin===1?' point':' points') : 'on blue card points';
    result = s.names[winner]+(s.final?' wins ':' leads ')+how+(s.final?'.':'');
  }
  return {points,totals,margin,winner,result,blank};
}
export function note(s, row, i) {
  const n = s.values[i][6];
  if(row===6) return n+(n===1?' coin left':' coins left');
  if(row===7 && (i===0 ? s.zone<0 : s.zone>0)) return zones[Math.abs(s.zone)];
  return '';
}
