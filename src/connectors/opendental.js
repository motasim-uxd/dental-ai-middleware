class OpenDental {
  constructor(tenant) {
    this.tenant = tenant;
  }

  async bookAppointment(data) {
    return { status: 'booked', data };
  }
}

module.exports = OpenDental;
