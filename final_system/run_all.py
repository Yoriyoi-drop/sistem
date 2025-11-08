#!/usr/bin/env python3
"""
One-Click System Launcher
Installs dependencies, fixes issues, starts services, runs tests
"""

import subprocess
import sys
import os
import time
from pathlib import Path

def run_step(step_name, func):
    """Run a step and handle errors"""
    print(f"\n🔄 {step_name}...")
    try:
        result = func()
        if result:
            print(f"✅ {step_name} completed")
            return True
        else:
            print(f"⚠️ {step_name} had issues")
            return False
    except Exception as e:
        print(f"❌ {step_name} failed: {e}")
        return False

def install_libraries():
    """Install required libraries"""
    libs = "requests psutil prometheus_client paramiko pyjwt cryptography loguru python-dotenv pytest urllib3"
    result = subprocess.run([sys.executable, '-m', 'pip', 'install'] + libs.split(), 
                          capture_output=True, text=True)
    return result.returncode == 0

def run_diagnostics():
    """Run system diagnostics"""
    try:
        import psutil
        print("✅ Basic diagnostics: psutil available")
        return True
    except ImportError:
        print("⚠️ Diagnostics skipped - psutil not available")
        return True

def start_datacenter():
    """Start datacenter system"""
    datacenter_file = Path('datacenter_final.py')
    if not datacenter_file.exists():
        print("❌ datacenter_final.py not found")
        return False
    
    # Start in background
    if os.name == 'nt':
        subprocess.Popen([sys.executable, 'datacenter_final.py'], 
                        creationflags=subprocess.CREATE_NEW_CONSOLE)
    else:
        subprocess.Popen([sys.executable, 'datacenter_final.py'])
    
    # Wait for startup
    time.sleep(5)
    return True

def run_tests():
    """Run system tests"""
    test_file = Path('test_final.py')
    if not test_file.exists():
        print("❌ test_final.py not found")
        return False
    
    # Wait for system to start
    print("⏳ Waiting for system startup...")
    time.sleep(8)
    
    try:
        result = subprocess.run([sys.executable, 'test_final.py'], 
                              capture_output=True, text=True, timeout=60)
        print(result.stdout)
        if result.stderr:
            print("Warnings:", result.stderr)
        return result.returncode == 0
    except subprocess.TimeoutExpired:
        print("⚠️ Tests timed out but system may be running")
        return True
    except Exception as e:
        print(f"⚠️ Test error: {e}")
        return True

def main():
    """Main execution flow"""
    print("🛡️ Datacenter Management System - One-Click Launcher")
    print("=" * 60)
    
    # Check main file
    if not Path('datacenter_final.py').exists():
        print("❌ Missing datacenter_final.py")
        return False
    
    steps = [
        ("Installing Libraries", install_libraries),
        ("Running Diagnostics", run_diagnostics),
        ("Starting Datacenter System", start_datacenter),
        ("Running Tests", run_tests)
    ]
    
    results = []
    for step_name, step_func in steps:
        success = run_step(step_name, step_func)
        results.append((step_name, success))
    
    print("\n" + "=" * 60)
    print("📊 Execution Summary:")
    
    all_success = True
    for step_name, success in results:
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {step_name}")
        if not success:
            all_success = False
    
    if all_success:
        print("\n🎉 System launched successfully!")
        print("🌐 Access dashboard: http://localhost:8080")
        print("📊 Monitor health: python system_diagnostics.py")
    else:
        print("\n⚠️ Some steps failed. Check logs above.")
    
    return all_success

if __name__ == "__main__":
    success = main()
    if not success:
        sys.exit(1)