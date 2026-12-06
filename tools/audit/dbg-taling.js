const x = require('./load-engine').loadEngine(['isTaling', 'E_TALING', 'renderRoot']);
console.log('has pensel:', x.E_TALING.has('pensel'), 'size', x.E_TALING.size);
console.log(x.isTaling('pensel', 1, 2, true), x.isTaling('pensel', 0, 2, true));
console.log(JSON.stringify(x.renderRoot('pensel', {})));
