const db = require("../config/firebase");

const createOrder=async(data)=>{
    const { userId, productId, quantity } = data;
    const docRef=db.collection("orders").doc();
    const id=docRef.id;

    const userRef=await db.collection("users").doc(userId);
    const userDoc=await userRef.get();
    if(!userDoc.exists){
        throw new Error("User not found");
    }
    const productRef=await db.collection("products").doc(productId);
    const productDoc=await productRef.get(); //snapshot of the product document

    if(!productDoc.exists){
        throw new Error("Product not found");
    }
    const orderData={
        userRef,
        productRef,
        quantity
    }
    await docRef.set(orderData);
    return {
        id,
        userId,
        productId,
        quantity
    }
}