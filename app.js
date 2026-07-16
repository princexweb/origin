let abc = require('express');
let app = abc();
app.get('/',(req,res)=>{
    res.send('Hello from js')
});
app.get('/hello',(req,res)=>{
    res.send('Hello from hello')
});
app.get('/about',(req,res)=>{
    res.send('Hello from hello')
});
app.listen(3000);
