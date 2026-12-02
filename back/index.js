import express, { json } from 'express'
import cors from 'cors'
import bancoDeDados from './repository/index.js'

const app = express ()
app.use (express,json())
app.use (cors())

app.get('/api/produtos', (req, res) => {
    res.send(bancoDeDados)

})

app.listen(3000, () => {
    console.log(' servidor rodando na porta 3000')

})