var DeviceSession = require('mongoose').model('DeviceSession');

// list all actions regardless of goal
exports.listAll = function (req, res, next) {
    DeviceSession.find({}, function (err, deviceSessions) {
        if(err)  return next(err);
        res.json(deviceSessions);
    })
};

// list all sessions for one device
exports.list = function (req, res, next) {
    DeviceSession.find({idDevice: req.params.deviceId}, function (err, deviceSessions) {
        if(err)  return next(err);
        res.json(deviceSessions);
    })
};

// create new session
exports.create = function (req, res, next) {
    var deviceSessions = new DeviceSession(req.body);
    deviceSessions.idDevice = req.params.deviceId;
    deviceSessions.start = Date.now();
    deviceSessions.end = Date.now();

    deviceSessions.save( function (err) {
        if(err)  return next(err);
        res.json(deviceSessions);
    });
};

// middleware function to find single action by id
exports.sessionById = function (req, res, next, id) {
    DeviceSession.findOne({_id: id}, function (err, deviceSessions) {
        if(err) return next(err);
        req.deviceSessions = deviceSessions;
        next();
    });
};

// read single action by id using action object created by middleware function actionById
exports.read = function (req, res) {
    res.json(req.deviceSessions);
};


// update action
exports.update = function (req, res, next) {

    DeviceSession.findByIdAndUpdate(req.deviceSessions.id, req.body, function (err, deviceSessions) {
        if(err)  return next(err);

        // set current time and save
        deviceSessions.end = Date.now();
        deviceSessions.save(function (err) {
            if(err)  return next(err);
            res.json(deviceSessions);
        });
    });
}

exports.delete = function (req, res, next) {
    req.deviceSessions.remove( function (err) {
        if(err)  return next(err);
        res.json({message: 'Succesfully deleted'});
    });
}