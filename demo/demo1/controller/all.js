var mysql = require('mysql');
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'node'
});
connection.connect();

exports.create = async (req, res) => {
    let email = req.body.email;
    let password = req.body.password;
    console.log(req);
    let query = "INSERT INTO admin(email,password) VALUES ('" + email + "','" + password + "')";
    try {
        connection.query(query, function (error, results, fields) {
            if (error) throw error;
            res.redirect("/dashbord")
        });
    } catch (error) {
        res.status(200).json({
            status: "error",
            error
        })
    }
}

exports.show = async (req, res) => {
    let query = "select * from admin";
    try {
        connection.query(query, function (error, results, fields) {
            if (error) throw error;
            // res.status(200).json({
            //     status: "success",
            //     results
            // })
            res.render("adminlogin", results)
        });
    } catch (error) {
        res.status(200).json({
            status: "error",
            error
        })
    }
}

exports.dashbord = async (req, res) => {
    res.render('deshbord');
}
exports.update = async (req, res) => {
    let email = req.body.email;
    let password = req.body.password;
    let id = req.params.id;
    let query = "update admin set email='" + email + "' , password='" + password + "' where id=" + id;
    try {
        connection.query(query, function (error, results, fields) {
            if (error) throw error;
            res.status(200).json({
                status: "success",
                results
            })
        });
    } catch (error) {
        res.status(200).json({
            status: "error",
            error
        })
    }
}

exports.delete = async (req, res) => {
    let id = req.params.id;
    let query = "DELETE FROM admin where id=" + id;
    try {
        connection.query(query, function (error, results, fields) {
            if (error) throw error;
            res.status(200).json({
                status: "success",
                results
            })
        });
    } catch (error) {
        res.status(200).json({
            status: "error",
            error
        })
    }
}