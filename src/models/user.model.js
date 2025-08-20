import bcrypt from "bcryptjs";
import mongoose, { Schema, Types } from "mongoose";
import validator from "validator";
const { ObjectId } = Types;
const { isEmail, isMobilePhone, isStrongPassword, isPostalCode } = validator;
const { Schema } = mongoose;

const userSchema = new Schema({
  firstName: {
    type: String,
    required: [true, "First name is required"],
    trim: true,
    maxlength: 50,
    validate: {
      validator: function (v) {
        return /^[a-zA-Z]+$/.test(v);
      },
      message: (props) => `${props.value} is not a valid first name! Only alphabetic characters are allowed.`,
    },
  },
  lastName: {
    type: String,
    required: [true, "Last name is required"],
    trim: true,
    maxlength: 50,
    validate: {
      validator: function (v) {
        return /^[a-zA-Z]+$/.test(v);
      },
      message: (props) => `${props.value} is not a valid last name! Only alphabetic characters are allowed.`,
    },
  },
  username: {
    type: String,
    required: [true, "Username is required"],
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
    validate: {
      validator: function (v) {
        return /^[a-zA-Z0-9_]+$/.test(v);
      },
      message: (props) => `${props.value} is not a valid username! Only alphanumeric characters and underscores are allowed.`,
    },
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    validate: {
      validator: function (v) {
        return isEmail(v);
      },
      message: (props) => `${props.value} is not a valid email address!`,
    },
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: 8,
    validate: {
      validator: function (v) {
        return isStrongPassword(v, {
          minLength: 8,
          minLowercase: 1,
          minNumbers: 1,
        });
      },
      message: (props) => `${props.value} is not a strong password!`,
    },
  },
  saltPassword: {
    type: any,
    default: null,
  },
  passwordUpdatedLast: {
    type: Date,
    default: null,
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    trim: true,
    validate: {
      validator: function (v) {
        return isMobilePhone(v, 'any', { strictMode: false });
      },
      message: (props) => `${props.value} is not a valid phone number!`,
    },
  },
  image: {
    type: String,
    default: "https://example.com/default-avatar.png",
  },
  address: {
    type: String,
    // required: [true, "Address is required"],
    trim: true,
  },
  city:String,
  state: String,
  country: String,
  postalCode: {
    type: String,
    // required: [true, "Postal code is required"],
    validate: {
      validator: function (v) {
        return isPostalCode(v, 'any');
      },
      message: (props) => `${props.value} is not a valid postal code!`,
    },
  },
  dateOfBirth: {
    type: Date,
    // required: [true, "Date of birth is required"],
    validate: {
      validator: function (v) {
        return v instanceof Date && !isNaN(v);
      },
      message: (props) => `${props.value} is not a valid date!`,
    },
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
  },
  bio: {
    type: String,
    maxlength: 500,
    trim: true,
  },
  socialLinks: {
    facebook: {
      type: String,
      validate: {
        validator: function (v) {
          return !v || /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9._-]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid Facebook URL!`,
      },
    },
    x: {
      type: String,
      validate: {
        validator: function (v) {
          return !v || /^(https?:\/\/)?(www\.)?x\.com\/[a-zA-Z0-9._-]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid Twitter URL!`,
      },
    },
    instagram: {
      type: String,
      validate: {
        validator: function (v) {
          return !v || /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9._-]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid Instagram URL!`,
      },
    },
  },
  cart: {
    type: Types.objectId,
    ref: "Product",
    default: [],
  },
  wishlist: {
    type: Types.objectId,
    ref: "Product",
    default: [],
  },
  orders: {
    type: Types.objectId,
    ref: "Order",
    default: [],
  },
  resetPasswordToken: {
    type: String,
    default: null,
  },
  resetPasswordExpires: {
    type: Date,
    default: null,
  },
  lastPasswordChange: {
    type: Date,
    default: null,
  },
  verificationToken: {
    type: String,
    default: null,
  },
  verificationExpires: {
    type: Date,
    default: null,
  },
  emailVerified: {
    type: Boolean,
    default: false,
  },
  phoneVerified: {
    type: Boolean,
    default: false,
  },
  twoFactorEnabled: {
    type: Boolean,
    default: false,
  },
  twoFactorToken: {
    type: String,
    default: null,
  },
  twoFactorExpires: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  role: {
    type: Types.objectId,
    ref: "Role",
    required: true,
  },
  permissions: {
    type: [Types.objectId],
    ref: "Permission",
    default: [],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  newsletterSubscribed: {
    type: Boolean,
    default: false,
  },
  loginAttempts: {
    type: Number,
    default: 0,
  },
  accountLocked: {
    type: Boolean,
    default: false,
  },
  lockUntil: {
    type: Date,
    default: null,
  },
  oauthProviders: {
    google: {
      type: String,
      default: null,
    },
    facebook: {
      type: String,
      default: null,
    },
    x: {
      type: String,
      default: null,
    },
  },
  securityQuestions: [{
    question: {
      type: String,
      required: true,
      trim: true,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
    },
  }],
  securityQuestionVerified: {
    type: Boolean,
    default: false,
  },
  securityQuestionVerificationToken: {
    type: String,
    default: null,
  },
  securityQuestionVerificationExpires: {
    type: Date,
    default: null,
  },
  referralCode: {
    type: String,
    // unique: true,
    trim: true,
    // validate: {
    //   validator: function (v) {
    //     return /^[A-Z0-9]{6}$/.test(v);
    //   },
    //   message: (props) => `${props.value} is not a valid referral code!`,
    // },
  },
  referredBy: {
    type: Types.objectId,
    ref: "User",
    default: null,
  },
  notes: {
    type: String,
    maxlength: 500,
    trim: true,
  },
  lastLogin: {
    type: Date,
    default: null,
  },
  lastLogout: {
    type: Date,
    default: null,
  },
}, { timestamps: true, versionKey: false });



userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.saltPassword = salt;
    this.password = await bcrypt.hash(this.password, salt);
  }
  this.passwordUpdatedLast = Date.now();
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema);
export { userSchema };
