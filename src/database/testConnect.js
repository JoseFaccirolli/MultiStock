const connect = require("./connect");
let count = 5

module.exports = async function testConnect() {
  while(true){    
    try {
      const connection = await connect.getConnection();
      connection.release();
      console.log("Successful connection");
      return;
    } catch (error) {
      if (count <= 0) {
        console.log("Database unavailable. Error:\n", error)
        return;
      }
      console.log(`(${count}) Database unavailable. Retrying in 5 seconds...`);
      count--
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
};
