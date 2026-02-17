const express = require('express');
const app = express();
const path = require('path');


app.set('view engine', 'ejs');


app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.render('Home.ejs');
});


app.get('/Product_detail', (req, res) => {

    let product = req.query;

    if(product.price && product.discount){
        product.finalPrice = product.price - (product.price * product.discount / 100);
    }

    res.render('Product_detail', { product });
});


app.post('/Product_detail', (req, res) => {

    let product = req.body;

    if(product.price && product.discount){
        product.finalPrice = product.price - (product.price * product.discount / 100);
    }

    res.render('Product_detail', { product });
});


app.use((req, res) => {
    res.status(404).send('404 Page Not Found');
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});