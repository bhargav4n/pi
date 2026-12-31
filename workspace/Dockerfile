# ============================================
# Multi-stage Dockerfile for a Python application
# ============================================

# --------------------------------------------
# Stage 1: Build dependencies
# --------------------------------------------
FROM python:3.11-slim AS builder

# Prevent Python from writing .pyc files and enable unbuffered logging
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Install build dependencies
RUN apt-get update \
    && apt-get install --no-install-recommends -y \
        build-essential \
        libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Create and set working directory
WORKDIR /app

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# --------------------------------------------
# Stage 2: Runtime
# --------------------------------------------
FROM python:3.11-slim AS runtime

# Same environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Install only runtime dependencies (e.g., libpq for PostgreSQL client)
RUN apt-get update \
    && apt-get install --no-install-recommends -y \
        libpq5 \
    && rm -rf /var/lib/apt/lists/*

# Create a non-root user and group
RUN groupadd -g 999 appuser && \
    useradd -r -u 999 -g appuser appuser

WORKDIR /app

# Copy installed packages from builder stage
COPY --from=builder /root/.local /home/appuser/.local
COPY --from=builder /app /app

# Make sure scripts in .local are usable
ENV PATH=/home/appuser/.local/bin:$PATH

# Copy application code (adjust as needed)
COPY --chown=appuser:appuser . .

# Switch to non-root user
USER appuser

# Expose application port (change if your app uses a different port)
EXPOSE 8000

# Default command (override in docker-compose or docker run)
# Example for Gunicorn:
# CMD ["gunicorn", "-b", "0.0.0.0:8000", "myapp:app"]

# Example for Flask/Uvicorn:
# CMD ["python", "app.py"]

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8000/health || exit 1
