var Goal = require('mongoose').model('Goal');
var Action = require('mongoose').model('Action');



// list all goals
exports.list = function (req, res, next) {
    Goal.find({}, function (err, goals) {
        if(err)  return next(err);
        res.json(goals);
    })
};

// create new goal
exports.create = function (req, res, next) {
    var goal = new Goal(req.body);

    goal.save( function (err) {
        if(err)  return next(err);
        res.json(goal);
    });
};


// TODO: handle wrong id
// middleware function to find single goal by id
exports.goalById = function (req, res, next, id) {
    Goal.findOne({_id: id}, function (err, goal) {
       if(err) return next(err);
       req.goal = goal;
       next();
    });
};


// read single goal by id using goal object created by middleware function goalById
exports.read = function (req, res) {
    res.json(req.goal);
};

// update goal
exports.update = function (req, res, next) {
    Goal.findByIdAndUpdate(req.goal.id, req.body, function (err, goal) {
        if(err)  return next(err);
        res.json(goal);
    });
}

exports.delete = function (req, res, next) {
    Action.remove({idGoal: req.goal.id}, function (err) {
        if(err)  return next(err);
    });

    req.goal.remove( function (err) {
        if(err)  return next(err);
        res.json({message: 'Succesfully deleted'});
    });
}