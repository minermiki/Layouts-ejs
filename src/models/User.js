const { getDB } = require('../data/connection');

async function findUser(login, password) {
  const db = getDB();
  return await db.collection('users').findOne({ login, password });
}

async function findByLogin(login) {
  const db = getDB();
  return await db.collection('users').findOne({ login });
}

async function createUser(login, password) {
  const db = getDB();
  await db.collection('users').insertOne({ login, password });
}

module.exports = { findUser, findByLogin, createUser };
