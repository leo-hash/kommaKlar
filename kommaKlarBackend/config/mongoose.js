var mongoose = require('mongoose');

module.exports = function () {
  mongoose.set('strictQuery', true);
  try {
    var db = mongoose.connect('mongodb://mongodb:27017/mongodb');
  }catch (e) {
    print("Error while trying to connect to database:")
    print(e)
  }

  // bind models
  require('../app/models/goal.server.model');
  require('../app/models/action.server.model');
  require('../app/models/user.server.model');
  require('../app/models/quotes.server.model');
  require('../app/models/device.server.model');
  require('../app/models/session.server.model');

  return db;
};