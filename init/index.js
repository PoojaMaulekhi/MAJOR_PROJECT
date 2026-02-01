const express = require("express");
const mongoose = require('mongoose');
const Listing=require("../models/listing.js");
const initData=require("./data.js");

main()
.then(()=>{console.log("mongodb connect");})
.catch((err)=>{console.log(err);})
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/major_project');
}

const initdb = async() =>{
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("data initialized");
}

initdb();