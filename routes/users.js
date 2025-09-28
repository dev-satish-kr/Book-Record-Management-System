const express = require('express');
const {users} = require('../data/users.json');
const { getAllUsers,getUserById,createNewUser ,updateUserById,deleteUserById} = require('../controllers/user-controller');

const router = express.Router();

/**
  * Routes :/users
  * Method : GET
  * Description : Get all users
  * Access : Public
  * Parameters : none
  */
// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: users
//     });
// });

router.get('/', getAllUsers);

/**
 * Routes :/users/:id
 * Method : GET
 * Description : Get single user by id
 * Access : Public
 * Parameters : id  
 */

    // router.get("/:id", (req, res) => {
    //     const {id} = req.params;
    //     const user = users.find((each) => each.id == id);
        
    //     if(!user){
    //         return res.status(404).json({
    //             success:false,
    //             message:"User Not found"
    //         })
    //     }
    //     return res.status(200).json({
    //         success:true,
    //         data:user
    //     })

    // });

router.get('/:id', getUserById);


/**
 * Routes :/users
 * Method : POST
 * Description : Create a new user
 * Access : Public
 * Parameters : None 
 */

// router.post('/',(req,res) => {
//     const {id,name,surname,email,subscriptionType,subscriptionDate}=req.body;
//     const user =users.find((each)=>each.id == id);

//     if(user){
//         return res.status(404).json({
//             success: false,
//             message:"User exits with the given id "
//     })
//     }
//     const newUser = users.push({id,name,surname,email,subscriptionType,subscriptionDate})
//     return res.status(201).json({
//         success:true,
//         data:newUser
        
//     })

// })

router.post('/', createNewUser);


/**
 * Routes :/users/id
 * Method : PUT
 * Description : Updating a user by their id
 * Access : Public
 * Parameters : id
 */

// router.put('/:id', (req, res) => {
//     const { id } = req.params;
//     // Accept user fields directly from req.body
//     const userIndex = users.findIndex((each) => each.id == id);

//     if (userIndex === -1) {
//         return res.status(404).json({
//             success: false,
//             message: "User not found for the given id"
//         });
//     }

//     // Update the user object in place
//     users[userIndex] = {
//         ...users[userIndex],
//         ...req.body,
//     };

//     return res.status(200).json({
//         success: true,
//         data: users[userIndex]
//     });
// });
router.put('/:id', updateUserById);

/**
 * Routes :/users/id
 * Method : DELETE
 * Description : Deleting a user by their id
 * Access : Public
 * Parameters : id
 */

// router.delete('/:id', (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id == id);
//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: "User not found for the given id"
//         });
//     }
//     const index = users.indexOf(user);
//     users.splice(index, 1);

//     return res.status(200).json({
//         success: true,
//         data: user
//     });
// }); 

router.delete('/:id', deleteUserById);

module.exports = router;