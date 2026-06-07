// export  const { body, validationResult } = import ("express-validator");
//  [
//     body('username')
//     .trim()                     // Removes whitespace from both ends
//     .toLowerCase()              // Converts the username to lowercase
//     .escape(),                  // Converts HTML characters to entities to prevent XSS attacks

//   // 2. Validate the cleaned username
//   body('username')
//     .notEmpty()                 // Ensures it is not an empty string after trimming
//     .withMessage('Username is required.')
//     .isAlphanumeric()           // Ensures it contains only letters and numbers
//     .withMessage('Username can only contain letters and numbers.')
//     .isLength({ min: 4, max: 20 })
//     .withMessage('Username must be between 4 and 20 characters long.'),

//     body('email')
//      .notEmpty()
//      .isEmail()
     
// ]

