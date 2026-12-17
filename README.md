# Assignment 1

**Name:** Dmitriy Gagarin

**Group:** SE-2534

**Last digit of student ID:** 6

**Variant:** 6 (Courses)

## Installation and Running

```bash
# Install dependencies
npm install

# start the server
npm start

# start the server in development mode
npm run dev
```

By default, the server listens on `process.env.PORT` or `3000`: `https://127.0.0.1:3000`

# API Endpoints

| Method   | Path                         | Description                                                                        | `curl` example                                                                                                                                                                                                                            |
| -------- | ---------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/`                          | Get API info                                                                       | `curl http:/127.0.0.1:3000/`                                                                                                                                                                                                              |
| `GET`    | `/api/courses`               | List all courses                                                                   | `curl http:/127.0.0.1:3000/api/courses`                                                                                                                                                                                                   |
| `GET`    | `/api/courses?level=<value>` | Filter courses by level (case-insensitive): `beginner`, `intermediate`, `advanced` | `curl http:/127.0.0.1:3000/api/courses?level=advanced`                                                                                                                                                                                    |
| `GET`    | `/api/courses/:id`           | Get a single course by ID                                                          | `curl http:/127.0.0.1:3000/api/courses/a05b0b34-9f3f-4b82-85d4-919838398327`                                                                                                                                                              |
| `POST`   | `/api/courses/`              | Create a new course                                                                | `curl -X POST http://127.0.0.1:3000/api/courses -H "Content-Type: application/json" -d '{"title":"WEB Technologies 2","instructor":"Kassymov Daniyar","level":"intermediate","credits":5}'`                                               |
| `PUT`    | `/api/courses/:id`           | Replace a course by ID                                                             | `curl -X PUT http://127.0.0.1:3000/api/courses/a05b0b34-9f3f-4b82-85d4-919838398327 -H "Content-Type: application/json" -d '{"title":"WEB Technologies 2 (Updated)","instructor":"Kassymov Daniyar","level":"intermediate","credits":5}'` |
| `PATCH`  | `/api/courses/:id`           | Update a course by ID                                                              | `curl -X PATCH http://127.0.0.1:3000/api/courses/a05b0b34-9f3f-4b82-85d4-919838398327 -H "Content-Type: application/json" -d '{"title":"WEB Technologies 3","level":"advanced","credits":5}'`                                             |
| `DELETE` | `/api/courses/:id`           | Delete a course by ID                                                              | `curl -X DELETE http://127.0.0.1:3000/api/courses/a05b0b34-9f3f-4b82-85d4-919838398327`                                                                                                                                                   |

# AI Usage Statement

I used **Gemini** to help with project structure, drafting validation logic, and postman collection JSON. Also it was used to further learn the lecture materials.
