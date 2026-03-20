import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // @ts-ignore
    await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
    console.log("データベースリンクが成功しました!");
  } catch (error) {
    console.log("データベース接続時のエラー:", error);
    process.exit(1);
  }
};