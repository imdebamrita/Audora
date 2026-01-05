import mongoose, { InferSchemaType } from "mongoose";

const LectureSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // Clerk ID
    topic: { type: String, required: true },
    chunks: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "done", "error"],
      default: "pending",
    },
    audioUrl: { type: String },
    textUrl: { type: String },
    errorMessage: { type: String },
  },
  { timestamps: true }
);

export type Lecture = InferSchemaType<typeof LectureSchema>;

export default mongoose.models.Lecture ||
  mongoose.model("Lecture", LectureSchema);
