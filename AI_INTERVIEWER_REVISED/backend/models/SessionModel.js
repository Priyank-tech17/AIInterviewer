import mongoose from "mongoose";

// Schema for one interview question
const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true
    },

    questionType: {
        type: String,
        enum: ["coding", "oral"],
        required: true
    },

    idealAnswer: {
        type: String,
        default: "pending"
    },

    userAnswerText: {
        type: String,
        default: ""
    },

    userSubmittedCode: {
        type: String,
        default: ""
    },

    isSubmitted: {
        type: Boolean,
        default: false
    },

    isEvaluated: {
        type: Boolean,
        default: false
    },

    technicalScore: {
        type: Number,
        default: 0
    },

    confidenceScore: {
        type: Number,
        default: 0
    },

    aiFeedback: {
        type: String,
        default: "Not evaluated yet"
    }
});


// Schema for the complete interview session
const sessionSchema = new mongoose.Schema(
    {
        // User who started the interview
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Interview details
        role: {
            type: String,
            required: true
        },

        level: {
            type: String,
            required: true
        },

        interviewType: {
            type: String,
            enum: ["oral-only", "coding-mix"],
            required: true
        },

        // Interview status
        status: {
            type: String,
            enum: [
                "pending",
                "in-progress",
                "completed",
                "failed"
            ],
            default: "pending"
        },

        // Final interview score
        overallScore: {
            type: Number,
            default: 0
        },

        // Average scores
        metrics: {
            avgTechnical: {
                type: Number,
                default: 0
            },

            avgConfidence: {
                type: Number,
                default: 0
            }
        },

        // All questions in this interview
        questions: [questionSchema],

        // Interview timing
        startTime: {
            type: Date,
            default: Date.now
        },

        endTime: {
            type: Date
        }
    },

    {
        timestamps: true
    }
);


// Create MongoDB model
const Session = mongoose.model("Session", sessionSchema);

export default Session;