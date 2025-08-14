module.exports = function (app) {
    var quotesControl = require('../controllers/quotes.server.controller');


    // get list of all goals or add goal
    app.route('/api/quotes')
        .get(quotesControl.list)
        .post(quotesControl.create);


    app.param('quoteId', quotesControl.quoteById);

    // read, update or delete individual goal
    app.route('/api/quotes/:quoteId')
        .get(quotesControl.read)
        .put(quotesControl.update)
        .delete(quotesControl.delete);
}