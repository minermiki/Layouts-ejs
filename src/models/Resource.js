const { getDB } = require('../data/connection');

async function getAllResources() {
  const db = getDB();
  return await db.collection('resources').find().toArray();
}

async function seedResources() {
  const db = getDB();
  const count = await db.collection('resources').countDocuments();
  if (count === 0) {
    await db.collection('resources').insertMany([
      { name: 'Auto służbowe (Toyota)', type: 'Pojazd' },
      { name: 'Stolik nr 1', type: 'Stolik' },
      { name: 'Sala konferencyjna A', type: 'Sala' },
      { name: 'Jan Kowalski', type: 'Mechanik' }
    ]);
  }
}

module.exports = { getAllResources, seedResources };
