const useModel = require("../model/userModel");

exports.getAllUsers = async(req, res)=>{  //Exporting the users directly
    try{
        const getAll = await userModel.find();
        return res
        .status(200)
        .json({message: "Users fetched successfully", data: getAll });

    } catch (error) {
        return res
        .status(500)
        .json({message: "Error fetching users", error: error.message});
    }
};
// module.exports = {
// getAllUsers,
// };





const useModel = require("../model/userModel");

const getOnetUser = async(req, res)=>{  //Exporting the users directly
    try{
        const getOne = await userModel.findById(req.params.id);
        return res
        .status(200)
        .json({message: "Users fetched successfully", data: getOne});

    } catch (error) {
        return res
        .status(500)
        .json({message: "Error fetching users", error: error.message});
    }
};