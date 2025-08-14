var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var deviceSessionSchema = new Schema({
    idDevice: String,
    start: Date,
    end: Date,
});

module.exports = mongoose.model('DeviceSession', deviceSessionSchema);