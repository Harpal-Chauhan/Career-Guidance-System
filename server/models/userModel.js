import { model, Schema } from "mongoose";

export const userModel = model(
    'UserData', Schema({
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        education: String,
        otherEducation: String,
        careerInterest: String,
        otherCareer: String,
        skills: [ String],
        otherSkill: String,
        skillLevel: String,
        careerGoal: String,
        otherGoal: String,
        profileImage: String,
    },
    {
    timestamps: true,
    }
)
)
