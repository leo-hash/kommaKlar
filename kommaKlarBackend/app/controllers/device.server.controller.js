var Device = require('mongoose').model('Device');
var DeviceSessions = require('mongoose').model('DeviceSession');



exports.list = function (req, res, next) {
    Device.find({}, function (err, devices) {
        if(err)  return next(err);
        res.json(devices);
    })
};


exports.create = function (req, res, next) {
    var device = new Device(req.body);

    // check if Device with such a name already exist
    Device.findOne({name: device.name}, function (err, result) {
        if(err)  return next(err);
        if(result){
            res.json(result);
        }else{
            // if no device with this name exists, create new one
            device.save( function (err) {
                if(err)  return next(err);
                res.json(device);
            });
        }
    });
};


// middleware function to find single goal by id
exports.deviceById = function (req, res, next, id) {
    Device.findOne({_id: id}, function (err, device) {
        if(err) return next(err);
        req.device = device;
        next();
    });
};


// read single goal by id using goal object created by middleware function goalById
exports.read = function (req, res) {
    res.json(req.device);
};

// update goal
exports.update = function (req, res, next) {
    Device.findByIdAndUpdate(req.device.id, req.body, function (err, device) {
        if(err)  return next(err);
        res.json(device);
    });
}

exports.delete = function (req, res, next) {
    DeviceSessions.remove({idDevice: req.device.id}, function (err) {
        if(err)  return next(err);
    });

    req.device.remove( function (err) {
        if(err)  return next(err);
        res.json({message: 'Succesfully deleted'});
    });
}