import {test} from 'node:test';
import assert from 'node:assert/strict';
import {empty,valid,score} from '../scoring.js';
test('only full sets of three coins score',()=>{
  for (let n=0;n<51;n++){
    const s=empty();
    s.values[0][6]=n;
    assert.equal(score(s).totals[0],Math.floor(n/3));
  }
});
test('only the leading side scores military points',()=>{
  const expected=[[10,0],[5,0],[2,0],[0,0],[0,2],[0,5],[0,10]];
  for(let i=0;i<7;i++)assert.deepEqual(score({...empty(),zone:i-3}).totals,expected[i]);
});
test('blue points break a tie and equal blue points share it',()=>{
  const s=empty();
  s.values[0][0]=6;
  s.values[1][1]=6;
  assert.equal(score(s).winner,0);
  s.values.reverse();
  assert.equal(score(s).winner,1);
  s.values[0]=s.values[1].slice();
  assert.equal(score(s).winner,-1);
});
test('reject invalid score imports',()=>{
  const s=empty();
  assert.ok(valid(s));
  assert.ok(!valid({...s,zone:4}));
  assert.ok(!valid({...s,names:['One']}));
  s.values[1][5]=-1;
  assert.ok(!valid(s));
});
