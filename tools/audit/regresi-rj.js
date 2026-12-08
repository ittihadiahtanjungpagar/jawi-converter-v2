// Alias untuk laluan yang digunakan dalam arahan verification.
module.exports = require('../regresi-rj');

if (require.main === module) {
  const r = module.exports.semakRegresi();
  if (r.luar > 0) process.exit(1);
}
