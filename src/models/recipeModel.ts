import mongoose, { Schema, Document } from 'mongoose'

export interface RecipeBody extends Document {
  name: string
  ingredients: string[]
  instructions: string[]
  prepTimeMinutes: number
  image: string
  category: string
  createdAt: Date
  updatedAt: Date
}

const RecipeSchema: Schema<RecipeBody> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    ingredients: {
      type: [String],
      required: true
    },
    instructions: {
      type: [String],
      required: true
    },
    prepTimeMinutes: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
)

export default mongoose.model<RecipeBody>('Recipe', RecipeSchema)
