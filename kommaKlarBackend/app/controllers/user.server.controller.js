var User=require('mongoose').model('User');
var bcrypt=require('bcrypt-nodejs');
var passport=require('passport');
var localStrategy=require('passport-local').Strategy;


var salt=bcrypt.genSaltSync(10);



passport.use(new localStrategy(
    function(username, password, done) {
        console.log('Passport: localStrategy')
        User.findOne({username: username}, function(err, user) {
            if (err) return done(err);
            if (!user) return done(null, false, {message: 'Incorrect username.'});
            if (!bcrypt.compareSync(password, user.password)) {
                return done(null, false, {message: 'Incorrect password.'});
            }
            else
            {
                return done(null, user);
            }
        });
    }
));

passport.serializeUser(function(user, done) {
    done(null, user.id);
});

passport.deserializeUser(function(id, done) {
    User.findById(id, function(err, user) {
        done(err, user);
    });
});



exports.signin=function(req, res, next) {
    if (req.isAuthenticated) {
        console.log('signin: ' + req.user.username);
        var s={
            'username': req.user.username,
        };
        return res.status(200).contentType('application/json').send(JSON.stringify(s));
    } else {
        console.log('failed to signin: ' + req.user.username);
        return res.status(401).send('Unauthorized');
    }
};


exports.create=function(req, res, next) {
    var user=new User(req.body);
    user.password=bcrypt.hashSync(req.body.password, salt);
    console.log('signup: ' + user.name);
    user.save(function(err) {
        if (err) {
            console.log(err);
            return next(err);
        }
        next();
    });
};

exports.get=function(req, res) {
    var s={
        'username': req.user.username,
    };
    res.contentType('application/json').send(JSON.stringify(s));
};

exports.signout=function(req, res, next) {
    console.log('signout');
    req.logout( function (err) {
        if (err) { return next(err); }
    });
    return res.status(200).send('OK');
};


exports.createDefaultUser=async function () {
    // use dotenv for secure storage of username and pw
    const defaultUsername = process.env.STD_USERNAME;
    const defaultPassword = process.env.STD_PASSWORD;

    const user = await User.findOne({username: defaultUsername});

    if (!user) {
        // create user if he isn't in db
        const hashedPassword = bcrypt.hashSync(defaultPassword, salt);
        const newUser = new User({
            username: defaultUsername,
            password: hashedPassword,
        });

        newUser.save();
        console.log('admin acc created!');
    } else {
        console.log('admin acc already exists.');
    }
};

exports.passport=passport;

