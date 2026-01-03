import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// import multer from 'multer';


import pagesRouter from './routes/pages.js';
import adminRouter from './routes/admin.js';


import apiRoutes from './routes/api.js';          // public APIs

import adminApiRoutes from './routes/adminApi.js'; 
import certificatesAdminApi from './routes/certificates.js';

import contactApiRouter from './routes/api/contact.js';
import rateApiRouter from './routes/api/rate.js';


dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// body parsers (IMPORTANT)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());



// session
app.use(session({
  secret: process.env.ADMIN_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
}));

// static + views

// app.js
app.use(
  '/downloads',
  express.static(path.join(__dirname, 'uploads/workfolders'))
);

app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// expose session to views
app.use((req, res, next) => {
  res.locals.isAdmin = !!req.session?.isAdmin;
  next();
});



// ====================mount routes
// pages
app.use('/', pagesRouter);
app.use('/admin', adminRouter);

// public APIs
app.use('/api', apiRoutes);
app.use('/api/contact', contactApiRouter);
app.use('/api/rate', rateApiRouter);
// app.use('/admin/api', certificatesAdminApi);
app.use('/admin/api/certificates', certificatesAdminApi);



// admin APIs (WRITE operations)
app.use('/admin/api', adminApiRoutes);







export default app;

