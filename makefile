# -------------------------------
# Viking Power Hammer Makefile
# -------------------------------

# Config
BUN_APP_PATH = ./web
BUN_IMAGE = yule-app:latest
K3D_CLUSTER = yule-cluster
K3D_YAML_PATH = ./k3d
PORT = 1337
OLLAMA_IMAGE = ollama/ollama:latest
OLLAMA_DATA_DIR = ./ollama-data

.PHONY: all build import deploy wait port ollama-setup ollama-build ollama-import logs clean restart

# Full spin-to-win
all: ollama-setup ollama-build ollama-import build import deploy wait port

# Build Bun app Docker image
build:
	@echo "⚒️  Building Bun app Docker image..."
	docker build -t $(BUN_IMAGE) $(BUN_APP_PATH)

# Import Docker image into k3d
import:
	@echo "🚢  Importing image into k3d cluster..."
	k3d image import $(BUN_IMAGE) -c $(K3D_CLUSTER)

# Deploy app into k3d
deploy:
	@echo "🛡️  Applying Kubernetes manifests..."
	kubectl apply -f $(K3D_YAML_PATH)/deployments.yaml
	kubectl apply -f $(K3D_YAML_PATH)/services.yaml

# Wait for pods to be ready
wait:
	@echo "⏳ Waiting for Bun and Ollama pods to be ready..."
	kubectl wait --for=condition=ready pod -l app=yule-app --timeout=120s
	kubectl wait --for=condition=ready pod -l app=ollama --timeout=120s

# Port-forward Bun app
port:
	@echo "🌊 Forwarding yule-app to localhost:$(PORT)..."
	kubectl port-forward service/yule-app-svc $(PORT):$(PORT) &

# Pull Ollama Docker image
ollama-build:
	@echo "🔮 Pulling Ollama Docker image..."
	docker pull $(OLLAMA_IMAGE)

# Import Ollama image into k3d
ollama-import:
	@echo "🚢 Importing Ollama into k3d..."
	k3d image import $(OLLAMA_IMAGE) -c $(K3D_CLUSTER)

# Setup Ollama model
ollama-setup:
	@echo "🧙 Setting up Ollama AI model..."
	mkdir -p $(OLLAMA_DATA_DIR)
	bash ./setup.sh

# Tail logs
logs:
	kubectl logs -f deployment/yule-app

# Clean resources
clean:
	docker rmi -f $(BUN_IMAGE) || true
	kubectl delete -f $(K3D_YAML_PATH)/deployments.yaml || true
	kubectl delete -f $(K3D_YAML_PATH)/services.yaml || true

# Restart everything
restart: clean all
