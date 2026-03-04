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
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

   
    const debateCollection=client.db("debateDB").collection("people")
    await client.connect();

// Create User
    app.post("/debate",async(req,res)=>{
      // const filter= await debateCollection.findOne({_id:id})
      // if(filter && name===name){

      // }
      const data=req.body
      const result=await debateCollection.insertOne(data)
      res.send(result)
    })
// Get User
    app.get('/people',async(req,res)=>{
     const data= await debateCollection.find().toArray()
     res.send(data)
    })

    // Get ONe User
    app.get("/people/:id",async(req,res)=>{
      const id=req.params.id
      const data=await debateCollection.findOne({_id:new ObjectId(id)})
      res.send(data)
    })

    // Update People with Patch 
    app.patch("/people/:id",async(req ,res)=>{
      const id=req.params.id;
      const filtet={_id:new ObjectId(id)}
      const newName=req.body.name
      const updateDoc={
        $set:{
          name:newName
        }
      }
      const result=await debateCollection.updateOne(filtet,updateDoc)
      res.send(result)
    })

      // Delete using body!
    // app.delete("/delete",async(req,res)=>{
    //   const id =req.body.id
    //   console.log(id)
    //  const result=await debateCollection.deleteOne()({_id:new ObjectId(id)})
    //  console.log(result)
    //   res.send(result)
    // }) 

    // Delete using params
  app.delete("/delete/:id",async (req , res)=>{
    const id=req.params.id
    console.log(id)
    const result=await debateCollection.deleteOne({_id:new ObjectId(id)})
    res.send(result)
  })
 
  } 

    

  finally {
    // await client.close();
  }

}
run().catch(console.dir);


app.listen(port,()=>{
    console.log(`server is runnig sucessfully at http://localhost:${port}`)
})
// module.exports=app