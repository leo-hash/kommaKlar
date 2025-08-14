var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var actionSchema = new Schema({
    name: String,
    description: String,
    done: Boolean,
    date: Date,
    idGoal: String,
});

module.exports = mongoose.model('Action', actionSchema);