const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

async function getAllReservations() {
  const db = getDB();
  return await db.collection('reservations').find().sort({ startDate: 1 }).toArray();
}

async function findConflict(resourceId, startDate, endDate) {
  const db = getDB();
  return await db.collection('reservations').findOne({
    resourceId: new ObjectId(resourceId),
    startDate: { $lt: endDate },
    endDate: { $gt: startDate }
  });
}

async function createReservation(resourceId, userLogin, startDate, endDate) {
  const db = getDB();
  await db.collection('reservations').insertOne({
    resourceId: new ObjectId(resourceId),
    userLogin,
    startDate,
    endDate
  });
}

async function deleteReservation(id, userLogin) {
  const db = getDB();
  await db.collection('reservations').deleteOne({
    _id: new ObjectId(id),
    userLogin
  });
}

module.exports = { getAllReservations, findConflict, createReservation, deleteReservation };
