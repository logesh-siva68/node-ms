import express, { Router }  from 'express';

import { createUser, getUserById } from '../controller/user';
import { get } from 'http';

export const router = express.Router();

// Example route
router.post('/', async(req, res) => {
  console.log("Creating user with data:", req.body);
 try{
  const userName:string = req.headers['x-user'] as string || 'system';
  const user = await createUser(req.body, userName);
  if(user) {
    return res.status(201).json({ message: 'User created successfully', user });
  } else {
    return res.status(400).json({ message: 'User creation failed' });
  }
 }catch(err){
  console.error("Error in user creation route:", err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/:id', async(req, res) => {
  console.log("Creating user with data:", req.body);
 try{
  const user = await getUserById(req.params.id);
  if(user) {
    return res.status(200).json({ message: 'User fetched successfully', data: user });
  } else {
    return res.status(400).json({ message: 'User fetch failed' });
  }
 }catch(err){
  console.error("Error in user fetch route:", err);
    res.status(500).json({ message: 'Internal server error' });
  }
});