const {BookModel,UserModel} = require('../models');

exports.getAllUsers = async(req,res) =>{
    const users = await UserModel.find();

    if(users.length == 0){
        return res.status(404).json({
            success:false,
            message:"No users found"
        })
    }

    return res.status(200).json({
        success:true,
        data:users
    })
}


exports.getUserById = async(req,res) =>{
    const {id} = req.params;
    
    const user = await UserModel.findById(id);
    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        })
    }
    return res.status(200).json({
        success:true,
        data:user
    });
};

exports.createNewUser = async(req,res) => {
    const {data} = req.body;
    if(!data){
        return res.status(400).json({
            success:false,
            message:"Please provide user data to create a user"
        })
    }
    // Ensure issuedBooks is always an array
    if (!Array.isArray(data.issuedBooks)) {
        data.issuedBooks = [];
    }



    await UserModel.create(data);
    const allUsers = await UserModel.find();
    return res.status(201).json({
        success:true,
        data:allUsers
    })
}

exports.updateUserById = async(req,res) => {
    const { id } = req.params;
    const updateUser = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updateUser) {
        return res.status(404).json({
            success: false,
            message: "User not found for the given id"
        });
    }
    return res.status(200).json({
        success: true,
        data: updateUser
    });
};
exports.deleteUserById = async(req,res) => {
    const {id} = req.params;
    const deleteUser = await UserModel.findByIdAndDelete(id);
    if(!deleteUser){
        return res.status(404).json({   
            success:false,
            message:"User not found"
        })
    }
    const allUsers = await UserModel.find();
    return res.status(200).json({
        success:true,
        data:allUsers
    })
}