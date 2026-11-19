import { model, Schema } from "mongoose";

const assessmentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "UserData",
      required: true,
    },

    careerInterest: {
      type: String,
      required: true,
    },

    otherCareer: {
      type: String,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    otherSkill: {
      type: String,
      default: "",
    },

    skillLevel: {
      type: String,
      required: true,
    },

    careerGoal: {
      type: String,
      required: true,
    },

    otherGoal: {
      type: String,
      default: "",
    },

    aiGuidance: {
      type: Object,
      default: null,
    },

    skillGapAnalysis: {
      type: Object,
      default: null,
    },

    roadmap: {
      type: [
        {
          title: {
            type: String,
            required: true,
          },

          description: {
            type: String,
            default: "",
          },

          content: {
            type: [String],
            default: [],
          },

          duration: {
            type: String,
            default: "",
          },

          status: {
            type: String,
            enum: ["completed", "current", "upcoming"],
            default: "upcoming",
          },

          completed: {
            type: Boolean,
            default: false,
          },
        },
      ],

      default: [],
    },

    roadmapProgress: {
      type: Number,
      default: 0,
    },

    careerRoadmaps: {
      type: [
        {
          career: {
            type: String,
            required: true,
          },

          roadmap: {
            type: [
              {
                title: {
                  type: String,
                  required: true,
                },
                description: {
                  type: String,
                  default: "",
                },
                content: {
                  type: [String],
                  default: [],
                },
                duration: {
                  type: String,
                  default: "",
                },
                status: {
                  type: String,
                  enum: ["completed", "current", "upcoming"],
                  default: "upcoming",
                },
                completed: {
                  type: Boolean,
                  default: false,
                },
              },
            ],
            default: [],
          },

          progress: {
            type: Number,
            default: 0,
          },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const assessmentModel = model("Assessment", assessmentSchema);
