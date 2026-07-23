const mongoose = require("mongoose")

const clientsSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true, 
    trim: true 
  },
  email: {
    type: String,
    unique: true, 
    lowercase: true 
  },
  Telephone: {
    type: String,
  },
  password: {
    type: String,
  },
  photoProfil: {
    type: String,
    default: ""
  },
  dateNaissance: {
    type: Date 
  },
  
  
  biographie: {
    type: String,
    
  },
  genre: {
    type: String,
    enum: ['Homme', 'Femme', 'Autre', 'Non précisé'],
    default: 'Non précisé'
  },
  
},

{
  
  timestamps: true 
});

module.exports = mongoose.model('Client' , clientsSchema);