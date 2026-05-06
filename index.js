import express from 'express'
import userRouterr from './router/user.route.js'
import orderRouterr from './router/order.route.js'

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Helloworld!")
})

app.use('/user', userRouterr)
app.use('/order', orderRouterr)

app.listen(3000, () => {
    console.log('server started')
})