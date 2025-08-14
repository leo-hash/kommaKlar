var Action = require('mongoose').model('Action');

// list all actions regardless of goal
exports.listAll = function (req, res, next) {
    Action.find({}, function (err, actions) {
        if(err)  return next(err);
        res.json(actions);
    })
};

// list all actions for one goal
exports.list = function (req, res, next) {
    Action.find({idGoal: req.params.goalId}, function (err, actions) {
        if(err)  return next(err);
        res.json(actions);
    })
};

// create new action
exports.create = function (req, res, next) {
    var action = new Action(req.body);
    action.idGoal = req.params.goalId;

    action.save( function (err) {
        if(err)  return next(err);
        res.json(action);
    });
};

// middleware function to find single action by id
exports.actionById = function (req, res, next, id) {
    Action.findOne({_id: id}, function (err, action) {
        if(err) return next(err);
        req.action = action;
        next();
    });
};

// read single action by id using action object created by middleware function actionById
exports.read = function (req, res) {
    res.json(req.action);
};


// update action
exports.update = function (req, res, next) {
    Action.findByIdAndUpdate(req.action.id, req.body, function (err, action) {
        if(err)  return next(err);
        res.json(req.body);
    });
}

exports.delete = function (req, res, next) {
    req.action.remove( function (err) {
        if(err)  return next(err);
        res.json({message: 'Succesfully deleted'});
    });
}