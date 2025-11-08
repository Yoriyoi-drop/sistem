#!/usr/bin/env python3
"""
Complete Installation Script for Datacenter Management System
Installs libraries, checks ports, starts services, and sets up monitoring
"""

import subprocess
import sys
import os
import time
import requests
from pathlib import Path

# Required libraries
REQUIRED_LIBS = [
    "requests", "psutil", "prometheus_client", "paramiko", 
    "pyjwt", "cryptography", "loguru", "python-dotenv", 
    "pytest", "urllib3"
]

def run_command(cmd, shell=True):
    """Run command and return result"""
    try:
        result = subprocess.run(cmd, shell=shell, capture_output=True, text=True)
        return result.returncode == 0, result.stdout, result.stderr
    except Exception as e:
        return False, "", str(e)

def install_libraries():
    """Install required Python libraries"""
    print("📦 Installing Python libraries...")
    cmd = f"{sys.executable} -m pip install {' '.join(REQUIRED_LIBS)}"
    success, stdout, stderr = run_command(cmd)
    
    if success:
        print("✅ Libraries installed successfully")
    else:
        print(f"❌ Library installation failed: {stderr}")
    return success

def check_ports():
    """Check if required ports are available"""
    print("🔍 Checking ports...")
    
    if os.name == 'nt':  # Windows
        success, stdout, stderr = run_command("netstat -ano | findstr :8080")
        port_8080_used = success and stdout.strip()
        
        success, stdout, stderr = run_command("netstat -ano | findstr :9090") 
        port_9090_used = success and stdout.strip()
    else:  # Linux
        success, stdout, stderr = run_command("ss -ltnp | grep :8080")
        port_8080_used = success and stdout.strip()
        
        success, stdout, stderr = run_command("ss -ltnp | grep :9090")
        port_9090_used = success and stdout.strip()
    
    print(f"Port 8080: {'🔴 In Use' if port_8080_used else '🟢 Available'}")
    print(f"Port 9090: {'🔴 In Use' if port_9090_used else '🟢 Available'}")
    
    return not port_8080_used, not port_9090_used

def setup_firewall_windows():
    """Setup Windows firewall rules"""
    print("🔥 Setting up Windows firewall...")
    
    commands = [
        'New-NetFirewallRule -DisplayName "Allow 8080" -Direction Inbound -LocalPort 8080 -Protocol TCP -Action Allow',
        'New-NetFirewallRule -DisplayName "Allow 9090" -Direction Inbound -LocalPort 9090 -Protocol TCP -Action Allow'
    ]
    
    for cmd in commands:
        success, stdout, stderr = run_command(f"powershell -Command \"{cmd}\"")
        if success:
            print(f"✅ Firewall rule added")
        else:
            print(f"⚠️ Firewall rule failed (may need admin): {stderr}")

def start_services():
    """Start datacenter services"""
    print("🚀 Starting services...")
    
    # Start main datacenter system
    datacenter_path = Path(__file__).parent / "datacenter_final.py"
    if datacenter_path.exists():
        print("Starting datacenter system...")
        # Run in background
        if os.name == 'nt':
            subprocess.Popen([sys.executable, str(datacenter_path)], 
                           creationflags=subprocess.CREATE_NEW_CONSOLE)
        else:
            subprocess.Popen([sys.executable, str(datacenter_path)])
        
        # Wait and check if started
        time.sleep(3)
        try:
            response = requests.get("http://localhost:8080/health", timeout=5)
            if response.status_code == 200:
                print("✅ Datacenter system started successfully")
                return True
        except:
            pass
    
    print("⚠️ Service startup needs manual verification")
    return False

