// This line loads the native addon.
// The path points to the compiled binary file (.node) that node-gyp creates.
// The name 'hello_world_addon' must match the 'target_name' in binding.gyp.
const addon = require('./build/Release/hello_world_addon.node');

// Call the 'hello' function that we exported from our C++ code.
const result = addon.hello();

// Print the result to the console.
console.log(result); // Expected output: "Hello World from C++!"
