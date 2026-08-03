# Docker Compose Series 12

Submission repository for Docker Compose Hands-On 12.1-12.9.

The work was reconstructed and organized from previous local Docker Compose practice work and supporting course material into one clean submission repository.

## Tasks

| Task | Topic | Status |
|---|---|---|
| 12.1 | Run MongoDB with Docker Compose | Done |
| 12.2 | Environment variables | Done |
| 12.3 | MongoDB initialization script | Done |
| 12.4 | Persistent volume and custom network | Done |
| 12.5 | Backend service | Done |
| 12.6 | Service dependencies | Done |
| 12.7 | Watch mode / hot reload | Done |
| 12.8 | Advanced Docker Compose CLI | Done |
| 12.9 | Docker Compose stats | Done |

## Repository structure

```text
12.1-mongodb-compose/
12.2-env-vars/
12.3-mongo-init-script/
12.4-volume-network/
12.5-backend-service/
12.6-service-dependencies/
12.7-watch-mode/
12.8-compose-cli/
12.9-compose-stats/
final-app/
```

## Useful Docker Compose commands

```powershell
docker compose config
docker compose up --build
docker compose up -d
docker compose ps
docker compose logs
docker compose stats --no-stream
docker compose down
docker compose down -v
```

## Notes

- `final-app/` contains the combined Compose work restored from previous practice.
- Each `12.x-*` folder focuses on a specific hands-on task.
- Environment values are examples only.
- `DevOps-Materials` was used only as supporting reconstruction material, not as the submission repository.
