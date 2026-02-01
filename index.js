const express = require("express");
const mongoose = require('mongoose');
const Listing=require("./models/listing.js");
const app=express();
const port=3000;
console.log(Listing);


main()
.then(()=>{console.log("mongodb connect");})
.catch((err)=>{console.log(err);})
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/major_project');
}


app.get("/app",(req,res)=>{
    res.send("localhost  work");
})

app.get("/test", async (req, res) => {
    try {
        const sample = new Listing({
            title: "My New Home",
            description: "Beachfront view",
            image:"cnbcnm",
            price: 1200,
            location: "Goa",
            country: "India"
        });
        
        await sample.save();
        res.send("Listing saved successfully!");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving the listing");
    }
});

app.listen(port,()=>{
    console.log("server is listening on 3000 port");
});
