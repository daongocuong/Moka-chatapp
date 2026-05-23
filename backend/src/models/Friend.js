import mongoose from "mongoose";

const friendSchema = new mongoose.Schema(
  {
    userA: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    userB: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

friendSchema.pre("validate", function () {
  const a = this.userA.toString();
  const b = this.userB.toString();

  // Không cho tự kết bạn
  if (a === b) {
    throw new Error(
      "Users cannot be friends with themselves"
    );
  }

  // Chuẩn hóa thứ tự
  if (a.localeCompare(b) > 0) {
    this.userA = new mongoose.Types.ObjectId(b);
    this.userB = new mongoose.Types.ObjectId(a);
  }
});

friendSchema.index(
  { userA: 1, userB: 1 },
  { unique: true }
);

const Friend = mongoose.model(
  "Friend",
  friendSchema
);

export default Friend;