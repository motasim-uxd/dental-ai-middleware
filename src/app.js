require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const appointmentRoutes = require('./modules/appointments/routes');
const rpaRoutes = require('./modules/rpaQueue/routes');

app.use('/appointments', appointmentRoutes);
app.use('/rpa', rpaRoutes);

app.get('/', (req, res) => {
  res.send('Dental Middleware Running');
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server started');
});
