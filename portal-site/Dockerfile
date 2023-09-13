
# # --- Build the frontend ---
FROM node:18-buster-slim as frontend

# declare NODE env as production
ENV NODE_ENV=production

# make WORKDIR
COPY . .

RUN npm install

CMD node app.js
EXPOSE 8080
