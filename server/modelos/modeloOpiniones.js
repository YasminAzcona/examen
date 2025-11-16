import { mongoose } from "mongoose";

const opinionSchema = mongoose.Schema(
    {
        opinion: {type : String,
            required : [true, "Proporciona una opinion para compartir"]
        }
    }, { timestamps: true }
);

const Opinion = mongoose.model("opinions",opinionSchema);

export {Opinion, opinionSchema} ;