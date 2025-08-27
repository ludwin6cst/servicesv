const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const {name, password, email, phone} = req.body;

        const userExist = await User.findOne({email});
        if (userExist) {
            return res.status(400).json({message: 'El correo electrónico ya está registrado'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({name, password: hashedPassword, email, phone});
        await user.save();
        res.status(201).json({message: 'Usuario registrado con éxito'});
    } catch (error) {
        res.status(500).json({message: 'Error al registrar el usuario', error});
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Usuario no encontrado' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: 'Contraseña incorrecta' });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ token, user });

    } catch (error) {
        res.status(500).json({ message: 'Error al iniciar sesión', error });
    }
};

// Nueva función para obtener datos del usuario por ID
exports.getUserById = async (req, res) => {
    try {
        const { userId } = req.params;
        
        const user = await User.findById(userId).select('-password'); // Excluir la contraseña
        
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener datos del usuario', error });
    }
};
