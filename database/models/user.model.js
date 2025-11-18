import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'UserName is required'],
        trim: true,
        minlength: 3,
        maxlength: 50,

    },
    email:{
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        unique: true,
        lowercase: true,
        match:[/\S+@\S+\S+\.\S+/,"PLEASE ENTER A VALID EMAIL"]
    },
    password:{
        type: String,
        required: [true, 'UserPassword is required'],
        minlength: 4,

    },

},{ timestamps: true });

const User = mongoose.model('User', userSchema);
export default User
