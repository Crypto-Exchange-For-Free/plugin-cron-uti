.PHONY: build up down restart logs clean ps shell help mount-logs build-service

# Default target when running 'make' without arguments
help:
	@echo "Available commands:"
	@echo "  make build          - Build all Docker containers"
	@echo "  make build-service  - Build a specific service (e.g., make build-competition)"
	@echo "  make up             - Start all containers in detached mode"
	@echo "  make down           - Stop and remove all containers"
	@echo "  make restart        - Restart all containers"
	@echo "  make logs           - View logs from all containers"
	@echo "  make logs-service   - View logs for a specific service (e.g., make logs-competition)"
	@echo "  make ps             - List running containers"
	@echo "  make shell-service  - Open a shell in a specific container (e.g., make shell-competition)"
	@echo "  make clean          - Remove all containers, volumes, and networks"
	@echo "  make mount-logs     - Create logs directories for all services that need them"

# Build all containers
build:
	docker-compose up --no-deps -Vd --build 

# Build a specific service
build-%:
	docker-compose up --no-deps  -Vd --build $* 

# Start all containers in detached mode
up:
	docker-compose up -d

# Stop and remove containers
down:
	docker-compose down

# Restart all containers
restart:
	docker-compose restart

# View logs from all containers
logs:
	docker-compose logs --tail=100 -f

# View logs from a specific service
logs-%:
	docker-compose logs --tail=100 -f $*

# List running containers
ps:
	docker-compose ps

# Open a shell in a specific container
shell-%:
	docker-compose exec $* sh

# Clean up everything
clean:
	docker-compose down -v --remove-orphans

# Create logs directories for services that need them
mount-logs:
	mkdir -p competition/logs


