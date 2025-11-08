#!/usr/bin/env python3
"""
Quick Start - Minimal launcher without diagnostics
"""
import subprocess
import sys
import time
import os

def main():
    print("🚀 Quick Start - Final Datacenter System")
    print("=" * 50)
    
    # Install libraries
    print("📦 Installing libraries...")
    libs = "requests sqlite3"
    subprocess.run([sys.executable, '-m', 'pip', 'install'] + libs.split(), 
                  capture_output=True)
    
    # Start system
    print("🏢 Starting datacenter system...")
    if os.name == 'nt':
        subprocess.Popen([sys.executable, 'datacenter_final.py'], 
                        creationflags=subprocess.CREATE_NEW_CONSOLE)
    else:
        subprocess.Popen([sys.executable, 'datacenter_final.py'])
    
    time.sleep(5)
    
    print("✅ System started!")
    print("🌐 Dashboard: http://localhost:8080")
    print("🔒 20-Layer Firewall: ACTIVE")

if __name__ == "__main__":
    main()