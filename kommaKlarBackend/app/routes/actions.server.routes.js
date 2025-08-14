module.exports = function (app) {
    var actionControl = require('../controllers/actions.server.controller');

    // list all actions regardless of goal
    app.route('/api/allActions')
        .get(actionControl.listAll);

    // get list of all actions for one goal or add action
    app.route('/api/goals/:goalId/actions')
        .get(actionControl.list)
        .post(actionControl.create);


    app.param('actionId', actionControl.actionById);

    // read, update or delete individual action
    app.route('/api/goals/:goalId/actions/:actionId')
        .get(actionControl.read)
        .put(actionControl.update)
        .delete(actionControl.delete);

}