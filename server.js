 const express = require('express')
 const cors = require('cors')
const categoryRoute = require('./routes/categoryRoutes')
const brandRoute = require('./routes/brandRoutes')
const productRoute = require('./routes/productRoutes')

const app = express()
const port = 7000

app.use(express.json())
app.use(cors())


app.get('/', (req, res) => res.send('Hello World!'))

app.use('/category', categoryRoute)
app.use('/brand', brandRoute)
app.use('product',productRoute )


app.listen(port, () => console.log(`Example app listening on port ${port}!`))