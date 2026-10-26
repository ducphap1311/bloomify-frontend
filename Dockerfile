FROM node:24-alpine

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

RUN yarn build && chown -R node:node .next

USER node

EXPOSE 3000

CMD ["yarn", "start"]