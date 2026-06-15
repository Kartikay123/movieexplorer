# Movie Explorer — backend image (FastAPI + Uvicorn).
FROM python:3.12-slim

# Keep Python lean and predictable inside the container.
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install dependencies first so this layer is cached across code changes.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application source.
COPY . .

# Linting and unit tests run as part of the image build — if either fails the
# build fails, satisfying "linting / tests integrated into the build step".
RUN ruff check . && pytest -q

EXPOSE 8000

# Honor a host-assigned $PORT (Render, Railway, Cloud Run, …) and fall back to
# 8000 locally / under docker-compose. `exec` keeps uvicorn as PID 1 so it
# receives shutdown signals cleanly.
CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
