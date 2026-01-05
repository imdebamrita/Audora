import mongoose, { InferSchemaType } from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    emailVerified: { type: Boolean, default: false },
    image: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, collection: "user" } // Explicitly map to 'user' collection used by better-auth
);

export type User = InferSchemaType<typeof UserSchema>;

// Prevent overwriting the model if it's already compiled
export default mongoose.models.User || mongoose.model("User", UserSchema);