def create_health_monitor():
    """Create advanced health monitoring script"""
    monitor_script = '''#!/usr/bin/env python3
import requests
import subprocess
import time
import os
import smtplib
from email.mime.text import MIMEText
from datetime import datetime

BACKEND_URL = "http://localhost:8080/health"
AGENT_URL = "http://localhost:9090/health"
TIMEOUT = 10
MAX_RETRIES = 3
RETRY_DELAY = 5

# Email settings (optional)
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
EMAIL_USER = ""  # Set your email
EMAIL_PASS = ""  # Set your password
ALERT_EMAIL = ""  # Set alert recipient

def send_alert(subject, message):
    """Send email alert if configured"""
    if not all([EMAIL_USER, EMAIL_PASS, ALERT_EMAIL]):
        return
    
    try:
        msg = MIMEText(message)
        msg['Subject'] = subject
        msg['From'] = EMAIL_USER
        msg['To'] = ALERT_EMAIL
        
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(EMAIL_USER, EMAIL_PASS)
        server.send_message(msg)
        server.quit()
        print(f"📧 Alert sent: {subject}")
    except Exception as e:
        print(f"❌ Failed to send alert: {e}")

def check_service(url, name):
    """Check service with retries"""
    for attempt in range(MAX_RETRIES):
        try:
            response = requests.get(url, timeout=TIMEOUT)
            if response.status_code == 200:
                print(f"✅ {name} is healthy")
                return True
        except Exception as e:
            print(f"⚠️ {name} check failed (attempt {attempt+1}): {e}")
            if attempt < MAX_RETRIES - 1:
                time.sleep(RETRY_DELAY)
    
    print(f"❌ {name} is down after {MAX_RETRIES} attempts")
    return False

def restart_service(service_name):
    """Restart service based on OS"""
    print(f"🔄 Restarting {service_name}...")
    
    if os.name != 'nt':  # Linux
        cmd = ["sudo", "systemctl", "restart", f"dc-{service_name}.service"]
    else:  # Windows
        cmd = ["nssm", "restart", f"dc-{service_name}"]
    
    try:
        subprocess.run(cmd, check=True)
        print(f"✅ {service_name} restarted")
        return True
    except Exception as e:
        print(f"❌ Failed to restart {service_name}: {e}")
        return False

def main():
    """Main health check loop"""
    print(f"🏥 Health check started at {datetime.now()}")
    
    # Check backend
    if not check_service(BACKEND_URL, "Backend"):
        send_alert("Backend Down", f"Backend service is down at {datetime.now()}")
        if restart_service("backend"):
            time.sleep(10)
            if check_service(BACKEND_URL, "Backend"):
                send_alert("Backend Recovered", f"Backend service recovered at {datetime.now()}")
    
    # Check agent
    if not check_service(AGENT_URL, "Agent"):
        send_alert("Agent Down", f"Agent service is down at {datetime.now()}")
        if restart_service("agent"):
            time.sleep(10)
            if check_service(AGENT_URL, "Agent"):
                send_alert("Agent Recovered", f"Agent service recovered at {datetime.now()}")

if __name__ == "__main__":
    main()
'''
    
    monitor_path = Path(__file__).parent / "health_monitor.py"
    with open(monitor_path, 'w') as f:
        f.write(monitor_script)
    
    print(f"✅ Health monitor created: {monitor_path}")

def main():
    """Main installation process"""
    print("🛡️ Datacenter Management System - Complete Installation")
    print("=" * 60)
    
    # Step 1: Install libraries
    if not install_libraries():
        print("❌ Installation failed at library setup")
        return False
    
    # Step 2: Check ports
    port_8080_free, port_9090_free = check_ports()
    
    # Step 3: Setup firewall (Windows only)
    if os.name == 'nt':
        setup_firewall_windows()
    
    # Step 4: Create health monitor
    create_health_monitor()
    
    # Step 5: Start services
    services_started = start_services()
    
    print("\n" + "=" * 60)
    print("📋 Installation Summary:")
    print(f"✅ Libraries: Installed")
    print(f"{'✅' if port_8080_free else '⚠️'} Port 8080: {'Available' if port_8080_free else 'In Use'}")
    print(f"{'✅' if port_9090_free else '⚠️'} Port 9090: {'Available' if port_9090_free else 'In Use'}")
    print(f"{'✅' if services_started else '⚠️'} Services: {'Started' if services_started else 'Manual start needed'}")
    print(f"✅ Health Monitor: Created")
    
    if os.name == 'nt':
        print("✅ Firewall: Configured")
    
    print("\n🚀 Next Steps:")
    print("1. Run: python datacenter_final.py")
    print("2. Test: python test_final.py") 
    print("3. Monitor: python health_monitor.py")
    print("4. Access: http://localhost:8080")
    
    return True

if __name__ == "__main__":
    main()