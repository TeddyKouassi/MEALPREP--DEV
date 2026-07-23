const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



const loginUser = async (req, res) => {
    try {
       
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect"
            });
        }
         console.log("ok")
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect"
            });
        }

         console.log("ok")
        return res.status(200).json({
            message: "Connexion réussie",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

         console.log("ok")

    } catch (error) {
        return res.status(500).json({
            message: "Erreur serveur pendant la connexion",
            error: error.message
        });
    }
}; 

const registerUser = async (req, res) => { 
    try {
        const { name, email, Telephone, password,photoProfil,dateNaissance,
            biographie,genre } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }

        const hashedPassword = await bcrypt.hash(password, 10); 
        
        const user = await User.create({ 
            name,
            email,
            password: hashedPassword,
            Telephone,
            photoProfil,
            dateNaissance,
            biographie,
            genre
        });

        
        return res.status(201).json({ 
            message: "Utilisateur créé",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                Telephone: user.Telephone,
                photoProfil: user.photoProfil,
                dateNaissance: user.dateNaissance,
                biographie: user.biographie,
                genre: user.genre
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Erreur création utilisateur",
            error: error.message, 
        });
    }
}; 


module.exports = { 
    loginUser, 
    registerUser 
};
