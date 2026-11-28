const path = require('path');
const fs = require('fs');
const s = fs.readFileSync(path.join(__dirname, '..', '..', 'jawi-converter.html'), 'utf8');
const a = s.indexOf('const EXCEPTIONS = {');
const b = s.indexOf('};', a);
const block = s.slice(a, b);
for (const k of ['amat','air','uasa','eriksa','ambung','alam','kalam','endah','enang','aham','esal','ingkar','empat','dekat']) {
  const m = block.match(new RegExp('(?:^|[\\s,{])' + k + ':"([^"]*)"'));
  console.log(k.padEnd(10), m ? m[1] : '-');
}
