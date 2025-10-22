const http = require('http')
const port = 4141

http.createServer((req,res)=>{}).listen(port,() => {
    console.log(`running on.. ${port}`)
})