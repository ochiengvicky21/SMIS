const app = require('./app');
const pino = require('pino');
const logger = pino({ prettyPrint: true });

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  logger.info(`Backend running on http://localhost:${PORT}`);
});
