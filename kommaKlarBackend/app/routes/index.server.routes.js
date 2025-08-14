
// TODO: maybe load template/static html with basic information about api
module.exports = function (app) {

    // just some stuff for index
    app.get('/api/', (req, res) => {
        res.send('kommaKlarBackend API');
    });

}