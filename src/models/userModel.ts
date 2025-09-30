import mongoose, { Schema, Document } from 'mongoose'

export interface UserBody extends Document {
  userName: string
  email: string
  phone: number
  place: string
  gender: 'Male' | 'Female' | 'Other'
  password: string
  favourites: mongoose.Types.ObjectId[]
  createdAt: Date
  updatedAt: Date
}

const UserSchema: Schema<UserBody> = new Schema(
  {
    userName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
    },
    phone: {
      type: Number,
      required: true,
      unique: true
    },
    place: {
      type: String,
      required: true,
      trim: true
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true
    },
    password: {
      type: String,
      required: true
    },
    favourites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Recipe'
      }
    ]
  },
  { timestamps: true }
)

export default mongoose.model<UserBody>('User', UserSchema)
