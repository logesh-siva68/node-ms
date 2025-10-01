import {app} from './app';
import dotenv from 'dotenv';
dotenv.config();
import http from 'http'
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`API Gateway is running on http://localhost:${PORT}`);
});