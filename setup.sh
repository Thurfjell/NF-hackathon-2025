#!/usr/bin/env bash
set -e

# -----------------------------------------
# Correct Ollama Docker Setup & Model Pull
# -----------------------------------------

MODEL="llama3.2:latest" # small and fast, works on M1
CONTAINER="ollama"

echo "🔮 Starting Ollama server container (if not already running)..."

# Start the container if not running
if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
    docker run -d \
        --name $CONTAINER \
        -p 11434:11434 \
        -v $(pwd)/ollama-data:/root/.ollama \
        ollama/ollama:latest
else
    echo "⚡ Ollama already running."
fi

echo "📦 Pulling Ollama model: $MODEL..."
docker exec $CONTAINER ollama pull $MODEL

echo "✅ Model ready!"
