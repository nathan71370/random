# syntax=docker/dockerfile:1
# One image: the Node server serves Random (static files). Its only dependency is Inkrr, the design base.
FROM node:26-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
RUN groupadd -r app && useradd -r -g app app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY server ./server
COPY public ./public
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --start-interval=2s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server/index.js"]
