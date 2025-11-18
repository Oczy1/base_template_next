module.exports = {
    apps: [
        {
            name: "frontend",
            cwd: "/srv/vet/current/site",
            script: "node",
            args: ".next/standalone/server.js",
            env_file: "/srv/vet/shared/env/frontend.env",
            env: {
                PORT: 3000,
                NODE_ENV: 'production'
            },
            autorestart: true,
            max_restarts: 10,
            exp_backoff_restart_delay: 200,
            max_memory_restart: "512M",
            time: true
        },
        {
            name: "backend",
            cwd: "/srv/vet/current/backend",
            script: "node",
            args: "dist/server.js",
            env_file: "/srv/vet/shared/env/backend.env",
            env: {
                PORT: 4000,
                NODE_ENV: 'production',
            },
            autorestart: true,
            max_restarts: 10,
            exp_backoff_restart_delay: 200,
            max_memory_restart: "512M",
            time: true
        }
    ]
};