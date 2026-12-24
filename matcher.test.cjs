const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('./catalog.cjs');
const engine = require('./matcher.cjs').createEngine(data);

const cases = [
  ['Local English wiring', 'fix house wiring', 'Manvi','training','local','manvi-electrician'],
  ['Local Kannada wiring', 'ವಿದ್ಯುತ್ ವೈರಿಂಗ್', 'Maski','training','local','maski-electrician'],
  ['Local bilingual wiring', 'ಮನೆ wiring', 'Mudgal','training','local','mudgal-electrician'],
  ['Local course missing', 'ಕಂಪ್ಯೂಟರ್ ಮತ್ತು ಟೈಪಿಂಗ್', 'Maski','training','local',null],
  ['Cross-area computer trade', 'ಕಂಪ್ಯೂಟರ್ ಮತ್ತು ಟೈಪಿಂಗ್', 'Maski','training','open','raichur-copa'],
  ['Electronics in Lingasugur', 'fix radio electronics', 'Lingasugur','training','local','lingasugur-electronic'],
  ['Bike course in Raichur', 'bike engine repair', 'Raichur','training','local','raichur-motor'],
  ['Cooling course in Devadurga', 'fridge refrigeration', 'Devadurga','training','local','devadurga-cooling'],
  ['GTTC CNC in Lingasugur', 'CNC operator turning', 'Lingasugur','training','local','gttc-cnc'],
  ['Enterprise route in Kannada', 'ಹೊಲಿಗೆ ಉದ್ಯಮ', 'Manvi','enterprise','local','dic-pmegp'],
  ['Employment Exchange referral', 'job registration', 'Sirwar','work','local','employment-exchange'],
  ['Unrelated aspiration', 'astronaut stargazing', 'Raichur','any','open',null],
  ['Type filter blocks incompatible result', 'electrician wiring', 'Raichur','enterprise','open',null]
];

for (const [name,query,place,preference,travel,expected] of cases) {
  test(name, () => {
    const matches = engine.match({query,place,preference,travel});
    assert.equal(matches[0]?.item.id ?? null,expected);
    assert.ok(matches.length <= 3);
    if (travel === 'local') assert.ok(matches.every(({item}) => !item.place || item.place === place));
  });
}
test('No school credential is inferred, and below Class 10 gets a confirmation flag', () => {
  const query = {query:'house wiring',place:'Manvi',preference:'training',travel:'local'};
  assert.equal(engine.match({...query,education:'below10'})[0].appearsBelowItiLevel,true);
  assert.equal(engine.match(query)[0].appearsBelowItiLevel,false);
});
test('Directory cards are distinct and link to a known official source', () => {
  assert.equal(data.catalog.length,29);
  assert.equal(new Set(data.catalog.map(item => item.id)).size,29);
  for (const item of data.catalog) {
    assert.ok(item.listed.length > 0);
    for (const source of item.listed) assert.match(data.sources[source][1],/^https:\/\//);
  }
});
test('Synthetic dashboard suppresses low cells and derives totals from visible cells', () => {
  const district = engine.district();
  assert.ok(district.rows.every(row => row.count >= 5));
  assert.equal(district.modeled,district.rows.reduce((sum,row) => sum + row.count,0));
  assert.equal(district.review,district.rows.reduce((sum,row) => sum + row.review,0));
  const maski = engine.district('Maski');
  assert.deepEqual(maski.rows.map(row => row.area),['Maski','Maski','Maski']);
  assert.equal(maski.rows.find(row => row.theme === 'digital').review,13);
  assert.equal(maski.rows.find(row => row.theme === 'electrical').review,0);
  const sirwar = engine.district('Sirwar');
  assert.equal(sirwar.review,6);
  assert.equal(engine.district('Other').modeled,0);
});
