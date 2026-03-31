class Dentrix {
  constructor(tenant) {
    this.tenant = tenant;
  }

  async bookAppointment(data) {
    return { status: 'queued_for_rpa', data };
  }
}

module.exports = Dentrix;
