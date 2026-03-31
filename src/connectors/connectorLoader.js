const OpenDental = require('./opendental');
const Dentrix = require('./dentrix');

module.exports = (tenant) => {
  switch (tenant.pms_type) {
    case 'opendental':
      return new OpenDental(tenant);
    case 'dentrix':
      return new Dentrix(tenant);
    default:
      throw new Error('Unsupported PMS');
  }
};
