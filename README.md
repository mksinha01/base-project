# 🐳 Docker Web Server Project

A simple web server project containerized with Docker, perfect for learning Docker basics!

## 📁 Project Structure

```
base-project/
├── src/                    # Website source files
│   ├── index.html         # Main HTML page
│   ├── styles.css         # CSS styling
│   └── script.js          # JavaScript functionality
├── Dockerfile             # Docker image definition
├── nginx.conf            # Custom nginx configuration
├── docker-compose.yml    # Production compose file
├── docker-compose.dev.yml # Development compose file
├── .dockerignore         # Files to exclude from Docker build
└── README.md            # This file
```

## 🚀 Quick Start

### Option 1: Using Docker Commands

1. **Build the image:**
   ```bash
   docker build -t my-web-server .
   ```

2. **Run the container:**
   ```bash
   docker run -d -p 8080:80 --name my-web-container my-web-server
   ```

3. **Open your browser:**
   Navigate to [http://localhost:8080](http://localhost:8080)

### Option 2: Using Docker Compose (Recommended)

1. **Start the application:**
   ```bash
   docker-compose up -d
   ```

2. **Open your browser:**
   Navigate to [http://localhost:8080](http://localhost:8080)

3. **Stop the application:**
   ```bash
   docker-compose down
   ```

### Option 3: Development Mode

For development with live file changes:

```bash
docker-compose -f docker-compose.dev.yml up -d
```

This mounts your local `src/` directory so changes are reflected immediately.

## 🛠️ Available Commands

### Docker Commands
- `docker build -t my-web-server .` - Build the image
- `docker run -d -p 8080:80 --name my-web-container my-web-server` - Run container
- `docker stop my-web-container` - Stop the container
- `docker start my-web-container` - Start existing container
- `docker rm my-web-container` - Remove the container
- `docker logs my-web-container` - View container logs

### Docker Compose Commands
- `docker-compose up -d` - Start services in background
- `docker-compose down` - Stop and remove services
- `docker-compose logs` - View logs
- `docker-compose ps` - List running services
- `docker-compose restart` - Restart services

## 🌟 Features

- **Responsive Design**: Works on all device sizes
- **Modern CSS**: Uses gradients, animations, and modern styling
- **Interactive JavaScript**: Dynamic content and smooth scrolling
- **Security Headers**: Nginx configured with security best practices
- **Performance Optimized**: Gzip compression and static asset caching
- **Health Checks**: Container health monitoring
- **Development Mode**: Live file mounting for easy development

## 📋 What You Learned

This project demonstrates:

- ✅ **Dockerfile creation** - Building custom Docker images
- ✅ **Multi-stage concepts** - Using nginx as a web server
- ✅ **Port mapping** - Exposing container ports to host
- ✅ **Volume mounting** - Persistent data and live development
- ✅ **Docker Compose** - Multi-container orchestration
- ✅ **Container networking** - Internal container communication
- ✅ **Health checks** - Container monitoring
- ✅ **Environment configuration** - Container configuration management

## 🔧 Customization

### Changing the Port
Edit the port mapping in `docker-compose.yml`:
```yaml
ports:
  - "3000:80"  # Change 3000 to your desired port
```

### Modifying Content
- Edit files in the `src/` directory
- If using development mode, changes appear immediately
- If using production mode, rebuild the image: `docker-compose up --build`

### Custom Nginx Configuration
Modify `nginx.conf` to change server behavior, then rebuild the image.

## 🎯 Next Steps

Now that you have a basic web server, try extending it:

1. **Add a backend API** (Node.js, Python Flask/FastAPI)
2. **Add a database** (PostgreSQL, MongoDB)
3. **Implement CI/CD** with GitHub Actions
4. **Deploy to cloud** (AWS, Azure, Google Cloud)
5. **Add HTTPS** with SSL certificates
6. **Implement monitoring** with logging and metrics

## 🐛 Troubleshooting

### Container won't start
```bash
docker logs my-web-container
```

### Port already in use
```bash
# Check what's using the port
netstat -ano | findstr :8080

# Use a different port
docker run -d -p 8081:80 --name my-web-container my-web-server
```

### Permission issues
On Windows with WSL2, ensure Docker Desktop is running and WSL2 integration is enabled.

---

🎉 **Congratulations!** You've successfully created and containerized a web server with Docker!