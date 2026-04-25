import express from 'express'
const app = express()
import 'dotenv/config'

// app.get('/',(req,res)=>{
//     res.send("hello sahil here")
// })

// get a list of jokes

app.get('/api/jokes', (req,res)=>{
    const jokes = [
        {
            "id":1,
            "title":"A joke",
            "content":"this is a first joke"
        },
         {
            "id":2,
            "title":"B joke",
            "content":"this is a second joke"
        },
         {
            "id":3,
            "title":"C joke",
            "content":"this is a third joke"
        },
         {
            "id":4,
            "title":"D joke",
            "content":"this is a forth joke"
        },
         {
            "id":5,
            "title":"E joke",
            "content":"this is a fifth joke"
        },
    ]
    res.send(jokes)
})

const port = process.env.PORT || 4000

app.listen(port, ()=> {
    console.log(`server is listening on http://localhost:${port}`);
})