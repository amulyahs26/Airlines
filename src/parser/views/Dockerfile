FROM node:18

WORKDIR /src/parser/views

COPY package.json ./
RUN npm install 
RUN npm install ejs --save


COPY . .

EXPOSE 3000
CMD ["node", "index.js"]