const db = require("../config/firebase");

const createProduct = async (data) => {

    const {  name, price,stock } = data;
    const docRef=db.collection("products").doc();
    const id=docRef.id;

    await docRef.set({
        name,
        price,
        stock
    });

    return {
        id,
        name,
        price,
        stock
    };

};

const getProduct=async(id)=>{
    const docRef=await db.collection("products").doc(id).get();

    if(!docRef.exists){
        return null;
    }

    return {
        id:docRef.id,
        ...docRef.data()
    }
}

const updateProduct = async (id, data) => {

    const docRef = db.collection("products").doc(id);

    await docRef.update(data);

    const updatedProduct = await docRef.get();

    return {
        id: updatedProduct.id,
        ...updatedProduct.data()
    };
};

const deleteProduct = async (id, data) => {

    const docRef = db.collection("products").doc(id);

    await docRef.delete();

    return true;
};

module.exports = {
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct
};