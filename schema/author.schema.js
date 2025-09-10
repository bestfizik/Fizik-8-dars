const {Schema, model}=require("mongoose")

    const Author = new Schema({
        full_name: {
          type: String,
          required: [true, "Muallifning to‘liq ismi majburiy"],
          trim: true,
          minlength: [1, "Ism juda qisqa"],
          maxlength: [60, "Ism juda uzun"]
        },
        date_of_birth: {
          type: Date,
          required: [true, "Tug‘ilgan sana majburiy"]
        },
        date_of_death: {
          type: Date,
          default: null
        },
        period: {
          type: String,
          required: [true, "Davr majburiy"],
          trim: true
        },
        creativity: {
          type: String,
          required: [true, "Ijodi haqida yozish majburiy"],
          minlength: [25, "Ijodiy faoliyat tavsifi juda qisqa"],
          maxlength: [5000, "Ijodiy faoliyat tavsifi juda uzun"]
        },
        bio: {
          type: String,
          required: [true, "Biografiya majburiy"],
          minlength: [25, "Biografiya juda qisqa"],
          maxlength: [5000, "Biografiya juda uzun"]
        },
        photo: {
          type: String,
          required: [true, "Rasm URL majburiy"],
          match: [/^https?:\/\/.+\.(jpg|jpeg|png|gif)$/, "Rasm URL noto‘g‘ri formatda"]
        }
    },
{
    versionKey: false,
    timestamps: true
}
)

Author.statics.findByFullName = function (value) {
    return this. find({full_name: value})
}
const AuthorSchema=model("Author",Author)
module.exports=AuthorSchema