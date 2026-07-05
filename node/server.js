const http = require('http')
const server = http.createServer((req, res) => {
  res.write("<h1>Welcome</h1>")
  res.end()
})
server.listen(1235)
console.log("Server run: http://localhost:1235")