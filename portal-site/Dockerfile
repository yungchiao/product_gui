
# # --- Build the frontend ---
FROM node:18.18.0-bookworm as frontend

# declare NODE env as production
ENV NODE_ENV=production

# make WORKDIR
COPY . .

RUN npm install

CMD node app.js
EXPOSE 8080
