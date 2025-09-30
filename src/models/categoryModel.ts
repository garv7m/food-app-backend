import mongoose, { Schema, Document } from 'mongoose'

export interface Category extends Document {
  name: string
  createdAt: Date
}

const CategorySchema: Schema<Category> = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
)

export default mongoose.model<Category>('Category', CategorySchema)