function generateRandomString(answer) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    var shuffled_ans = answer.split('').sort(() => Math.random() - 0.5).join('').slice(0, 16);
    var remainingLength = 16 - shuffled_ans.length;
    var randomString = shuffled_ans;
    for (var i = 0; i < remainingLength; i++) {
        var randomIndex = Math.floor(Math.random() * chars.length);
        randomString += chars[randomIndex];
    }
    return randomString;
}
var mongoose=require('mongoose');
var puzzleschema=new mongoose.Schema({
    name:{
        type:String
    },
    image:{
        type:String
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    answer:{
        type:String
    },
    character: {
        type: String, // (generator 16 character)
        default: function() {
            return generateRandomString(this.answer || "");
        }
    },
    skip_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    win_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
})

module.exports=mongoose.model("puzzle",puzzleschema);
