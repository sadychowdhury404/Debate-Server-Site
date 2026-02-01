const express=require('express')
const cors=require('cors')
require("dotenv").config()
const app=express()
const port=process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('<h1>hello world</h1>')
})


//MONGODB START
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.of7fmru.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {

  try {
    const debateCollection=client.db("debateDB").collection("people")
    await client.connect();


    app.post("/debate",async(req,res)=>{
      const data=req.body
      const result=await debateCollection.insertOne(data)
      res.send(result)
    })

    app.get('/people',async(req,res)=>{
     const data= await debateCollection.find().toArray()
     res.send(data)
    })


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } 

  finally {
    // await client.close();
  }

}
run().catch(console.dir);


app.listen(port,()=>{
    console.log(`server is runnig sucessfully at http://localhost:${port}`)
})