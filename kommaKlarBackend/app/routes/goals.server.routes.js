module.exports = function (app) {
    var goalsControl = require('../controllers/goals.server.controller');

    // get list of all goals or add goal
    app.route('/api/goals')
        .get(goalsControl.list)
        .post(goalsControl.create);


    app.param('goalId', goalsControl.goalById);

    // read, update or delete individual goal
    app.route('/api/goals/:goalId')
        .get(goalsControl.read)
        .put(goalsControl.update)
        .delete(goalsControl.delete);
}