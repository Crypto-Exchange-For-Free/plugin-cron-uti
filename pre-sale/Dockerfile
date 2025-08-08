FROM node:20
WORKDIR /usr/src/app

COPY package.json /usr/src/app

RUN yarn install

COPY . /usr/src/app

RUN yarn run build

# Serve the app
CMD ["yarn", "start"]