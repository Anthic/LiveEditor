#frontend build stage

FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend



COPY FrontendLiveEditior/package*.json ./
RUN npm install


COPY FrontendLiveEditior/ ./
RUN npm run build

#backend build stage
FROM node:22-alpine AS backend-builder
WORKDIR /app/backend

COPY BackendLiveEdititor/package*.json ./
RUN npm install

#backend file copy and typescripts convert into js 
COPY BackendLiveEdititor/ ./
RUN npm run build


#production stage final image
FROM node:22-alpine
WORKDIR /app

#backend package.json
COPY BackendLiveEdititor/package*.json ./
RUN npm install --omit=dev

#In Production install just necessary package
COPY --from=backend-builder /app/backend/dist ./dist
COPY --from=frontend-builder /app/frontend/dist ./public


#server start
CMD ["npm", "start"]
