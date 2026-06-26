import { model , models , Schema } from "mongoose";

const productSchema = new Schema({
    title : {
        type : String , 
        minLength : 3 , 
        maxLength : 100 ,
        trim : true ,        
        required : true
    } ,
    model : {
        type : String , 
        minLength : 3 , 
        maxLength : 100 ,       
        trim : true ,        
    },
    minPrice : {
    type : Number ,                
    required : true
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },    
    images: [
    {
        id: {
        type: String,
        required: true,
        },
        url: {
        type: String,
        required: true,
        trim: true,
        },
    },
    ],
    colors: [
    {
        colorName: {
        type: String,
        trim: true,
        required: true,
        },
        hex: {
        type: String,
        trim: true,
        required: true,
        match: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
        },
        stock: {
        type: Number,
        default: 0,
        min: 0,        
        },
        price : {
        type : Number ,                
        required : true
        }
    }
    ],
    review:{
        type: String,
        trim: true   
    },
    fullSpecifications: [
    {
        title: {
        type: String,
        trim: true,
        required: true
        },

        items: [
        {
            key: {
            type: String,
            trim: true,
            required: true
            },
            value: {
            type: String,
            trim: true,
            required: true
            }
        }
        ]
    }
]
     
},
  {
    timestamps: true,
  }
)

const Product = models.Product || model("Product" , productSchema)

export default Product