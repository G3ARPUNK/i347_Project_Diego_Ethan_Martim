FROM node:22-alpine

WORKDIR /app

COPY package.json server.js ./

EXPOSE 3000

<<<<<<< HEAD
CMD ["node", "server.js"]
=======
CMD ["node", "server.js"]
>>>>>>> d247ac5e38c7ef8eb36fc3d95500564974bc7327
