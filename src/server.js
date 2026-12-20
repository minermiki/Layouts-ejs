const app = require('./app');
const { connectDB } = require('./data/connection');
const resourceModel = require('./models/Resource');

const PORT = 3000;

connectDB().then(async () => {
  await resourceModel.seedResources();
  app.listen(PORT, () => console.log(`Serwer działa na http://localhost:${PORT}`));
});
