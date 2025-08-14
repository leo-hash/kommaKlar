var user=require('../controllers/user.server.controller.js');
var User=require('mongoose').model('User');

module.exports.signin=function(app) {
    app.post('/api/signin', user.passport.authenticate('local'), user.signin);
};


// export this function from controller to create standard account
module.exports.createDefaultUser=user.createDefaultUser
// nobody should be able to register except me, see config/express
module.exports.signup=function(app) {
    app.post('/api/users', user.create, user.passport.authenticate('local'), user.signin);
};

module.exports.get=function(app) {
    app.get('/api/currentUser', user.get);
};

module.exports.signout=function(app) {
    app.get('/api/users/:user/signout', user.signout);
};
