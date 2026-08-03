# Hands-On 12.9 - Docker Compose Stats

This hands-on focuses on checking resource usage of Docker Compose services.

## Main command

```powershell
docker compose stats
```

## One-shot stats

```powershell
docker compose stats --no-stream
```

## Full workflow

```powershell
docker compose up -d
docker compose ps
docker compose stats --no-stream
docker compose down
```

## What was checked

- CPU usage
- Memory usage
- Network I/O
- Block I/O
- PIDs
