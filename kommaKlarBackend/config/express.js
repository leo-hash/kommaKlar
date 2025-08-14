var express = require('express');
var bodyParser = require('body-parser');
var logger = require('morgan');
var session = require('express-session');
var passport = require('passport');
var cookieParser = require('cookie-parser');
const {swaggerUI, swaggerDocs} = require("./swagger");




// if ( process.env.NODE_ENV === 'production'){
//     // filestream for logging to file
//     var fs = require('fs');
//     var logFile = fs.createWriteStream('./logfile.log', {flags: 'a'});
// }


module.exports = function () {
    var app = express();

    // set CORS policy
    const cors = require("cors");

    if ( process.env.NODE_ENV === 'production'){
        console.log('Starting in Production Mode');

        app.use(cors({
            origin: ['https://localhost', "https://dev.local"],
            credentials: true,
        }));
        app.use(logger('tiny'));

    }else{
        console.log('Starting in Development Mode');

        app.use(cors({
            origin: ['https://localhost', "https://dev.local"],
            credentials: true,
        }));
        app.use(logger('tiny'));
    }



    // add middleware functions
    app.use(bodyParser.urlencoded({extended: true}));
    app.use(bodyParser.json());
    app.use(cookieParser());

    // config session
    app.use(session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        // cookie: { sameSite: 'strict' },
        // TODO: erst mit https
        cookie: {
            secure: false,
            sameSite: "lax"
        }
    }));

    // add passport methods
    app.use(passport.initialize());
    app.use(passport.session());


    app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs))


    // Middleware Signin
    var userMiddleware=require('../app/routes/user.server.routes.js');
    userMiddleware.signin(app);


    //Middleware Signup
    // TODO: nobody should be able to register except me, see app/routes/user.server.routes
    // userMiddleware.signup(app);
    // create my standard account:
    userMiddleware.createDefaultUser();

    // Schranke - nicht authentifzierte Nutzer werden ab hier geblockt und
    // haben zu den nachfolgenden Funktionen keinen Zugang
    app.use(function(req, res, next) {
        console.log('check for signin');
        console.log('IP= ' + req.socket.remoteAddress);
        console.log('Port= ' +  req.socket.remotePort);
        if (req.isAuthenticated()) {
            console.log('>>>SignedIn check passed');
            return next();
        }
        console.log('!!!SignedIn check NOT passed');
        return res.status(401).send('Unauthorized');
    });

    //Middleware get user/signOut
    userMiddleware.get(app);
    userMiddleware.signout(app);


    // bind routes
    require('../app/routes/index.server.routes')(app);
    require('../app/routes/goals.server.routes')(app);
    require('../app/routes/actions.server.routes')(app);
    require('../app/routes/quotes.server.routes')(app);
    require('../app/routes/device.server.routes')(app);
    require('../app/routes/session.server.routes')(app);


    return app;
}

