let abc = require('express');
let app = abc();
app.get('/',(req,res)=>{
    res.send('Hello from js')
});
app.listen(3000);
