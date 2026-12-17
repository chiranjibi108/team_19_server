//name,logo,description
import mongoose,{Document} from "mongoose";
 interface ICompanyDocument extends Document {
  name: string;
  logo?: {
      path:string;
      public_id:string;
  };
  description?: string;
}

const companySchema = new mongoose.Schema<ICompanyDocument>({
            name:{
                type:String,
                required:[true,"Company name is required"],
                trim:true,
            },
            logo:{
               type:{
                 path:{
                    type:String,
                    required:true,
                 },
                 public_id:{
                    type:String,
                    required:true
                 },
               },
               default:null,
               _id:false
            },

            description:{
                type:String,
                required:false,
                trim:true,
            },
           
       },
       {
            timestamps:true,
       });

const brand = mongoose.model<ICompanyDocument>("brand",companySchema,); 
export default brand;     