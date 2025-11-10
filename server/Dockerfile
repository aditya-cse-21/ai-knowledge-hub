FROM node:lts-alpine3.19

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm install --production

COPY src ./src

ENV NODE_ENV=production

EXPOSE 5000

CMD ["npm", "start"]

