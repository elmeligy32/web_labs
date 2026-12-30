const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const api = request(app);
const url = '/api/courses';
const sample = {
  title: 'JavaScript Basics', description: 'Functions and arrays',
  instructorName: 'Mona Ali', price: 250, category: 'Web Development'
};

beforeAll(async () => {
  const uri = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017';
  const dbName = 'courses_test_' + new mongoose.Types.ObjectId();
  await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 5000 });
}, 10000);

afterAll(async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
  }
  await mongoose.disconnect();
});

test('POST creates a course with zero enrolled students', async () => {
  const res = await api.post(url).send(sample).expect(201);
  expect(res.body).toMatchObject({ ...sample, enrolledStudents: 0 });
});

test('GET lists courses and reads one by ID', async () => {
  const { body } = await api.post(url).send(sample).expect(201);
  const list = await api.get(url).expect(200);
  expect(list.body).toContainEqual(body);
  await api.get(url + '/' + body._id).expect(200, body);
});

test('PUT persists price and enrollment changes', async () => {
  const { body } = await api.post(url).send(sample).expect(201);
  const path = url + '/' + body._id;
  const changes = { price: 180, enrolledStudents: 12 };
  await api.put(path).send(changes).expect(200);
  const saved = await api.get(path).expect(200);
  expect(saved.body).toMatchObject({ ...sample, ...changes });
});

test('DELETE removes a course and subsequent GET returns 404', async () => {
  const { body } = await api.post(url).send(sample).expect(201);
  const path = url + '/' + body._id;
  await api.delete(path).expect(200);
  await api.get(path).expect(404);
});

test('Invalid input and malformed IDs return 400', async () => {
  await api.post(url).send({ title: 'Incomplete' }).expect(400);
  await api.post(url).send({ ...sample, price: -1 }).expect(400);
  await api.get(url + '/bad-id').expect(400);
  const { body } = await api.post(url).send(sample).expect(201);
  await api.put(url + '/' + body._id).send({ enrolledStudents: 1.5 })
    .expect(400);
});
