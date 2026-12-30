# Lab 10 | Docker and CI

Run npm ci and npm test in lab10. For the full stack run
`docker compose up --build`, then open http://localhost:5000/api/health.
Stop with docker compose down. The named volume retains courses.

To run the backend separately with Docker Desktop and MongoDB accessible
on the host, stop Compose and run these commands in lab10.

```sh
docker build -t courses-api .
docker run --rm -p 5000:5000 -e MONGO_URI=mongodb://host.docker.internal:27017/courses courses-api
```

On Linux add --add-host=host.docker.internal:host-gateway before the image
and ensure the host database accepts connections from Docker.

## Railway

Connect the main branch of elmeligy32/web_labs to a backend service.
Set its root directory to /lab10. Add MongoDB in the same project.
Set MONGO_URI on the backend using a reference to the MongoDB service's
connection URL (MONGO_URL). Railway supplies PORT. Enable Wait for CI
and generate a public backend domain. Verify /api/health returns
{"status":"ok"}. Use sample data only. Course writes are unauthenticated.

Keep .github/workflows/ci.yml at repository root. After a successful
deployment, change toBe(200) to toBe(201) in tests/health.test.js,
commit and push to main. Check that Actions fails and Railway skips
that commit. Restore 200, commit and push. Save screenshots of both
Actions runs and submit them with the public URL.
