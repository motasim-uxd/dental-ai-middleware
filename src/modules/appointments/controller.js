const loadConnector = require('../../connectors/connectorLoader');

exports.bookAppointment = async (req, res) => {
  const tenant = { pms_type: 'opendental' };
  const connector = loadConnector(tenant);

  const result = await connector.bookAppointment(req.body);

  res.json(result);
};
