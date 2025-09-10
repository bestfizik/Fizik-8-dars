const { Schema,model } = require("mongoose")
const Book=new Schema({
    title: {
        type: String,
        required: [true, "Kitob nomi majburiy"],
        trim: true,
        minlength: [2, "Kitob nomi bunday qisqa bo'lmaydi"],
        maxlength: [60, "Kitob nomi bunday uzun bo'lmaydi"]
      },
      period: {
        type: String,
        required: [true, "Davri majburiy"],
        trim: true
      },
      pages: {
        type: Number,
        required: [true, "Betlar soni majburiy"],
        min: [10, "Kitob kamida 10 bet bo‘lishi kerak"],
        max: [1000, "Kitob 1000 betdan oshmasin"]
      },
      publishedYear: {
        type: Number,
        required: [true, "Nashr qilingan yili majburiy"],
        min: [1500, "1500 yildan keyin bo‘lishi kerak"],
        max: [new Date().getFullYear(), "Nashr yili kelajakdagi bo'lishi mumkin emas"]
      },
      genre: {
        type: String,
        required: [true, "Janr majburiy"],
        enum: {
          values: ["Temuriylar davri", "Jadid adabiyoti", "Sovet davri", "Mustaqillik davri"],
          message: "Janr noto‘g‘ri kiritildi"
        }
      },
      publishedHome: {
        type: String,
        required: [true, "Nashriyot majburiy"],
        trim: true
      },
      desc: {
        type: String,
        required: [true, "Tavsif majburiy"],
        minlength: [10, "Tavsif juda qisqa"],
        maxlength: [1000, "Tavsif juda uzun"]
      },
      authorId: {
        type: Schema.Types.ObjectId,
        ref: "Author",
        required: [true, "Muallif majburiy"]
      }
    },
{
    timeseries:true,
    versionKey: false
}

)


const BookSchema=model("Books",Book)
module.exports=BookSchema