# 🪓 Ye Yule Oracle

A funny Viking-themed Yule prophecy generator powered by Bun, Ollama LLM, and Kubernetes (k3d). Ask the oracle a question and receive an eerily accurate yule prophecy scroll (and some runes, such legit much wowz)! ✨

---

## 🎄 Prerequisites

Before running the project, make sure you have:

- Docker ≥ 20.x
- k3d ≥ 5.x
- Bun (for local development)
- kubectl installed and configured
- Make (for running the Makefile)

> ⚠️ The Makefile will spin up a k3d cluster if one exists it will use that. Make sure Docker has enough memory allocated (≥ 8GB recommended).

---

## ⚡ Quick Start

If you don’t have a k3d cluster yet, create one:

    k3d cluster create yule-cluster --api-port 6443 -p "1337:1337@loadbalancer"

Run the full setup:

    make all

This will:

1. Pull the Ollama AI Docker image and set up the model.
2. Build the Bun app Docker image.
3. Import both images into the k3d cluster.
4. Deploy the Kubernetes manifests (app + Ollama service).
5. Wait for pods to be ready.
6. Port-forward the Bun app to localhost:1337.

(What could possibly go wrong?)

Open your browser and ask the Yule Oracle at:

    http://localhost:1337

---

## 🛠️ Makefile Targets

- `all`: Full setup: Ollama + Bun + k3d deployment
- `build`: Build Bun app Docker image
- `import`: Import Bun image into k3d
- `deploy`: Apply Kubernetes manifests
- `wait`: Wait for pods to be ready
- `port`: Port-forward Bun app to localhost
- `ollama-build`: Pull Ollama Docker image
- `ollama-import`: Import Ollama image into k3d
- `ollama-setup`: Setup Ollama model
- `logs`: Tail Bun app logs
- `clean`: Remove images & Kubernetes resources
- `restart`: Clean + full setup again

---

## 🔮 Usage

1. Open the browser at `http://localhost:1337`.
2. Ask a question in the form.
3. Watch the Yule Oracle generate your hilarious prophecy!
4. Enjoy the sparkles, runes, and festive animations while the AI thinks.

---

## 💡 Features

- Idle GIF for the Oracle while waiting for a question.
- Loader overlay with blurred background during AI processing.
- Animated sparkles in the footer and floating rune effects.
- Integrates external data (like fun useless facts) into the prophecy.
- Uses htmx for fast frontend updates without full page reloads.

---

## ⚠️ Notes

- First-time model setup may take a few minutes depending on your machine.
- Make sure Docker and k3d have enough resources allocated (especially memory) for Ollama models.
- All heavy AI processing runs in the Ollama container, so you don’t need an external paid cloud.

---

## 🧙 Credits

- Built with ❤️ by Ludwig Thurfjell + ChatGPT
- Viking flair, runes, and mead included

---

## 🛠️ Troubleshooting

- **Model memory errors**: Increase Docker memory or switch to a smaller Ollama model.
- **k3d pods not ready**: Check `kubectl get pods -A` and wait until `STATUS=Running`.
- **Loader GIF not showing**: Ensure the path `/loader.gif` is correct relative to your Bun app `public/` directory.
- **Port conflicts**: Change `PORT` in the Makefile or use `kubectl port-forward` manually.

---

## ⚒️ Viking Power Hammer Makefile

Config:

    BUN_APP_PATH = ./web
    BUN_IMAGE = yule-app:latest
    K3D_CLUSTER = yule-cluster
    K3D_YAML_PATH = ./k3d
    PORT = 1337
    OLLAMA_IMAGE = ollama/ollama:latest
    OLLAMA_DATA_DIR = ./ollama-data

Targets:

- `all`: ollama-setup ollama-build ollama-import build import deploy wait port
- `build`: Build Bun app Docker image
- `import`: Import Bun image into k3d
- `deploy`: Apply Kubernetes manifests
- `wait`: Wait for Bun and Ollama pods to be ready
- `port`: Port-forward Bun app to localhost
- `ollama-build`: Pull Ollama Docker image
- `ollama-import`: Import Ollama image into k3d
- `ollama-setup`: Setup Ollama AI model
- `logs`: Tail logs
- `clean`: Remove images & Kubernetes resources
- `restart`: Clean + full setup again
