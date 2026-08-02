const db = require("../config/firebase");

const createUser = async (data) => {

    const {  name, email } = data;
    const docRef=db.collection("users").doc();
    const id=docRef.id;

    await docRef.set({
        name,
        email
    });

    return {
        id,
        name,
        email
    };

};

const getUser=async(id)=>{
    const docRef=await db.collection("users").doc(id).get();

    if(!docRef.exists){
        return null;
    }

    return {
        id:docRef.id,
        ...docRef.data()
    }
}

const updateUser = async (id, data) => {

    const docRef = db.collection("users").doc(id);

    await docRef.update(data);

    const updatedUser = await docRef.get();

    return {
        id: updatedUser.id,
        ...updatedUser.data()
    };
};

const deleteUser = async (id, data) => {

    const docRef = db.collection("users").doc(id);

    await docRef.delete();

    return true;
};

module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser
};