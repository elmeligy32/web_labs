# Lab 9 | Course management API

Use Node.js 22 and a running MongoDB server. From lab9 run
`npm ci`, `npm test`, then `npm start`. Tests use an isolated temporary
database on localhost:27017 and remove it afterward. Set TEST_MONGO_URI
to use a different test server. The app reads MONGO_URI and PORT.

POST http://localhost:5000/api/courses with Content-Type application/json

```json
{
  "title": "JavaScript Basics",
  "description": "Functions and arrays",
  "instructorName": "Mona Ali",
  "price": 250,
  "category": "Web Development"
}
```

GET /api/courses lists the courses. Copy the returned _id into
/api/courses/:id for GET, PUT and DELETE. PUT accepts changed fields,
for example {"price":180,"enrolledStudents":12}.
