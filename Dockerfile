FROM node:18-slim
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
# entrypoint to start both gateway and data service
RUN echo '#!/bin/sh\nnode springboot-js/server.js & \nnode src/app.js' > entrypoint.sh && chmod +x entrypoint.sh
EXPOSE 8080 8081
ENTRYPOINT ["./entrypoint.sh"]
