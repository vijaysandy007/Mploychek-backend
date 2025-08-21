const Record = require('../model/record');

const getRecordsForUser = async (user) => {
  try {
    if (user.role === 'Admin') {
      return Record.find();
    }

    let records = await Record.find({ userId: user.userId });
    
    if (records.length === 0) {
      records = await Record.insertMany([
        { userId: user.userId, name: 'First Record', data: 'Sample Record 1', status: 'Active' },
        { userId: user.userId, name: 'Second Record', data: 'Sample Record 2', status: 'Inactive' }
      ]);
    }

    return records;
    
  } catch (error) {
    console.error("Error in getRecordsForUser:", error);
    throw error;
  }
};

module.exports = { getRecordsForUser };
