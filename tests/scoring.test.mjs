import {test} from 'node:test';
import assert from 'node:assert/strict';
import {empty,valid,score,restore,changeMode,endingLabel} from '../scoring.js';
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

test('pre-update games retain points and reopen as Age III',()=>{
  const old={names:['A','B'],values:[[4,0,0,0,0,0,0],[0,0,0,0,0,0,3]],zone:1,final:true};
  const game=restore(old);
  assert.equal(game.mode,'points');
  assert.equal(game.age,3);
  assert.equal(game.final,true);
  assert.deepEqual(score(game).totals,[4,3]);
});
test('instant results use the chosen winner and age, independent of points',()=>{
  const game=empty(['A','B']);
  game.values[0][0]=29;
  game.zone=-3;
  for (const mode of ['science','military']){
    const draft=changeMode(game,mode);
    assert.equal(score(draft).winner,null);
    assert.equal(valid({...draft,final:true}),false);
    for(const victor of [0,1])for(const age of mode==='military'?[1,2,3]:[3]){
      const s={...draft,age,victor,final:true};
      assert.ok(valid(s));
      assert.deepEqual(restore(JSON.parse(JSON.stringify(s))),s);
      assert.equal(score(s).winner,victor);
      assert.equal(score(s).totals,undefined);
      assert.equal(score(s).blank,false);
      const label=mode==='military'?'Military · Age '+'I'.repeat(age):'Science';
      assert.equal(endingLabel(s),label);
      const ending=mode==='military'?'military in Age '+'I'.repeat(age):'science';
      assert.equal(score(s).result,s.names[victor]+' wins by '+ending+'.');
      assert.deepEqual(changeMode(s,'points'),game);
    }
  }
});
test('older science results keep the winner and scores without showing an age',()=>{
  for(const age of [1,2]){
    const old={...empty(['A','B']),mode:'science',age,victor:1,final:true};
    old.values[1][2]=6;
    assert.equal(valid(old),false);
    const updated=restore(old);
    assert.deepEqual(updated,{...old,age:3});
    assert.equal(endingLabel(updated),'Science');
    assert.equal(score(updated).result,'B wins by science.');
    const military={...old,mode:'military'};
    assert.equal(changeMode(military,'science').age,3);
    assert.equal(changeMode(military,'points').age,3);
    assert.equal(endingLabel(changeMode(updated,'points')),'Points');
  }
});
test('a new game defaults to Age III points and invalid results are rejected',()=>{
  const s=empty();
  assert.equal(endingLabel(s),'Points');
  assert.equal(s.mode,'points');
  assert.equal(s.age,3);
  assert.equal(valid({...s,age:2}),false);
  assert.equal(valid({...s,mode:'other'}),false);
  assert.equal(valid({...s,mode:'military',age:4}),false);
  assert.equal(valid({...s,mode:'science',victor:2}),false);
});
