// Session kontrolü middleware'i
const requireAuth = (req, res, next) => {
    if (!req.session.loggedIn) {
        // Eğer kullanıcı giriş yapmamışsa, ana sayfaya yönlendirilir
        return res.redirect('/');
    }
    next();
};

module.exports = { requireAuth };
