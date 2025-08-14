var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var goalSchema = new Schema({
    name: String,
    description: String
});

module.exports = mongoose.model('Goal', goalSchema);