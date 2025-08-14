var Quote = require('mongoose').model('Quote');



// list all quote
exports.list = function (req, res, next) {
    Quote.find({}, function (err, quotes) {
        if(err)  return next(err);
        res.json(quotes);
    })
};

// create new quote
exports.create = function (req, res, next) {
    var quote = new Quote(req.body);

    quote.save( function (err) {
        if(err)  return next(err);
        res.json(quote);
    });
};


// TODO: handle wrong id
// middleware function to find single goal by id
exports.quoteById = function (req, res, next, id) {
    Quote.findOne({_id: id}, function (err, quote) {
        if(err) return next(err);
        req.quote = quote;
        next();
    });
};


// read single quote by id using quote object created by middleware function goalById
exports.read = function (req, res) {
    res.json(req.quote);
};

// update quote
exports.update = function (req, res, next) {
    Quote.findByIdAndUpdate(req.quote.id, req.body, function (err, quote) {
        if(err)  return next(err);
        res.json(quote);
    });
}

exports.delete = function (req, res, next) {
    req.quote.remove( function (err) {
        if(err)  return next(err);
        res.json({message: 'Succesfully deleted'});
    });
}