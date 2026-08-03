# Hands-On 12.8 - Advanced Docker Compose CLI

This hands-on focuses on useful Docker Compose CLI commands for managing a multi-service project.

## Commands used

```powershell
docker compose config
docker compose up --build
docker compose up -d
docker compose ps
docker compose logs
docker compose logs -f backend
docker compose exec backend sh
docker compose restart backend
docker compose stop
docker compose start
docker compose down
docker compose down -v
docker compose build --no-cache
docker compose pull
```

## Short notes

- `docker compose config` validates and prints the final Compose configuration.
- `docker compose up -d` starts services in detached mode.
- `docker compose logs -f` follows logs.
- `docker compose exec` opens a command inside a running service.
- `docker compose down -v` removes containers and volumes.
