const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");

const app = express();
const PORT = 3000;

// Middleware de sessão
app.use(session({
    secret: "meuSegredoSuperSeguro",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Middleware do connect-flash
app.use(flash());

// Middleware para deixar as mensagens disponíveis em todas as respostas
app.use((req, res, next) => {
    res.locals.success_message = req.flash("success_message");
    res.locals.error_message = req.flash("error_message");
    next();
});

// Rota inicial com contador de visitas
app.get("/", (req, res) => {
    if (req.session.views) {
        req.session.views++;
        res.send(`
            <h1>Você visitou esta página ${req.session.views} vezes</h1>
            <p style="color:green;">${res.locals.success_message}</p>
            <p style="color:red;">${res.locals.error_message}</p>
        `);
    } else {
        req.session.views = 1;
        req.flash("success_message", "Sessão iniciada com sucesso!");
        res.redirect("/"); // redireciona para exibir a flash message
    }
});

// Rota de erro (exemplo)
app.get("/erro", (req, res) => {
    req.flash("error_message", "Ocorreu um erro no sistema!");
    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});