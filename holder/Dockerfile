FROM node:14.17-stretch
WORKDIR /usr/src/app

COPY package.json /usr/src/app

RUN yarn install

COPY . /usr/src/app

RUN yarn build

# Serve the app
CMD ["yarn", "start"]