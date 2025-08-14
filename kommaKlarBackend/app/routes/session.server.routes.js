module.exports = function (app) {
    var deviceSessionControl = require('../controllers/session.server.controller');

    // get list of all sessions for one device or add sessions
    app.route('/api/device/:deviceId/session')
        .get(deviceSessionControl.list)
        .post(deviceSessionControl.create);


    app.param('sessionId', deviceSessionControl.sessionById);

    // read, update or delete individual action
    app.route('/api/device/:deviceId/session/:sessionId')
        .get(deviceSessionControl.read)
        .put(deviceSessionControl.update)
        .delete(deviceSessionControl.delete);

}