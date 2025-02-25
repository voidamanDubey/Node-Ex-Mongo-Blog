const {model, Schema} = require('mongoose');        //we are destructuring the mongoose object to get the model and Schema object
// const mongoose = require('mongoose');            //This will work too but we will have to use mongoose.model and mongoose.Schema 
const {createHmac, randomBytes} = require('crypto');
const { createTokenForUsers } = require('../services/authentication');


//creating a schema
const userSchema = new Schema({

    fullName: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    salt: {
        type: String,
    },
    password: {
        type: String,
        required: true
    },
    profileImageUrl: {
        type: String,
        default: "/images/default.jpg"
    },
    role: {
        type: String,
        enum: ["USER","ADMIN"],
        default: "USER"
    }
},{timestamps: true}); 

//Creating and Storing Hashed Password of the user
userSchema.pre('save', function(next){
    const user = this;
    if(!user.isModified('password')) return;

    const salt = randomBytes(16).toString();

    const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest('hex');

    this.salt = salt;
    this.password = hashedPassword;

    next();
    
});

userSchema.static('matchPasswordAndGenerateToken', async function (email,password){
    const user = await this.findOne({email});
    if(!user) throw new Error("User not found");
    const salt = user.salt;
    const hashedPassword = user.password;
    const userProvidedHash = createHmac("sha256", salt)
    .update(password)
    .digest('hex');

    if(userProvidedHash!==hashedPassword) throw new Error("Incorrect Password");
    const token = createTokenForUsers(user);
    return token;
});


//Model
const User = model("user",userSchema);

module.exports = User;