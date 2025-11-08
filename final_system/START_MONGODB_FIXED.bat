@echo off
echo 🍃 Starting MongoDB DataCenter System (Fixed)
echo ==========================================

echo 📦 Installing MongoDB dependencies...
pip install pymongo dnspython

echo 🚀 Starting Fixed MongoDB DataCenter System...
python datacenter_mongodb_fixed.py

pause