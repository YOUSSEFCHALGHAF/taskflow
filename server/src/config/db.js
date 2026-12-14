// config/db.js — connexion à MongoDB
import mongoose from 'mongoose';

export async function connectDB(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }); // abandonne après 5 s
  console.log(`MongoDB connecté : ${mongoose.connection.name}`);
}