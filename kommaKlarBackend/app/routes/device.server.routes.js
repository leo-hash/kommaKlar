module.exports = function (app) {
    var deviceControl = require('../controllers/device.server.controller');

    // get list of all devices or add device
    app.route('/api/device')
        .get(deviceControl.list)
        .post(deviceControl.create);


    app.param('deviceId', deviceControl.deviceById);

    // read, update or delete individual device
    app.route('/api/device/:deviceId')
        .get(deviceControl.read)
        .put(deviceControl.update)
        .delete(deviceControl.delete);
}