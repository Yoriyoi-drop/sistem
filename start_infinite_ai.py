#!/usr/bin/env python3
"""
Quick launcher for Infinite AI Security Platform
"""
import os
import sys
import subprocess

def main():
    print("INFINITE AI SECURITY PLATFORM - QUICK START")
    print("="*50)
    
    # Change to project directory
    project_dir = os.path.join(os.path.dirname(__file__), "infinite_ai_security")
    
    if not os.path.exists(project_dir):
        print("ERROR: infinite_ai_security directory not found")
        return 1
    
    os.chdir(project_dir)
    print(f"Changed to: {os.getcwd()}")
    
    # Check if main file exists
    if os.path.exists("main_v2.py"):
        print("Starting main_v2.py...")
        subprocess.run([sys.executable, "main_v2.py"])
    elif os.path.exists("run_all_in_one.py"):
        print("Starting run_all_in_one.py...")
        subprocess.run([sys.executable, "run_all_in_one.py"])
    else:
        print("ERROR: No main file found")
        return 1
    
    return 0

if __name__ == "__main__":
    sys.exit(main())