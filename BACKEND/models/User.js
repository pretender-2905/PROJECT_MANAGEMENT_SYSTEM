import mongoose from 'mongoose';

const wordCountValidator = (value, maxWords) => {
    const wordCount = value.trim().split(/\s+/).length;
    return wordCount <= maxWords;
}

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        maxlength: 100
    },

    email: {
        type: String,
        required: true,
        unique: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
        maxlength: 100
    },

    password: {
        type: String,
        required: true,
        minLength: 6
    },

    picture: {
        type: String,
        default: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Flag_of_Pakistan.svg/2560px-Flag_of_Pakistan.svg.png'
    },

    bio: {
        type: String,
        validate: {
            validator: function (value) {
                return wordCountValidator(value, 200) // 200 max words
            },
            message: "Bio cannot exceed more than 20 words."
        }
    },

}, { timestamps: true });

const User = mongoose.model("users", userSchema);
export default User;