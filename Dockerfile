FROM node:18-slim

RUN apt-get update && apt-get install -y \
    openssh-server \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir /var/run/sshd

RUN useradd -rm -d /home/mikey -s /bin/bash -g root -G sudo -u 1000 mikey
RUN echo 'mikey:boma2026' | chpasswd

WORKDIR /usr/src/app

COPY package.json ./
RUN npm install

COPY server.js ./

CMD /usr/sbin/sshd && npm start
