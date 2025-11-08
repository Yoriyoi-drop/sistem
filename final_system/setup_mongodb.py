#!/usr/bin/env python3
"""
MongoDB Setup and Migration Tool
"""
import subprocess
import sys
import os
import time

def install_dependencies():
    """Install MongoDB dependencies"""
    print("📦 Installing MongoDB dependencies...")
    
    try:
        subprocess.run([sys.executable, '-m', 'pip', 'install', 'pymongo>=4.6.0', 'dnspython>=2.4.0'], 
                      check=True, capture_output=True)
        print("✅ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        return False

def check_mongodb_connection():
    """Check if MongoDB is available"""
    try:
        from pymongo import MongoClient
        
        # Try local MongoDB first
        client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=3000)
        client.admin.command('ping')
        print("✅ Local MongoDB connection successful")
        return True, 'mongodb://localhost:27017/'
        
    except Exception as e:
        print(f"⚠️ Local MongoDB not available: {e}")
        
        # Try MongoDB Atlas (if configured)
        atlas_uri = os.getenv('MONGODB_ATLAS_URI')
        if atlas_uri:
            try:
                client = MongoClient(atlas_uri, serverSelectionTimeoutMS=5000)
                client.admin.command('ping')
                print("✅ MongoDB Atlas connection successful")
                return True, atlas_uri
            except Exception as e:
                print(f"⚠️ MongoDB Atlas not available: {e}")
        
        print("💡 MongoDB not available - system will use fallback mode")
        return False, None

def setup_mongodb_local():
    """Setup local MongoDB (Windows)"""
    print("🔧 Setting up local MongoDB...")
    
    if os.name == 'nt':  # Windows
        print("💡 For Windows MongoDB setup:")
        print("1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community")
        print("2. Install with default settings")
        print("3. MongoDB will run as Windows service")
        print("4. Default connection: mongodb://localhost:27017/")
    else:  # Linux/Mac
        print("💡 For Linux/Mac MongoDB setup:")
        print("1. Install via package manager:")
        print("   Ubuntu: sudo apt install mongodb")
        print("   Mac: brew install mongodb-community")
        print("2. Start service:")
        print("   Ubuntu: sudo systemctl start mongodb")
        print("   Mac: brew services start mongodb-community")

def migrate_sqlite_to_mongodb():
    """Migrate existing SQLite data to MongoDB"""
    print("🔄 Checking for SQLite data to migrate...")
    
    sqlite_file = 'final_datacenter.db'
    if not os.path.exists(sqlite_file):
        print("ℹ️ No SQLite database found - will create fresh MongoDB data")
        return True
    
    try:
        import sqlite3
        from pymongo import MongoClient
        
        # Connect to SQLite
        sqlite_conn = sqlite3.connect(sqlite_file)
        cursor = sqlite_conn.cursor()
        
        # Connect to MongoDB
        mongo_client = MongoClient('mongodb://localhost:27017/')
        db = mongo_client['datacenter_final']
        
        # Migrate nodes table
        cursor.execute("SELECT * FROM nodes")
        nodes = cursor.fetchall()
        
        if nodes:
            # Convert to MongoDB documents
            node_docs = []
            for node in nodes:
                doc = {
                    '_id': node[0],
                    'hostname': node[1],
                    'status': node[2],
                    'cpu_usage': node[3],
                    'memory_usage': node[4],
                    'security_level': node[5]
                }
                node_docs.append(doc)
            
            # Insert into MongoDB
            db.nodes.delete_many({})  # Clear existing
            db.nodes.insert_many(node_docs)
            
            print(f"✅ Migrated {len(node_docs)} nodes from SQLite to MongoDB")
        
        sqlite_conn.close()
        mongo_client.close()
        return True
        
    except Exception as e:
        print(f"⚠️ Migration failed: {e}")
        print("💡 System will create fresh data in MongoDB")
        return True  # Continue anyway

def create_mongodb_config():
    """Create MongoDB configuration file"""
    config = {
        'mongodb': {
            'uri': 'mongodb://localhost:27017/',
            'database': 'datacenter_final',
            'collections': {
                'nodes': 'nodes',
                'security_logs': 'security_logs',
                'metrics': 'metrics'
            }
        },
        'fallback': {
            'enabled': True,
            'mode': 'in_memory'
        }
    }
    
    import json
    with open('mongodb_config.json', 'w') as f:
        json.dump(config, f, indent=2)
    
    print("✅ MongoDB configuration created: mongodb_config.json")

def main():
    """Main setup process"""
    print("🍃 MongoDB Setup for Final DataCenter System")
    print("=" * 50)
    
    # Step 1: Install dependencies
    if not install_dependencies():
        print("❌ Setup failed at dependency installation")
        return False
    
    # Step 2: Check MongoDB connection
    is_connected, uri = check_mongodb_connection()
    
    if not is_connected:
        # Step 3: Setup instructions
        setup_mongodb_local()
        print("\n⚠️ Please install MongoDB and run setup again")
        print("💡 System can still run in fallback mode without MongoDB")
    else:
        # Step 4: Migrate existing data
        migrate_sqlite_to_mongodb()
        
        # Step 5: Create config
        create_mongodb_config()
        
        print("\n✅ MongoDB setup completed successfully!")
        print(f"🔗 Connection URI: {uri}")
    
    # Step 6: Test the system
    print("\n🚀 Starting MongoDB DataCenter System...")
    time.sleep(2)
    
    try:
        import datacenter_mongodb
        print("✅ System ready to start!")
        return True
    except ImportError as e:
        print(f"❌ Import error: {e}")
        return False

if __name__ == "__main__":
    success = main()
    if success:
        print("\n🎉 Setup completed! Run: python datacenter_mongodb.py")
    else:
        print("\n❌ Setup failed. Check errors above.")
        sys.exit(1)