# Stage 1: Build the static site
FROM node:20-alpine AS build
WORKDIR /web
COPY ./ .
RUN npm i --legacy-peer-deps && npm run build

# Stage 2: Serve with NGINX
FROM nginx:1.25-alpine
COPY --from=build /web/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

