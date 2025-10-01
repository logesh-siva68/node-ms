import express, {Request, Response} from 'express';
import cors from 'cors';
import helmet from 'helmet';

import xss from 'xss-clean';

import {createProxyMiddleware} from 'http-proxy-middleware'

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.disable('x-powered-by');


const authProxy = createProxyMiddleware({
  target: 'http://localhost:3001', // Target backend server
  changeOrigin: true,});

app.use('/',(req:Request,res:Response)=>{
  res.send('API Gateway is running');
});
app.use('/auth', authProxy);
