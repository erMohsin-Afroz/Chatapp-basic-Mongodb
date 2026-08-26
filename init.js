const mongoose= require("mongoose");
const Chat= require("./models/chat.js");

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
main()
.then(()=> console.log("Connect mongo"))
.catch((err)=> console.log(err));

let allchats = [
     {
    from:"ram",
    to:"shyam",
    msg:"hello how are you",
    created_at: new Date(),
},
 {
    from:"golu",
    to:"sonu",
    msg:"kya kr rhe ho",
    created_at: new Date(),
},
 {
    from:"sam",
    to:"ram",
    msg:"good night",
    created_at: new Date(),
}, {
    from:"rose",
    to:"priya",
    msg:"kaise ho",
    created_at: new Date(),
},
 {
    from:"om",
    to:"rajaa",
    msg:"bye",
    created_at: new Date(),
}
];

Chat.insertMany(allchats);