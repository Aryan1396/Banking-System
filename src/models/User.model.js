const bcrypt = require("bcrypt")
const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true, "Email is require for creating User"],
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Invalid Email ID"],
        unique: [true, "Email already Exists"] 
    },
    name: {
        type: String,
        required: [true, "Name is required for create account" ]
    },
    password:{
        type: String,
        required: [true, "Password is required for create account"],
        minlength: [6, "password should contain more than 6 characters"]
    }
},{
    timestamps: true
})

userSchema.pre("save" , async function(){
        if (!this.isModified("password")){
            return
        }
        const hash = await bcrypt.hash(this.password, 10)
        this.password = hash
        return 
})

userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("user" , userSchema)

module.exports = userModel