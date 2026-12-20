import mongoose from "mongoose";
const connectDatabase = (DB_URI) => {
    mongoose
        .connect(DB_URI)
        .then(() => {
        console.log("Database connected");
    })
        .catch((error) => {
        console.log("-------Database connection error------");
        console.log(error);
    });
};
export default connectDatabase;
//# sourceMappingURL=db.config.js.map