const { MongoClient } = require('mongodb');

// Connection URI
const uri = 'mongodb://localhost:27017/';
const dbName = 'Templating_Engine';
const collectionName = 'Engine';

let db = null;
let client = null;

/**
 * Connect to MongoDB
 */
async function connectDB() {
  try {
    if (db) {
      return db;
    }

    client = new MongoClient(uri);
    await client.connect();
    console.log('✅ Connected to MongoDB successfully');
    
    db = client.db(dbName);
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

/**
 * Get the courses collection
 */
function getCollection() {
  if (!db) {
    throw new Error('Database not connected. Call connectDB() first.');
  }
  return db.collection(collectionName);
}

/**
 * Close database connection
 */
async function closeDB() {
  if (client) {
    await client.close();
    console.log('MongoDB connection closed');
  }
}

module.exports = {
  connectDB,
  getCollection,
  closeDB
};
